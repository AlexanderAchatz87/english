import { TabelleAnzeige } from './aufgaben/Aufgaben';
import { gehe } from '../lib/route';

export function Guide() {
  return (
    <div className="seite schmal">
      <p className="ueberzeile">Guide</p>
      <h1>How this course works</h1>
      <p className="einleitung">
        This e-learning accompanies the Business English course. Use it to revise grammar, practice the language of marketing
        and project management, and get detailed feedback on your writing – at your own pace and on any device.
      </p>

      <h2>Chapters</h2>
      <p>Every chapter has six steps:</p>
      <ol className="schritt-liste">
        <li><strong>Learn:</strong> short explanations with business examples – the same content as in class.</li>
        <li><strong>Practice:</strong> mixed tasks from the worksheets and more. Each round is put together at random.</li>
        <li><strong>Drill:</strong> quick rounds with instant feedback. Wrong answers come back at the end.</li>
        <li><strong>Proofreading:</strong> find the mistakes in realistic business texts.</li>
        <li><strong>Write:</strong> a writing task with AI feedback.</li>
        <li><strong>Chapter test:</strong> 13 tasks; score 80% to earn the chapter badge. Exam mode adds a time limit.</li>
      </ol>

      <h2>Your target level: C1</h2>
      <p>The course aims at level <strong>C1</strong> of the Common European Framework of Reference (CEFR). For writing, C1 means:</p>
      <ul>
        <li>You write clear, well-structured texts on complex subjects and adapt them to the reader and the purpose.</li>
        <li>You use a broad range of vocabulary, including business collocations, in an appropriate and consistent register.</li>
        <li>You use complex sentence structures with a consistently high degree of grammatical accuracy; mistakes are rare.</li>
        <li>You connect ideas smoothly with a variety of linking words and cohesive devices.</li>
      </ul>
      <TabelleAnzeige t={{
        titel: 'Feedback bands used by the AI',
        kopf: ['Band', 'What it means for your text'],
        zeilen: [
          ['C2', 'Precise, natural and almost error-free – ready for any professional context.'],
          ['C1', 'Target level: clear, well organised, wide range of language, few mistakes.'],
          ['B2', 'Good, but with noticeable mistakes (tenses, articles, prepositions) or a limited range.'],
          ['B1', 'Understandable, but simple and with frequent mistakes.'],
          ['below B1', 'Hard to follow or the task is largely not achieved.'],
        ],
      }} />

      <h2>British or American English?</h2>
      <p>Both are fine – but <strong>choose one variety and stay consistent</strong> within a text. Mixing them (e.g. "organisation" and "color" in the same e-mail) counts as a mistake. In the writing lab you tell the AI which variety you use.</p>
      <TabelleAnzeige t={{
        kopf: ['Pattern', 'British English', 'American English'],
        zeilen: [
          ['-our / -or', 'colour, behaviour, favour', 'color, behavior, favor'],
          ['-ise / -ize', 'organise, realise, analyse*', 'organize, realize, analyze'],
          ['-re / -er', 'centre, metre, theatre', 'center, meter, theater'],
          ['double l', 'travelled, cancelled, labelled', 'traveled, canceled, labeled'],
          ['-ogue / -og', 'catalogue, dialogue', 'catalog, dialog (also dialogue)'],
          ['noun / verb', 'licence (n.) – license (v.), practice (n.) – practise (v.)', 'license, practice (noun and verb)'],
          ['vocabulary', 'CV, mobile phone, autumn, flat, holiday', 'résumé, cell phone, fall, apartment, vacation'],
          ['dates', '15 April 2027', 'April 15, 2027'],
        ],
      }} />
      <p className="hinweis-text">* Oxford spelling uses -ize with British English (organize, realize) – that is fine as long as you use it consistently. "Analyse" stays -yse in British English.</p>

      <h2>How the AI feedback works</h2>
      <p>The app does not send your texts anywhere. Instead, it builds a detailed assessment prompt that you paste into your own AI tool. The prompt contains the task, the input material, the criteria for the text type, the C1 assessment scale and your text. The AI then gives you:</p>
      <ul>
        <li>a band (B1–C2) for <strong>task achievement</strong>, <strong>organisation</strong>, <strong>vocabulary &amp; register</strong> and <strong>grammar &amp; accuracy</strong>,</li>
        <li>a complete <strong>error list</strong> with corrections and the rule behind each mistake,</li>
        <li>strengths, three concrete tips with rewritten sentences and useful phrases,</li>
        <li>an overall level and a RESULT line that you paste back into the app to track your progress.</li>
      </ul>
      <div className="kasten merke"><strong>Remember:</strong> AI feedback is a guide, not a grade. It can be wrong – if a correction looks strange, check it in a dictionary or ask your lecturer.</div>

      <h2>Your data</h2>
      <p>There is no account. XP, badges, drafts and your feedback history are stored only in this browser. If you clear your browser data or switch devices, your progress starts again.</p>

      <div className="knopf-reihe"><button className="knopf primaer" onClick={() => gehe()}>Go to the course</button></div>
    </div>
  );
}
