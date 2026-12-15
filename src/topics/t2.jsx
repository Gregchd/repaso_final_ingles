// Tema 2 · Pasados: past simple, past continuous, used to / would, past perfect
import { F, Case } from './ui.jsx'

export default {
  title: 'Tema 2 · Los pasados (simple, continuo, used to, past perfect)',
  intro: (
    <div className="key big">
      <b>Piensa en una película del pasado:</b><br />
      🎬 <b>Past simple</b> = las escenas, una tras otra (terminadas).<br />
      🎥 <b>Past continuous</b> = el fondo, lo que <i>estaba pasando</i> cuando ocurrió algo.<br />
      ⏪ <b>Past perfect</b> = un flashback, algo que pasó <i>ANTES</i> de otra acción pasada.<br />
      🔁 <b>Used to / would</b> = costumbres de antes que ya no existen.
    </div>
  ),
  blocks: [
    {
      h: '1. Las fórmulas',
      body: <>
        <table><tbody>
          <tr><th></th><th>Past Simple</th><th>Past Continuous</th><th>Past Perfect</th></tr>
          <tr><td><b>+</b></td><td><F>worked / went</F> (igual para todos)</td><td><F>I/he was + working</F><br /><F>you/we/they were + working</F></td><td><F>had + participio</F><br /><F>had gone</F></td></tr>
          <tr><td><b>−</b></td><td><F>didn't + BASE</F><br /><F>didn't go</F></td><td><F>wasn't / weren't + -ing</F></td><td><F>hadn't + participio</F></td></tr>
          <tr><td><b>?</b></td><td><F>Did + sujeto + BASE?</F><br /><F>Did you go?</F></td><td><F>Was / Were + sujeto + -ing?</F></td><td><F>Had + sujeto + participio?</F></td></tr>
          <tr><td><b>Corta</b></td><td>Yes, I did. / No, he didn't.</td><td>Yes, I was. / No, they weren't.</td><td>Yes, she had. / No, she hadn't.</td></tr>
        </tbody></table>
        <div className="key">
          <b>Regla de oro:</b> después de <b>did / didn't</b> el verbo va en <b>BASE</b>. El pasado ya está en el auxiliar:<br />
          <F>Did you <b>go</b>?</F> (✘ Did you went?) · <F>She didn't <b>see</b> it.</F> (✘ didn't saw)
        </div>
        <h3>El verbo BE en pasado (sin did)</h3>
        <table><tbody>
          <tr><td><F>I / he / she / it <b>was</b></F></td><td><F>you / we / they <b>were</b></F></td></tr>
          <tr><td><F>She <b>wasn't</b> at home.</F></td><td><F><b>Were</b> you tired?</F> (✘ Did you were…)</td></tr>
        </tbody></table>
      </>
    },
    {
      h: '2. Ortografía de -ed y los irregulares que más caen',
      body: <>
        <table><tbody>
          <tr><td>normal → <b>+ed</b></td><td>work → worked, play → played</td></tr>
          <tr><td>termina en e → <b>+d</b></td><td>live → lived, dance → danced</td></tr>
          <tr><td>consonante + y → <b>ied</b></td><td>study → stud<b>ied</b>, try → tr<b>ied</b> (pero vocal+y: play → played, stay → stayed)</td></tr>
          <tr><td>CVC corta → <b>dobla</b></td><td>stop → sto<b>pp</b>ed, plan → pla<b>nn</b>ed, prefer → prefe<b>rr</b>ed</td></tr>
        </tbody></table>
        <h3>Irregulares (base · pasado · participio)</h3>
        <table><tbody>
          <tr><td>go · <b>went</b> · gone</td><td>see · <b>saw</b> · seen</td><td>take · <b>took</b> · taken</td></tr>
          <tr><td>buy · <b>bought</b> · bought</td><td>bring · <b>brought</b> · brought</td><td>think · <b>thought</b> · thought</td></tr>
          <tr><td>catch · <b>caught</b> · caught</td><td>teach · <b>taught</b> · taught</td><td>leave · <b>left</b> · left</td></tr>
          <tr><td>write · <b>wrote</b> · written</td><td>eat · <b>ate</b> · eaten</td><td>break · <b>broke</b> · broken</td></tr>
          <tr><td>begin · <b>began</b> · begun</td><td>drink · <b>drank</b> · drunk</td><td>swim · <b>swam</b> · swum</td></tr>
          <tr><td>steal · <b>stole</b> · stolen</td><td>fall · <b>fell</b> · fallen</td><td>feel · <b>felt</b> · felt</td></tr>
          <tr><td>lose · <b>lost</b> · lost</td><td>meet · <b>met</b> · met</td><td>pay · <b>paid</b> · paid</td></tr>
          <tr><td>ring · <b>rang</b> · rung</td><td>wake · <b>woke</b> · woken</td><td>forget · <b>forgot</b> · forgotten</td></tr>
        </tbody></table>
        <div className="tip">Ojo: <b>bought</b> (comprar) ≠ <b>brought</b> (traer) · <b>felt</b> (sentir) ≠ <b>fell</b> (caer) · <b>left</b> (irse/dejar) ≠ <b>lived</b>.</div>
      </>
    },
    {
      h: '3. Todos los casos de uso',
      body: <div className="cases">
        <Case k="s" n="Past simple · acción terminada" e="I visited Cuenca last year. She called me two days ago." sig="yesterday, last night/week/year, ago, in 2019, when I was a child, When…?" />
        <Case k="s" n="Past simple · acciones en secuencia" e="He got up, had a shower and left." w="Una detrás de otra: todas en simple." />
        <Case k="c" n="Past continuous · en progreso a una hora" e="At 9 pm yesterday I was watching TV." sig="at 8 o'clock yesterday, at that time, all morning" />
        <Case k="c" n="Past continuous · interrumpida (+ simple)" e="I was cooking WHEN the phone rang." w="La larga (fondo) en continuo; la corta que interrumpe en simple." />
        <Case k="c" n="Past continuous · dos a la vez" e="WHILE I was reading, my brother was sleeping." w="while + continuo (acciones largas simultáneas)." />
        <Case k="c" n="Past continuous · escenario de una historia" e="The sun was shining and the birds were singing. Suddenly…" />
        <Case k="p" n="Past perfect · lo que pasó ANTES" e="When we arrived, the film had already started." sig="before, after, already, by the time, when, because, never…before" />
        <Case k="p" n="Past perfect · causa anterior" e="She was sad because she had lost her dog." w="Explica por qué pasó algo en el pasado." />
        <Case k="p" n="Past perfect continuous · duración antes de" e="He was tired because he had been running for an hour." w="had been + -ing: actividad larga antes de otro momento pasado." />
        <Case k="x" n="Used to · hábito / estado pasado" e="I used to live in Loja. He used to have long hair." w="Ya no es así. Sirve para acciones Y estados." />
        <Case k="x" n="Would · solo acciones repetidas" e="Every summer we would go to the beach." w="✘ I would have long hair (estado → used to)." />
      </div>
    },
    {
      h: '4. WHEN vs WHILE (la trampa número 1)',
      body: <>
        <table><tbody>
          <tr><th>Estructura</th><th>Ejemplo</th></tr>
          <tr><td><b>continuo</b> + <b>when</b> + <b>simple</b></td><td><F>I was having a shower <b>when</b> the doorbell rang.</F></td></tr>
          <tr><td><b>When</b> + simple, <b>continuo</b></td><td><F><b>When</b> she arrived, we were having dinner.</F></td></tr>
          <tr><td><b>While</b> + continuo, simple</td><td><F><b>While</b> I was walking home, I saw an accident.</F></td></tr>
          <tr><td><b>While</b> + continuo, continuo</td><td><F><b>While</b> Mum was cooking, Dad was cleaning.</F></td></tr>
          <tr><td><b>When</b> + simple, simple (una tras otra)</td><td><F><b>When</b> she arrived, we started dinner.</F> (primero llegó, luego empezamos)</td></tr>
        </tbody></table>
        <div className="key">
          Compara: <F>When she arrived, we <b>were having</b> dinner.</F> (ya estábamos cenando)<br />
          <F>When she arrived, we <b>had had</b> dinner.</F> (ya habíamos terminado: past perfect)<br />
          <F>When she arrived, we <b>had</b> dinner.</F> (llegó y después cenamos)
        </div>
      </>
    },
    {
      h: '5. Used to: las 3 formas que confunden',
      body: <>
        <table><tbody>
          <tr><th>Estructura</th><th>Significado</th><th>Ejemplo</th></tr>
          <tr><td><F>used to + BASE</F></td><td>solía (ya no)</td><td>I <b>used to play</b> football.</td></tr>
          <tr><td><F>didn't use to + BASE</F> / <F>Did … use to?</F></td><td>negativa / pregunta (¡sin -d!)</td><td>I <b>didn't use to</b> like fish. <b>Did</b> you <b>use to</b> live here?</td></tr>
          <tr><td><F>be used to + -ing / noun</F></td><td>estar acostumbrado</td><td>I'<b>m used to getting</b> up early.</td></tr>
          <tr><td><F>get used to + -ing / noun</F></td><td>acostumbrarse</td><td>You'll <b>get used to living</b> alone.</td></tr>
        </tbody></table>
        <div className="tip">Truco: si después viene <b>-ing</b> o hay un <b>be/get</b> delante → es "acostumbrado". Si viene verbo base → "solía".</div>
      </>
    },
    {
      h: '6. Ordenar acciones: past simple vs past perfect',
      body: <div className="key">
        Si las acciones van en orden normal, basta con past simple: <F>I finished my homework and <b>went</b> out.</F><br />
        Usa past perfect cuando cuentas la segunda primero y necesitas "volver atrás":<br />
        <F>I went out <b>after</b> I <b>had finished</b> my homework.</F> · <F><b>By the time</b> the police arrived, the thief <b>had escaped</b>.</F><br />
        Con <b>before / after</b> el orden ya está claro, así que el simple también vale: <F>I went out after I finished.</F>
      </div>
    },
  ],
  errors: [
    ['Did you went to the party?', 'Did you go to the party?', 'Después de did → verbo BASE.'],
    ["She didn't saw me.", "She didn't see me.", "didn't + BASE."],
    ['Did you were at home?', 'Were you at home?', 'El verbo be no usa did.'],
    ['They was very happy.', 'They were very happy.', 'you/we/they → were.'],
    ['I have seen him yesterday.', 'I saw him yesterday.', 'Con yesterday / ago / last → past simple (no present perfect).'],
    ['I was cooking when the phone was ringing.', 'I was cooking when the phone rang.', 'La acción corta que interrumpe va en simple.'],
    ['While I watched TV, the lights went out.', 'While I was watching TV, the lights went out.', 'while + acción larga → continuo.'],
    ['When I arrived, the train already left.', 'When I arrived, the train had already left.', 'Pasó ANTES de llegar → past perfect.'],
    ['I didn\'t used to like it.', "I didn't use to like it.", 'Con did / didn\'t → use to (sin d).'],
    ['I would have a dog when I was a child.', 'I used to have a dog when I was a child.', 'have (tener) = estado → used to, no would.'],
    ["I'm used to get up early.", "I'm used to getting up early.", 'be used to + -ing.'],
    ['I use to play tennis when I was young.', 'I used to play tennis when I was young.', 'En afirmativa es used to (con d).'],
    ['He studyed a lot. / They stoped.', 'He studied a lot. / They stopped.', 'y → ied · dobla consonante en CVC.'],
    ['I buyed a new phone.', 'I bought a new phone.', 'buy es irregular: bought.'],
    ['I was knowing the answer.', 'I knew the answer.', 'Verbos de estado no van en continuo (tampoco en pasado).'],
    ['What did happen?', 'What happened?', 'Pregunta de sujeto: sin did.'],
  ],
  quiz: [
    { t: 'mc', q: 'I ___ my grandmother last weekend.', o: ['visit', 'visited', 'have visited', 'was visit'], a: 1, e: 'last weekend → past simple.' },
    { t: 'mc', q: '___ you go to the concert yesterday?', o: ['Do', 'Were', 'Did', 'Have'], a: 2, e: 'go es verbo normal en pasado → Did + base.' },
    { t: 'mc', q: 'She ___ the email because the internet was down.', o: ["didn't send", "didn't sent", "doesn't sent", "wasn't send"], a: 0, e: "didn't + BASE (send)." },
    { t: 'mc', q: '___ you tired after the trip?', o: ['Did', 'Was', 'Were', 'Do'], a: 2, e: 'be → Were you…? (sin did).' },
    { t: 'mc', q: 'My parents ___ at home when I called.', o: ["wasn't", "weren't", "didn't", "didn't be"], a: 1, e: 'parents = they → weren\'t.' },
    { t: 'mc', q: 'I ___ a shower when the phone rang.', o: ['had', 'was having', 'have had', 'had had'], a: 1, e: 'Acción larga interrumpida → past continuous.' },
    { t: 'mc', q: 'While we ___ dinner, the lights went out.', o: ['had', 'have', 'were having', 'are having'], a: 2, e: 'while + acción en progreso → continuo.' },
    { t: 'mc', q: 'She was walking home when she ___ an old friend.', o: ['was meeting', 'met', 'meets', 'has met'], a: 1, e: 'Acción corta que interrumpe → simple.' },
    { t: 'mc', q: 'At 8 o\'clock last night I ___ for my exam.', o: ['studied', 'was studying', 'study', 'had studied'], a: 1, e: 'En progreso a una hora concreta → continuo.' },
    { t: 'mc', q: 'When we got to the cinema, the film ___.', o: ['already started', 'has already started', 'had already started', 'was already start'], a: 2, e: 'Empezó ANTES de llegar → past perfect.' },
    { t: 'mc', q: 'She was upset because she ___ her wallet.', o: ['had lost', 'has lost', 'was losing', 'loses'], a: 0, e: 'Causa anterior → past perfect.' },
    { t: 'mc', q: 'By the time the police arrived, the thief ___.', o: ['escaped', 'had escaped', 'has escaped', 'was escaping'], a: 1, e: 'by the time → past perfect (ya había escapado).' },
    { t: 'mc', q: 'His eyes were red. He ___ for hours.', o: ['had been crying', 'has been crying', 'cried', 'was cry'], a: 0, e: 'Actividad larga antes de un momento pasado → had been + -ing.' },
    { t: 'mc', q: 'When I was a child, I ___ in the countryside.', o: ['use to live', 'used to live', 'was used to live', 'used to living'], a: 1, e: 'Estado/hábito pasado → used to + base.' },
    { t: 'mc', q: '___ you use to play with dolls?', o: ['Were', 'Used', 'Did', 'Do'], a: 2, e: 'Pregunta: Did + sujeto + use to.' },
    { t: 'mc', q: 'I ___ like vegetables, but now I love them.', o: ["didn't used to", "didn't use to", "wasn't used to", "used not"], a: 1, e: "didn't use to (sin d)." },
    { t: 'mc', q: 'Which sentence is WRONG?', o: ['We would go fishing every Sunday.', 'He used to have a beard.', 'He would have a beard.', 'She used to walk to school.'], a: 2, e: 'would no se usa con estados (have = tener).' },
    { t: 'mc', q: "I've lived here for years, so I'm used to ___ the noise.", o: ['hear', 'hearing', 'heard', 'to hear'], a: 1, e: 'be used to + -ing = estar acostumbrado.' },
    { t: 'mc', q: 'I ___ him two weeks ago.', o: ['have seen', 'saw', 'see', 'had seen'], a: 1, e: 'ago → past simple.' },
    { t: 'mc', q: 'She ___ a new car last month.', o: ['buyed', 'brought', 'bought', 'buy'], a: 2, e: 'buy → bought (brought es de bring).' },
    { t: 'mc', q: 'They ___ the bus because it was late.', o: ['stoped', 'stopped', 'stopt', 'stopping'], a: 1, e: 'stop → stopped (dobla p).' },
    { t: 'mc', q: 'He ___ hard for the test.', o: ['studyed', 'studied', 'studed', 'studing'], a: 1, e: 'study → studied (y → ied).' },
    { t: 'mc', q: 'What ___ last night? There were police everywhere.', o: ['did happen', 'happened', 'did happened', 'was happen'], a: 1, e: 'Pregunta de sujeto → sin did.' },
    { t: 'mc', q: 'Choose the correct sentence.', o: ['I was knowing her for years.', 'I knew her for years.', 'I was know her for years.', 'I knowed her for years.'], a: 1, e: 'know: estado + irregular → knew.' },
    { t: 'mc', q: 'He opened the door, ___ in and sat down.', o: ['was coming', 'had come', 'came', 'comes'], a: 2, e: 'Secuencia de acciones → todas en past simple.' },
    { t: 'mc', q: 'When she arrived, we ___ dinner, so there was no food left.', o: ['were having', 'had already had', 'have had', 'have'], a: 1, e: 'Ya habíamos terminado antes de que llegara → past perfect.' },
    { t: 'mc', q: 'It ___ when I left the house, so I took an umbrella.', o: ['rained', 'was raining', 'has rained', 'rains'], a: 1, e: 'Escenario en progreso → continuo.' },
    { t: 'mc', q: 'I had never ___ snow before I went to Canada.', o: ['saw', 'see', 'seen', 'seeing'], a: 2, e: 'had + participio (see → seen).' },
  ],
}
