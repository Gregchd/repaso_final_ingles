// Tema 6 · Modales
import { F, Case } from './ui.jsx'

export default {
  title: 'Tema 6 · Modales (obligación, consejo, posibilidad, deducción, habilidad)',
  intro: (
    <div className="key big">
      <b>Regla de forma:</b> <F>modal + verbo BASE</F> → sin -s, sin to, sin do.<br />
      <F>She can swim.</F> (✘ cans / ✘ can to swim / ✘ does she can?) · Pregunta: <F>Can she swim?</F><br />
      <span className="tip">Excepciones con to: <b>have to, ought to, be able to, need to</b>.</span>
    </div>
  ),
  blocks: [
    {
      h: '1. Tabla por significado',
      body: <table><tbody>
        <tr><th>Significado</th><th>Presente / futuro</th><th>Pasado</th></tr>
        <tr><td><b>Obligación</b></td><td>must (la siento yo / regla escrita) · have to (externa)</td><td>had to (✘ musted)</td></tr>
        <tr><td><b>Prohibición</b></td><td><b>mustn't</b> / can't</td><td>couldn't / wasn't allowed to</td></tr>
        <tr><td><b>No es necesario</b></td><td><b>don't have to</b> / needn't / don't need to</td><td>didn't have to / didn't need to</td></tr>
        <tr><td><b>Consejo</b></td><td>should / ought to / had better</td><td>should have + participio (reproche)</td></tr>
        <tr><td><b>Habilidad</b></td><td>can / be able to</td><td>could (general) · was able to / managed to (una vez concreta)</td></tr>
        <tr><td><b>Permiso / pedido</b></td><td>can / could / may (más formal) · Could you…? (educado)</td><td>could / was allowed to</td></tr>
        <tr><td><b>Posibilidad</b></td><td>may / might / could</td><td>may / might / could have + participio</td></tr>
        <tr><td><b>Deducción segura +</b></td><td>must be</td><td>must have + participio</td></tr>
        <tr><td><b>Deducción segura −</b></td><td>can't be</td><td>can't / couldn't have + participio</td></tr>
      </tbody></table>
    },
    {
      h: '2. Casos clave',
      body: <div className="cases">
        <Case k="s" n="mustn't ≠ don't have to" e="You mustn't smoke here (prohibido). You don't have to come (no es necesario, pero puedes)." w="La trampa número 1 de modales." />
        <Case k="s" n="must vs have to" e="I must call mum (yo lo siento). I have to wear a uniform (regla de la escuela)." w="En pasado ambos → had to." />
        <Case k="c" n="Deducción presente" e="He's been working all day. He must be tired. That can't be Tom, he's in Lima." w="must = seguro que sí · can't = seguro que no (✘ mustn't be)." />
        <Case k="c" n="Deducción pasado" e="The ground is wet. It must have rained. She can't have seen me." w="modal + have + participio." />
        <Case k="p" n="could vs was able to" e="I could swim when I was 5 (habilidad general). The sea was rough, but I was able to swim to the shore (logro concreto)." />
        <Case k="p" n="had better" e="You'd better hurry or you'll miss the bus." w="had better + BASE (consejo fuerte, aviso)." />
        <Case k="x" n="Futuro de can / must" e="I'll be able to drive next year. You'll have to wait." w="will can ✘ · will must ✘." />
      </div>
    },
  ],
  errors: [
    ['She cans speak French.', 'She can speak French.', 'Los modales no llevan -s.'],
    ['You must to go.', 'You must go.', 'modal + base sin to.'],
    ['Do you can help me?', 'Can you help me?', 'Los modales no usan do.'],
    ['I musted work yesterday.', 'I had to work yesterday.', 'Pasado de must → had to.'],
    ["You mustn't come if you don't want to.", "You don't have to come if you don't want to.", 'No es necesario → don\'t have to.'],
    ["He mustn't be at home; his car isn't there.", "He can't be at home; his car isn't there.", 'Deducción negativa → can\'t.'],
    ['She must be stayed late.', 'She must have stayed late.', 'Deducción pasado → must have + participio.'],
    ['I will can come.', "I'll be able to come.", 'Futuro de can → will be able to.'],
    ['You should to see a doctor.', 'You should see a doctor.', 'should + base.'],
    ["You'd better to go.", "You'd better go.", 'had better + base.'],
    ['You should came to the party.', 'You should have come to the party.', 'Reproche del pasado → should have + participio.'],
  ],
  quiz: [
    { t: 'mc', q: "You ___ smoke in the hospital. It's forbidden.", o: ["don't have to", "mustn't", "needn't", "shouldn't have"], a: 1, e: 'Prohibición → mustn\'t.' },
    { t: 'mc', q: "Tomorrow is Sunday, so I ___ get up early.", o: ["mustn't", "don't have to", "can't", "couldn't"], a: 1, e: 'No es necesario → don\'t have to.' },
    { t: 'mc', q: 'Yesterday I ___ work until 10 pm.', o: ['must', 'had to', 'musted', 'have to'], a: 1, e: 'Pasado de obligación → had to.' },
    { t: 'mc', q: 'You look ill. You ___ see a doctor.', o: ['should', 'must to', 'ought', 'had'], a: 0, e: 'Consejo → should + base.' },
    { t: 'mc', q: '___ you open the window, please?', o: ['Must', 'Could', 'Should', 'Do'], a: 1, e: 'Pedido educado → Could you…?' },
    { t: 'mc', q: "She's been studying for ten hours. She ___ be exhausted.", o: ['must', "can't", 'should', 'may not'], a: 0, e: 'Deducción segura positiva → must be.' },
    { t: 'mc', q: "That ___ be Peter. He's on holiday in Spain.", o: ["mustn't", "can't", "shouldn't", "doesn't have to"], a: 1, e: 'Deducción segura negativa → can\'t be.' },
    { t: 'mc', q: 'The streets are wet. It ___ during the night.', o: ['must rain', 'must have rained', 'must rained', 'can have rained'], a: 1, e: 'Deducción pasado → must have + participio.' },
    { t: 'mc', q: "I'm not sure where he is. He ___ be in the library.", o: ['must', 'might', "can't", 'has to'], a: 1, e: 'Posibilidad → might / may / could.' },
    { t: 'mc', q: "She ___ have taken the money. She wasn't even there!", o: ["mustn't", "can't", 'must', 'should'], a: 1, e: 'Imposible en pasado → can\'t have.' },
    { t: 'mc', q: 'When I was six, I ___ ride a bike.', o: ['can', 'could', 'was able', 'must'], a: 1, e: 'Habilidad general pasada → could.' },
    { t: 'mc', q: 'The fire spread fast, but everybody ___ escape.', o: ['could', 'was able to', 'can', 'might'], a: 1, e: 'Logro en una ocasión concreta → was able to.' },
    { t: 'mc', q: "I hope I ___ speak English fluently next year.", o: ['will can', "'ll be able to", 'can to', 'could'], a: 1, e: 'Futuro de can → will be able to.' },
    { t: 'mc', q: "You ___ hurry or you'll miss your flight.", o: ["'d better", "'d better to", 'better to', 'had better to'], a: 0, e: 'had better + base.' },
    { t: 'mc', q: 'You ___ told me about the party! I would have come.', o: ['should', 'should have', 'must', 'ought'], a: 1, e: 'Reproche → should have + participio.' },
    { t: 'mc', q: 'Which sentence is correct?', o: ['He can to play chess.', 'He cans play chess.', 'He can play chess.', 'Does he can play chess?'], a: 2, e: 'modal + base.' },
    { t: 'mc', q: '___ I use your phone? — Of course.', o: ['May', 'Must', 'Should', 'Do'], a: 0, e: 'Permiso → May / Can I…?' },
    { t: 'mc', q: 'In my country, you ___ wear a seatbelt. It\'s the law.', o: ['have to', "don't have to", 'might', 'could'], a: 0, e: 'Obligación externa (ley) → have to.' },
    { t: 'mc', q: "You ___ bring food. There will be plenty at the party.", o: ["mustn't", "needn't", "can't", "shouldn't have"], a: 1, e: 'needn\'t = no hace falta.' },
    { t: 'mc', q: "I can't find my phone. I ___ it on the bus.", o: ['might have left', 'might leave', 'must leave', "can't leave"], a: 0, e: 'Posibilidad en pasado → might have + participio.' },
    { t: 'mc', q: "Students ___ use their phones during the exam. It's a rule.", o: ["don't have to", "mustn't", "needn't", "might not"], a: 1, e: 'Regla que prohíbe → mustn\'t.' },
  ],
}
