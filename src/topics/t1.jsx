// Tema 1 · Present Simple vs Present Continuous
import { F, Case } from './ui.jsx'

export default {
  title: 'Tema 1 · Present Simple vs Present Continuous',
  intro: (
    <div className="key big">
      <b>La pregunta clave:</b> ¿es algo <b>general / habitual / permanente</b> → <b>SIMPLE</b>, o algo que pasa{' '}
      <b>ahora / temporal / en progreso</b> → <b>CONTINUOUS</b>?<br />
      <span className="tip">Y antes de elegir continuo: ¿el verbo es de <b>estado</b> (know, like, want…)? → entonces SIMPLE siempre.</span>
    </div>
  ),
  blocks: [
    {
      h: '1. Las fórmulas (lo que tienes que poder escribir sin pensar)',
      body: <>
        <table><tbody>
          <tr><th></th><th>Present Simple</th><th>Present Continuous</th></tr>
          <tr><td><b>+</b></td><td><F>I/you/we/they + work</F><br /><F>he/she/it + works</F></td><td><F>I am / he is / they are + working</F></td></tr>
          <tr><td><b>−</b></td><td><F>don't / doesn't + work</F> (BASE)</td><td><F>am not / isn't / aren't + working</F></td></tr>
          <tr><td><b>?</b></td><td><F>Do / Does + sujeto + work?</F></td><td><F>Am / Is / Are + sujeto + working?</F></td></tr>
          <tr><td><b>Wh-?</b></td><td><F>Where do you live?</F></td><td><F>What are you doing?</F></td></tr>
          <tr><td><b>Corta</b></td><td>Yes, I do. / No, she doesn't.</td><td>Yes, I am. / No, he isn't.</td></tr>
        </tbody></table>
        <div className="key">La <b>-s</b> de he/she/it aparece <b>UNA sola vez</b>: o en el verbo (<i>she work<b>s</b></i>) o en el auxiliar (<i>doe<b>s</b> she work</i>), nunca en los dos.</div>
      </>
    },
    {
      h: "2. Ortografía (cae mucho en 'completa')",
      body: <table><tbody>
        <tr><th>3ª persona (-s)</th><th>-ing</th></tr>
        <tr>
          <td>normal → <b>+s</b>: works, plays<br />
            s, sh, ch, x, o → <b>+es</b>: watch<b>es</b>, wash<b>es</b>, go<b>es</b>, do<b>es</b>, fix<b>es</b><br />
            consonante + y → <b>ies</b>: stud<b>ies</b>, cr<b>ies</b> (pero vocal+y: plays, buys)<br />
            have → <b>has</b></td>
          <td>normal → <b>+ing</b>: working, reading<br />
            e muda → <b>quita e</b>: make → mak<b>ing</b>, write → writ<b>ing</b> (pero be → being, see → seeing)<br />
            CVC corta → <b>dobla</b>: run → ru<b>nn</b>ing, swim → swi<b>mm</b>ing, sit → si<b>tt</b>ing<br />
            ie → <b>y</b>: lie → l<b>y</b>ing, die → d<b>y</b>ing</td>
        </tr>
      </tbody></table>
    },
    {
      h: '3. Todos los casos de uso',
      body: <div className="cases">
        <Case k="s" n="Simple · hábito / rutina" e="I get up at 7 every day." sig="every day, always, usually, often, sometimes, never, on Mondays, once a week, how often?" />
        <Case k="s" n="Simple · hecho / verdad general" e="Water boils at 100 °C. The sun rises in the east." w="Ciencia, geografía, cosas siempre ciertas." />
        <Case k="s" n="Simple · situación permanente" e="She lives in Quito. He works in a bank." w="Trabajo, dónde vives (de forma estable)." />
        <Case k="s" n="Simple · horarios oficiales (futuro)" e="The train leaves at 6:15 tomorrow. The film starts at 8." w="Trenes, vuelos, clases, películas: aunque sea futuro." />
        <Case k="s" n="Simple · verbos de estado" e="I know the answer. She wants a coffee now." w='Aunque diga "now", el verbo de estado va en simple.' />
        <Case k="s" n="Simple · ¿a qué te dedicas?" e="What do you do? — I'm a teacher." w="≠ What are you doing? (= qué haces ahora mismo)" />
        <Case k="c" n="Continuo · ahora mismo" e="Look! It's raining. Be quiet, the baby is sleeping." sig="now, right now, at the moment, Look!, Listen!, Be quiet!" />
        <Case k="c" n="Continuo · temporal (estos días)" e="I'm living with my aunt this month. She's studying a lot these days." sig="this week/month/year, these days, currently, at present, today" />
        <Case k="c" n="Continuo · plan ya acordado (futuro)" e="I'm meeting Ana tomorrow at 6. We're flying to Lima on Friday." w="Plan con persona/hora/lugar fijado." />
        <Case k="c" n="Continuo · cambio / tendencia" e="The climate is getting warmer. Your English is improving." sig="get/become, more and more, increasingly" />
        <Case k="c" n="Continuo · queja con always" e="He's always losing his keys! (me molesta)" w="always + continuo = queja · always + simple = hábito neutral." />
      </div>
    },
    {
      h: '4. Verbos de estado (NO van en -ing)',
      body: <>
        <table><tbody>
          <tr><td><b>Mente</b></td><td>know, understand, believe, remember, forget, mean, realize, suppose, agree</td></tr>
          <tr><td><b>Gustos</b></td><td>like, love, hate, prefer, want, need, wish</td></tr>
          <tr><td><b>Posesión</b></td><td>have (tener), own, belong, possess</td></tr>
          <tr><td><b>Sentidos / apariencia</b></td><td>seem, look like, sound, hear, see (percibir), smell, taste</td></tr>
          <tr><td><b>Otros</b></td><td>be, cost, contain, depend, weigh, fit, matter</td></tr>
        </tbody></table>
        <h3>Los "dobles" (pueden ir en ambos, CAMBIA el significado)</h3>
        <table><tbody>
          <tr><th>Verbo</th><th>Estado → SIMPLE</th><th>Acción → CONTINUO</th></tr>
          <tr><td>think</td><td>I think it's good. (opino)</td><td>I'm thinking about my exam. (pensando en)</td></tr>
          <tr><td>have</td><td>She has two cats. (posee)</td><td>She's having lunch / a shower / a party.</td></tr>
          <tr><td>see</td><td>I see what you mean. (entiendo)</td><td>I'm seeing the doctor at 5. (cita)</td></tr>
          <tr><td>taste / smell</td><td>This soup tastes great. (sabe)</td><td>He's tasting the soup. (la prueba)</td></tr>
          <tr><td>look</td><td>You look tired. (pareces)</td><td>I'm looking for my phone. (busco)</td></tr>
          <tr><td>be</td><td>He is rude. (es así)</td><td>He's being rude today. (se porta así hoy)</td></tr>
        </tbody></table>
      </>
    },
    {
      h: '5. Orden de los adverbios de frecuencia',
      body: <>
        <table><tbody>
          <tr><td>Antes del verbo principal</td><td><F>She <b>always</b> gets up early.</F> <F>I <b>don't usually</b> drink coffee.</F></td></tr>
          <tr><td>DESPUÉS de <b>be</b></td><td><F>He is <b>never</b> late.</F> <F>They are <b>often</b> tired.</F></td></tr>
          <tr><td>Entre auxiliar y verbo</td><td><F>Do you <b>often</b> go out?</F></td></tr>
          <tr><td>Expresiones largas al final</td><td><F>I go to the gym <b>twice a week</b>.</F></td></tr>
        </tbody></table>
        <div className="tip">always 100% › usually › often › sometimes › rarely/seldom › never 0%</div>
      </>
    },
    {
      h: '6. Preguntas de sujeto (trampa)',
      body: <div className="key">
        Si <b>who / what</b> es el SUJETO (preguntas quién hace la acción), <b>NO</b> se usa do/does y el verbo lleva -s:<br />
        <F>Who <b>lives</b> here?</F> (✘ Who does live here?) · <F>What <b>happens</b> next?</F><br />
        Si preguntas por el OBJETO, sí va do/does: <F>Who <b>do</b> you love?</F> · <F>What <b>does</b> she want?</F>
      </div>
    },
  ],
  errors: [
    ['She work in a hospital.', 'She works in a hospital.', 'he/she/it en afirmativa → verbo + s.'],
    ['Does she works here?', 'Does she work here?', 'Con does el verbo va en BASE (la -s ya está en does).'],
    ["He don't like fish.", "He doesn't like fish.", "he/she/it → doesn't."],
    ["She doesn't has a car.", "She doesn't have a car.", "Después de doesn't: have (base), nunca has."],
    ['I am knowing the answer.', 'I know the answer.', 'know es verbo de estado: nunca -ing.'],
    ["I'm agree with you.", 'I agree with you.', 'agree es un VERBO; no lleva am.'],
    ['Are you like pizza?', 'Do you like pizza?', 'like es verbo normal en simple → Do.'],
    ['Where you live?', 'Where do you live?', 'La pregunta necesita auxiliar (do/does).'],
    ['Who does live here?', 'Who lives here?', 'Pregunta de sujeto: sin do/does.'],
    ['Look! It rains.', "Look! It's raining.", 'Look!/now → acción en progreso → continuo.'],
    ['Water is boiling at 100 °C.', 'Water boils at 100 °C.', 'Hecho científico → simple.'],
    ['She always is late.', 'She is always late.', 'Con be, el adverbio va DESPUÉS.'],
    ['I go usually by bus.', 'I usually go by bus.', 'Adverbio antes del verbo principal.'],
    ['He studys / is runing / is makeing', 'He studies / is running / is making', 'Ortografía: y→ies · dobla consonante · quita e.'],
    ["I'm usually getting up at 7.", 'I usually get up at 7.', 'Rutina con usually → simple.'],
    ["What are you doing? — I'm a doctor.", "What do you do? — I'm a doctor.", 'Profesión → What do you do?'],
    ['The train is leaving at 6 tomorrow (horario).', 'The train leaves at 6 tomorrow.', 'Horario oficial → simple (aunque sea futuro).'],
    ['She is having two brothers.', 'She has two brothers.', 'have = poseer → estado → simple.'],
  ],
  quiz: [
    { t: 'mc', q: "My brother ___ in a bank. He's a cashier.", o: ['work', 'works', 'is work', 'working'], a: 1, e: 'Situación permanente + he → works.' },
    { t: 'mc', q: 'Be quiet! The baby ___.', o: ['sleeps', 'is sleeping', 'sleep', 'does sleep'], a: 1, e: 'Be quiet! → ahora mismo → continuo.' },
    { t: 'mc', q: '___ your sister speak French?', o: ['Do', 'Is', 'Does', 'Are'], a: 2, e: 'speak es verbo normal y sister = she → Does.' },
    { t: 'mc', q: 'I ___ what you mean.', o: ['am understanding', 'understand', 'understands', 'am understand'], a: 1, e: 'understand = verbo de estado → simple.' },
    { t: 'mc', q: 'Water ___ at 0 °C.', o: ['is freezing', 'freezes', 'freeze', 'are freezing'], a: 1, e: 'Hecho científico → simple + s (water = it).' },
    { t: 'mc', q: 'We ___ dinner right now. Can I call you later?', o: ['have', 'are having', 'has', 'having'], a: 1, e: 'have = comer (acción) + right now → continuo.' },
    { t: 'mc', q: 'She ___ two cats and a dog.', o: ['is having', 'have', 'has', 'haves'], a: 2, e: 'have = poseer → estado → has.' },
    { t: 'mc', q: "The film ___ at 8:30 tonight, so don't be late.", o: ['starts', 'is starting', 'start', 'does start'], a: 0, e: 'Horario fijo → present simple aunque sea futuro.' },
    { t: 'mc', q: "I ___ my grandparents tomorrow. We've already bought the tickets.", o: ['visit', 'am visiting', 'visits', 'am visit'], a: 1, e: 'Plan acordado → present continuous con valor futuro.' },
    { t: 'mc', q: 'Which is correct?', o: ['He is never late.', 'He never is late.', 'He is late never.', 'Never he is late.'], a: 0, e: 'Con be el adverbio de frecuencia va después.' },
    { t: 'mc', q: 'Which is correct?', o: ['Who does live in that house?', 'Who lives in that house?', 'Who live in that house?', 'Who is live in that house?'], a: 1, e: 'Pregunta de sujeto: sin auxiliar, verbo + s.' },
    { t: 'mc', q: "What ___? — I'm an engineer.", o: ['are you doing', 'do you do', 'you do', 'are you do'], a: 1, e: 'Profesión → What do you do?' },
    { t: 'mc', q: "He ___ his keys! It's so annoying.", o: ['always loses', 'is always losing', 'always is losing', 'is always lose'], a: 1, e: 'always + continuo = queja.' },
    { t: 'mc', q: 'I ___ about changing my job. What do you think?', o: ['think', 'am thinking', 'thinks', 'am think'], a: 1, e: 'think about = considerar (acción) → continuo. (I think = opino → simple).' },
    { t: 'mc', q: 'This soup ___ delicious!', o: ['is tasting', 'tastes', 'taste', 'is taste'], a: 1, e: 'taste = tener sabor (estado) → simple.' },
    { t: 'mc', q: 'Prices ___ higher and higher every year.', o: ['get', 'are getting', 'gets', 'getting'], a: 1, e: 'Cambio/tendencia (higher and higher) → continuo.' },
    { t: 'mc', q: 'Choose the correct negative: "She plays tennis."', o: ["She don't play tennis.", "She doesn't plays tennis.", "She doesn't play tennis.", "She isn't play tennis."], a: 2, e: "doesn't + BASE." },
    { t: 'mc', q: 'I usually walk to school, but this week I ___ the bus because my leg hurts.', o: ['take', 'am taking', 'takes', 'took'], a: 1, e: 'usually → simple; this week (temporal) → continuo.' },
    { t: 'mc', q: 'She ___ English every evening.', o: ['studys', 'studies', 'study', 'is studies'], a: 1, e: 'study → studies (consonante + y → ies).' },
    { t: 'mc', q: 'He ___ TV every night.', o: ['watchs', 'watch', 'watches', 'is watch'], a: 2, e: 'Termina en ch → +es.' },
    { t: 'mc', q: 'Look! Those boys ___ to the bus.', o: ['run', 'are runing', 'runs', 'are running'], a: 3, e: 'Look! → continuo; run → running (dobla n).' },
    { t: 'mc', q: '___ horror films?', o: ['Are you like', 'Do you like', 'Does you like', 'You like'], a: 1, e: 'like = estado → Do you like…?' },
    { t: 'mc', q: 'My dad ___ on Sundays.', o: ["don't work", "doesn't works", "doesn't work", "isn't work"], a: 2, e: "he → doesn't + base." },
    { t: 'mc', q: "I'm sorry, I can't talk. I ___.", o: ['drive', 'am driving', 'am driveing', 'drives'], a: 1, e: 'Ahora mismo → am driving (drive → driving: quita e).' },
    { t: 'mc', q: 'Which sentence is correct?', o: ['Does she has a car?', 'Does she have a car?', 'Do she have a car?', 'Is she have a car?'], a: 1, e: 'Does + have (base).' },
    { t: 'mc', q: 'Which sentence is correct?', o: ['I am wanting a new phone.', 'I wants a new phone.', 'I want a new phone.', "I'm want a new phone."], a: 2, e: 'want = estado → simple.' },
    { t: 'mc', q: 'Which sentence is correct?', o: ['Where your parents live?', 'Where do your parents live?', 'Where does your parents live?', 'Where are your parents live?'], a: 1, e: 'Falta el auxiliar do (parents = they).' },
    { t: 'mc', q: 'Which sentence is correct?', o: ['I go usually to the gym on Mondays.', 'I usually go to the gym on Mondays.', 'Usually I go to the gym usually.', 'I usually am going to the gym on Mondays.'], a: 1, e: 'Adverbio antes del verbo principal; rutina → simple.' },
  ],
}
