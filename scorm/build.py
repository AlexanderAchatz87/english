#!/usr/bin/env python3
"""Builds the SCORM 1.2 package for Moodle.

Usage (in the repository folder, after `npm run build`):  python3 scorm/build.py
Result:                                                    downloads/business-english-scorm.zip

The package contains the built course (dist/), the SCORM connection (scorm/scorm.js)
and the start page scorm-start.html. The chapter list is read from src/content/kurs.ts.
.mjs files are renamed to .js because some LMS servers do not send a JavaScript MIME type for .mjs.
"""
import datetime
import pathlib
import re
import zipfile
from xml.sax.saxutils import escape

ROOT = pathlib.Path(__file__).resolve().parent.parent
DIST = ROOT / 'dist'
OUT = ROOT / 'downloads' / 'business-english-scorm.zip'
TITEL = 'Business English'

if not (DIST / 'index.html').exists():
    raise SystemExit('dist/index.html fehlt – zuerst "npm run build" ausführen.')

kurs = (ROOT / 'src' / 'content' / 'kurs.ts').read_text(encoding='utf-8')
kapitel = [m.group(1) for m in re.finditer(r"\{ id: '([^']+)'[^\n]*kapitel: \w+ \}", kurs)]
if not kapitel:
    raise SystemExit('Keine Kapitel in kurs.ts gefunden.')

# Files in the package: path in the zip -> content (bytes)
umbenennen = {p.name: p.name[:-4] + '.js' for p in DIST.rglob('*.mjs')}
inhalt = {}
for p in sorted(DIST.rglob('*')):
    if not p.is_file():
        continue
    name = p.relative_to(DIST).as_posix()
    daten = p.read_bytes()
    if p.suffix in ('.js', '.mjs', '.html'):
        text = daten.decode('utf-8')
        for alt, neu in umbenennen.items():
            text = text.replace(alt, neu)
        daten = text.encode('utf-8')
    if p.name in umbenennen:
        name = name[: -len(p.name)] + umbenennen[p.name]
    inhalt[name] = daten

js = (ROOT / 'scorm' / 'scorm.js').read_text(encoding='utf-8')
liste = 'var KAPITEL = [' + ', '.join(f"'{k}'" for k in kapitel) + '];'
js = re.sub(r'^  var KAPITEL = \[.*\];$', '  ' + liste, js, count=1, flags=re.M)
inhalt['scorm/scorm.js'] = js.encode('utf-8')
inhalt['scorm-start.html'] = (ROOT / 'scorm' / 'start.html').read_bytes()

version = datetime.date.today().isoformat()
files_xml = '\n'.join(f'      <file href="{escape(n)}"/>' for n in inhalt)
manifest = f'''<?xml version="1.0" encoding="UTF-8"?>
<manifest identifier="business-english" version="{version}"
  xmlns="http://www.imsproject.org/xsd/imscp_rootv1p1p2"
  xmlns:adlcp="http://www.adlnet.org/xsd/adlcp_rootv1p2"
  xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
  xsi:schemaLocation="http://www.imsproject.org/xsd/imscp_rootv1p1p2 imscp_rootv1p1p2.xsd http://www.imsglobal.org/xsd/imsmd_rootv1p2p1 imsmd_rootv1p2p1.xsd http://www.adlnet.org/xsd/adlcp_rootv1p2 adlcp_rootv1p2.xsd">
  <metadata>
    <schema>ADL SCORM</schema>
    <schemaversion>1.2</schemaversion>
  </metadata>
  <organizations default="org-business-english">
    <organization identifier="org-business-english">
      <title>{escape(TITEL)}</title>
      <item identifier="item-business-english" identifierref="res-business-english" isvisible="true">
        <title>{escape(TITEL)}</title>
      </item>
    </organization>
  </organizations>
  <resources>
    <resource identifier="res-business-english" type="webcontent" adlcp:scormtype="sco" href="scorm-start.html">
{files_xml}
    </resource>
  </resources>
</manifest>
'''

OUT.parent.mkdir(exist_ok=True)
with zipfile.ZipFile(OUT, 'w', zipfile.ZIP_DEFLATED) as z:
    z.writestr('imsmanifest.xml', manifest)
    for name, daten in inhalt.items():
        z.writestr(name, daten)

print(f'{OUT.relative_to(ROOT)}: {len(inhalt) + 1} Dateien, {len(kapitel)} Kapitel, {OUT.stat().st_size // 1024} KB')
