// Tema 4 · Futuros + time clauses
import { F, Case } from './ui.jsx'

export default {
  title: 'Tema 4 · Futuros (will, going to, presentes) + time clauses',
  intro: (
    <div className="key big">
      <b>Elige según de dónde sale el futuro:</b><br />
      ⚡ Decido <b>ahora mismo</b> / prometo / ofrezco / opino → <b>WILL</b><br />
      📋 Ya lo tenía <b>planeado</b> / lo <b>veo venir</b> (evidencia) → <b>GOING TO</b><br />
      📅 Cita ya <b>acordada</b> → <b>PRESENT CONTINUOUS</b> · 🚆 <b>Horario</b> oficial → <b>PRESENT SIMPLE</b><br />
      <span className="tip">Y después de <b>when / if / as soon as / before / after / until</b> → presente, NUNCA will.</span>
    </div>
  ),
  blocks: [
    {
      h: '1. Las fórmulas',
      body: <table><tbody>
        <tr><th></th><th>will</th><th>going to</th></tr>
        <tr><td><b>+</b></td><td><F>Sujeto + will ('ll) + BASE</F></td><td><F>am / is / are going to + BASE</F></td></tr>
        <tr><td><b>−</b></td><td><F>won't + BASE</F></td><td><F>am not / isn't / aren't going to + BASE</F></td></tr>
        <tr><td><b>?</b></td><td><F>Will + sujeto + BASE?</F></td><td><F>Am / Is / Are + sujeto + going to + BASE?</F></td></tr>
        <tr><td><b>Future continuous</b></td><td colSpan="2"><F>will be + -ing</F> → en progreso a una hora futura: <i>This time tomorrow I'll be flying.</i></td></tr>
        <tr><td><b>Future perfect</b></td><td colSpan="2"><F>will have + participio</F> → terminado ANTES de: <i>By 2030 I'll have finished.</i></td></tr>
      </tbody></table>
    },
    {
      h: '2. Todos los casos de uso',
      body: <div className="cases">
        <Case k="s" n="Will · decisión del momento" e="The phone's ringing. — I'll get it!" w="Decides al hablar." />
        <Case k="s" n="Will · promesa / oferta / pedido" e="I'll help you. I won't tell anyone. Will you open the window?" />
        <Case k="s" n="Will · predicción por opinión" e="I think it will rain. She'll probably pass." sig="I think, I'm sure, probably, maybe, I hope, I expect" />
        <Case k="c" n="Going to · plan / intención" e="I'm going to study medicine next year." w="Ya lo decidiste antes." />
        <Case k="c" n="Going to · evidencia" e="Look at those clouds! It's going to rain." w="Lo ves venir ahora." />
        <Case k="p" n="Present continuous · cita acordada" e="I'm meeting Ana at 6. We're flying to Lima on Friday." w="Hay hora/persona/lugar fijados." />
        <Case k="p" n="Present simple · horario" e="The bus leaves at 7:30. The course starts on Monday." />
        <Case k="x" n="Future continuous" e="Don't call at 9, I'll be having dinner." sig="this time tomorrow, at 9 tomorrow" />
        <Case k="x" n="Future perfect" e="By the time you arrive, I'll have cooked dinner." sig="by + fecha, by the time, before" />
      </div>
    },
    {
      h: '3. Time clauses: presente después de when / if…',
      body: <>
        <div className="key">
          <F>[when / as soon as / before / after / until / unless / if] + PRESENTE , will + BASE</F><br />
          <F>I'll call you <b>when</b> I <b>get</b> home.</F> (✘ when I will get) · <F>We'll start <b>as soon as</b> she <b>arrives</b>.</F><br />
          <F>Wait here <b>until</b> I <b>come</b> back.</F> · <F>I'll text you <b>after</b> I<b>'ve finished</b>.</F> (present perfect también vale)
        </div>
        <div className="tip">unless = if … not: <i>I won't go unless you come</i> = <i>I won't go if you don't come.</i></div>
      </>
    },
  ],
  errors: [
    ["I'll call you when I will arrive.", "I'll call you when I arrive.", 'Después de when → presente.'],
    ['If it will rain, we stay home.', "If it rains, we'll stay home.", 'Presente en el if, will en el resultado.'],
    ['I will to go.', 'I will go.', 'will + BASE sin to.'],
    ['She wills come.', 'She will come.', 'will no lleva -s.'],
    ["Look at the sky! It will rain.", "Look at the sky! It's going to rain.", 'Evidencia → going to.'],
    ["The phone's ringing. — I'm going to answer it.", "The phone's ringing. — I'll answer it.", 'Decisión del momento → will.'],
    ['I going to study.', "I'm going to study.", 'Falta am/is/are.'],
    ["I'll meet the dentist tomorrow at 5 (cita).", "I'm meeting / I'm seeing the dentist at 5.", 'Cita acordada → present continuous.'],
    ["I won't go unless you don't come.", "I won't go unless you come.", 'unless ya es negativo.'],
    ['By 2030 I will finish my degree.', 'By 2030 I will have finished my degree.', 'by + fecha → future perfect.'],
  ],
  quiz: [
    { t: 'mc', q: "It's cold in here. — OK, I ___ the window.", o: ["'ll close", "'m going to close", 'close', "'m closing"], a: 0, e: 'Decisión del momento → will.' },
    { t: 'mc', q: "Look at those black clouds! It ___.", o: ['will rain', "'s going to rain", 'rains', 'rain'], a: 1, e: 'Evidencia → going to.' },
    { t: 'mc', q: "I've decided. I ___ a new laptop next month.", o: ['will buy', "'m going to buy", 'buy', 'bought'], a: 1, e: 'Plan ya decidido → going to.' },
    { t: 'mc', q: 'The train to Quito ___ at 6:45 tomorrow morning.', o: ['leaves', 'will be leave', 'is going leave', 'leave'], a: 0, e: 'Horario → present simple.' },
    { t: 'mc', q: "I ___ my cousin at the airport at 5. It's all arranged.", o: ['meet', "'m meeting", "'ll meet", 'met'], a: 1, e: 'Cita acordada → present continuous.' },
    { t: 'mc', q: "I'll phone you as soon as I ___ the results.", o: ['will get', 'get', 'got', 'am going to get'], a: 1, e: 'Time clause → presente.' },
    { t: 'mc', q: 'If it ___ tomorrow, we will cancel the picnic.', o: ['will rain', 'rains', 'rained', 'is raining going'], a: 1, e: 'if + presente.' },
    { t: 'mc', q: "Don't worry, I ___ anyone your secret.", o: ["won't tell", "don't tell", "am not tell", "not will tell"], a: 0, e: 'Promesa → won\'t + base.' },
    { t: 'mc', q: 'I think Ecuador ___ the match.', o: ['wins', 'will win', 'is winning', 'win'], a: 1, e: 'Predicción con I think → will.' },
    { t: 'mc', q: "This time tomorrow I ___ on the beach.", o: ['will lie', "'ll be lying", "'ll have lain", 'lie'], a: 1, e: 'En progreso a una hora futura → future continuous.' },
    { t: 'mc', q: 'By the end of the year, she ___ her course.', o: ['will finish', 'will have finished', 'finishes', 'is finishing'], a: 1, e: 'by + momento → future perfect.' },
    { t: 'mc', q: "We won't start ___ everybody arrives.", o: ['when', 'until', 'if', 'while'], a: 1, e: 'until = hasta que.' },
    { t: 'mc', q: "You won't pass ___ you study harder.", o: ['if', 'unless', 'when', 'as soon as'], a: 1, e: 'unless = if … not.' },
    { t: 'mc', q: 'Which sentence is correct?', o: ['She will to call you.', 'She wills call you.', 'She will call you.', 'She will calls you.'], a: 2, e: 'will + base.' },
    { t: 'mc', q: '___ you help me with these bags, please?', o: ['Will', 'Are', 'Do', 'Going'], a: 0, e: 'Pedido → Will you…?' },
    { t: 'mc', q: 'What ___ do after you finish school?', o: ['are you going to', 'will you going to', 'do you going to', 'you are going to'], a: 0, e: 'Pregunta por plan: Are you going to…?' },
    { t: 'mc', q: "Be careful! You ___ that glass!", o: ["'ll drop", "'re going to drop", 'drop', 'dropped'], a: 1, e: 'Se ve venir (evidencia) → going to.' },
    { t: 'mc', q: 'Before you ___ the house, turn off the lights.', o: ['will leave', 'leave', 'are going to leave', 'left'], a: 1, e: 'Time clause (before) → presente.' },
    { t: 'mc', q: 'Which is a PROMISE?', o: ["I'm going to pay you back.", "I'll pay you back tomorrow, I promise.", 'I pay you back.', "I'm paying you back."], a: 1, e: 'Promesas → will.' },
    { t: 'mc', q: "These bags are so heavy! — Don't worry, ___", o: ['I carry it.', "I'll carry it for you.", "I'm carrying it.", 'I carried it.'], a: 1, e: 'Ofertas → will / shall.' },
  ],
}
