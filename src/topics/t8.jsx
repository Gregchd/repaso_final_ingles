// Tema 8 · Estilo indirecto (reported speech)
import { F, Case } from './ui.jsx'

export default {
  title: 'Tema 8 · Estilo indirecto (reported speech)',
  intro: (
    <div className="key big">
      <b>3 cambios cuando cuentas lo que alguien dijo (con said / told en pasado):</b><br />
      1️⃣ El tiempo <b>retrocede uno</b> (is → was, will → would…)<br />
      2️⃣ Cambian <b>pronombres</b> (I → he/she, my → his/her)<br />
      3️⃣ Cambian <b>tiempo y lugar</b> (tomorrow → the next day, here → there)<br />
      <span className="tip">Preguntas indirectas: orden de afirmativa, sin do/did, sin signo de interrogación.</span>
    </div>
  ),
  blocks: [
    {
      h: '1. El retroceso de tiempos',
      body: <table><tbody>
        <tr><th>Directo</th><th>Indirecto</th><th>Ejemplo</th></tr>
        <tr><td>present simple</td><td>past simple</td><td>"I <b>like</b> it." → She said she <b>liked</b> it.</td></tr>
        <tr><td>present continuous</td><td>past continuous</td><td>"I'm <b>working</b>." → He said he <b>was working</b>.</td></tr>
        <tr><td>past simple / present perfect</td><td>past perfect</td><td>"I <b>saw</b> it / I've <b>seen</b> it." → He said he <b>had seen</b> it.</td></tr>
        <tr><td>will</td><td>would</td><td>"I'<b>ll</b> call." → She said she <b>would</b> call.</td></tr>
        <tr><td>can</td><td>could</td><td>"I <b>can</b> swim." → He said he <b>could</b> swim.</td></tr>
        <tr><td>must / have to</td><td>had to</td><td>"I <b>must</b> go." → She said she <b>had to</b> go.</td></tr>
        <tr><td>am going to</td><td>was going to</td><td>"I'm <b>going to</b> leave." → He said he <b>was going to</b> leave.</td></tr>
        <tr><td colSpan="3" className="tip">No cambian: would, could, should, might, had + participio.</td></tr>
      </tbody></table>
    },
    {
      h: '2. Palabras de tiempo y lugar',
      body: <table><tbody>
        <tr><td>now → <b>then</b></td><td>today → <b>that day</b></td><td>tonight → <b>that night</b></td></tr>
        <tr><td>tomorrow → <b>the next day / the following day</b></td><td>yesterday → <b>the day before / the previous day</b></td><td>next week → <b>the following week</b></td></tr>
        <tr><td>last week → <b>the week before</b></td><td>ago → <b>before</b></td><td>here → <b>there</b> · this → <b>that</b></td></tr>
      </tbody></table>
    },
    {
      h: '3. Casos',
      body: <div className="cases">
        <Case k="s" n="say vs tell" e="She said (that) she was tired. She told me (that) she was tired." w="tell + PERSONA siempre · say sin persona (o say to me)." />
        <Case k="c" n="Preguntas sí/no → if / whether" e='"Do you like pizza?" → He asked me if I liked pizza.' w="Sin do/did, orden sujeto + verbo." />
        <Case k="c" n="Preguntas wh-" e='"Where do you live?" → She asked me where I lived.' w="✘ where did I live · ✘ where I lived?" />
        <Case k="p" n="Órdenes → told + to" e='"Close the door." → He told me to close the door.' />
        <Case k="p" n="Órdenes negativas → not to" e={'"Don\'t touch it." → She told me not to touch it.'} />
        <Case k="p" n="Pedidos → asked + to" e='"Can you help me?" → She asked me to help her.' />
        <Case k="x" n="Preguntas indirectas educadas" e="Can you tell me where the station is? Do you know what time it is?" w="Orden afirmativo (✘ where is the station)." />
      </div>
    },
  ],
  errors: [
    ['She said me that she was tired.', 'She told me that she was tired.', 'Con persona → tell.'],
    ['He told that he was busy.', 'He said that he was busy.', 'Sin persona → say.'],
    ['She asked me where did I live.', 'She asked me where I lived.', 'Pregunta indirecta: sin did, orden afirmativo.'],
    ['He asked me do I like coffee.', 'He asked me if I liked coffee.', 'Sí/no → if / whether.'],
    ['He told me close the door.', 'He told me to close the door.', 'Orden → told + to.'],
    ["She told me don't be late.", 'She told me not to be late.', 'Orden negativa → not to.'],
    ['He said he will come tomorrow.', 'He said he would come the next day.', 'will → would; tomorrow → the next day.'],
    ['She said she has finished.', 'She said she had finished.', 'present perfect → past perfect.'],
    ['Can you tell me where is the bank?', 'Can you tell me where the bank is?', 'Pregunta indirecta → orden afirmativo.'],
    ['They asked me what was my name?', 'They asked me what my name was.', 'Sin inversión y sin signo de interrogación.'],
  ],
  quiz: [
    { t: 'mc', q: '"I am tired," she said. → She said she ___ tired.', o: ['is', 'was', 'has been', 'were'], a: 1, e: 'is → was.' },
    { t: 'mc', q: '"I will help you," he said. → He said he ___ help me.', o: ['will', 'would', 'can', 'is going'], a: 1, e: 'will → would.' },
    { t: 'mc', q: '"I saw the film," Tom said. → Tom said he ___ the film.', o: ['saw', 'has seen', 'had seen', 'sees'], a: 2, e: 'past simple → past perfect.' },
    { t: 'mc', q: '"I can speak French," she said. → She said she ___ speak French.', o: ['can', 'could', 'would', 'might'], a: 1, e: 'can → could.' },
    { t: 'mc', q: '"I\'m watching TV," he said. → He said he ___ TV.', o: ['is watching', 'was watching', 'watched', 'had watch'], a: 1, e: 'present continuous → past continuous.' },
    { t: 'mc', q: '"We have finished," they said. → They said they ___.', o: ['have finished', 'had finished', 'finished', 'were finishing'], a: 1, e: 'present perfect → past perfect.' },
    { t: 'mc', q: 'She ___ me that she was leaving.', o: ['said', 'told', 'asked', 'spoke'], a: 1, e: 'Con persona (me) → told.' },
    { t: 'mc', q: 'He ___ that he was hungry.', o: ['told', 'said', 'told to', 'asked'], a: 1, e: 'Sin persona → said.' },
    { t: 'mc', q: '"Where do you live?" → She asked me where ___.', o: ['do I live', 'I lived', 'did I live', 'I live?'], a: 1, e: 'Orden afirmativo + retroceso.' },
    { t: 'mc', q: '"Are you hungry?" → He asked me ___ hungry.', o: ['if I was', 'was I', 'if was I', 'that I was'], a: 0, e: 'Sí/no → if + sujeto + verbo.' },
    { t: 'mc', q: '"Close the window." → The teacher told us ___ the window.', o: ['close', 'to close', 'closing', 'that we close'], a: 1, e: 'Orden → told + to.' },
    { t: 'mc', q: '"Don\'t run!" → Mum told the kids ___.', o: ["don't run", 'not to run', 'to not running', 'not run'], a: 1, e: 'Orden negativa → not to.' },
    { t: 'mc', q: '"I\'ll see you tomorrow," she said. → She said she would see me ___.', o: ['tomorrow', 'the next day', 'yesterday', 'the day before'], a: 1, e: 'tomorrow → the next day.' },
    { t: 'mc', q: '"I met him yesterday," he said. → He said he had met him ___.', o: ['yesterday', 'the day before', 'the next day', 'today'], a: 1, e: 'yesterday → the day before.' },
    { t: 'mc', q: '"What time is it?" → Can you tell me what time ___?', o: ['is it', 'it is', 'it was is', 'does it'], a: 1, e: 'Pregunta indirecta → orden afirmativo.' },
    { t: 'mc', q: '"Can you help me?" she said. → She ___ me to help her.', o: ['said', 'asked', 'told that', 'say'], a: 1, e: 'Pedido → asked + persona + to.' },
    { t: 'mc', q: '"I must go," he said. → He said he ___ go.', o: ['must', 'had to', 'has to', 'musted'], a: 1, e: 'must → had to.' },
    { t: 'mc', q: '"What did you buy?" → She asked me what ___.', o: ['did I buy', 'I had bought', 'I bought?', 'had I bought'], a: 1, e: 'past simple → past perfect, orden afirmativo.' },
    { t: 'mc', q: '"I\'m going to travel," Ana said. → Ana said she ___ travel.', o: ['is going to', 'was going to', 'will', 'goes to'], a: 1, e: 'am going to → was going to.' },
    { t: 'mc', q: 'Which sentence is correct?', o: ['He asked me where was the station.', 'He asked me where the station was.', 'He asked me where is the station?', 'He asked to me where the station was.'], a: 1, e: 'Orden afirmativo y sin "to me".' },
  ],
}
