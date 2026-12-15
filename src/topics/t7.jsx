// Tema 7 · Voz pasiva + causativa
import { F, Case } from './ui.jsx'

export default {
  title: 'Tema 7 · Voz pasiva + causativa (have / get something done)',
  intro: (
    <div className="key big">
      <b>Pasiva:</b> <F>objeto + BE (en el mismo tiempo) + PARTICIPIO (+ by …)</F><br />
      El tiempo verbal lo lleva <b>be</b>; el verbo principal siempre va en <b>participio</b>.<br />
      <F>They built it.</F> → <F>It <b>was built</b>.</F> · <span className="tip">Se usa cuando no importa / no se sabe quién lo hace.</span>
    </div>
  ),
  blocks: [
    {
      h: '1. La pasiva en cada tiempo',
      body: <table><tbody>
        <tr><th>Tiempo</th><th>Activa</th><th>Pasiva</th></tr>
        <tr><td>Present simple</td><td>They make cars here.</td><td>Cars <b>are made</b> here.</td></tr>
        <tr><td>Present continuous</td><td>They are painting the house.</td><td>The house <b>is being painted</b>.</td></tr>
        <tr><td>Past simple</td><td>Someone stole my bike.</td><td>My bike <b>was stolen</b>.</td></tr>
        <tr><td>Past continuous</td><td>They were repairing the road.</td><td>The road <b>was being repaired</b>.</td></tr>
        <tr><td>Present perfect</td><td>They have sold the house.</td><td>The house <b>has been sold</b>.</td></tr>
        <tr><td>Past perfect</td><td>They had finished the work.</td><td>The work <b>had been finished</b>.</td></tr>
        <tr><td>Future (will)</td><td>They will open a shop.</td><td>A shop <b>will be opened</b>.</td></tr>
        <tr><td>Going to</td><td>They are going to build a bridge.</td><td>A bridge <b>is going to be built</b>.</td></tr>
        <tr><td>Modal</td><td>You must do it.</td><td>It <b>must be done</b>.</td></tr>
      </tbody></table>
    },
    {
      h: '2. Casos que caen',
      body: <div className="cases">
        <Case k="s" n="Con by (agente)" e="Hamlet was written by Shakespeare." w="Solo si importa quién lo hizo. by people / by someone → se omite." />
        <Case k="s" n="Preguntas y negativas" e="Was it made in China? The letter hasn't been sent yet. Where were you born?" w="El auxiliar es be: Was it…? (✘ Did it was made?)" />
        <Case k="c" n="Dos objetos" e="They gave me a prize. → I was given a prize." w="La persona suele pasar a sujeto." />
        <Case k="c" n="It is said that… / He is said to…" e="It is said that he is rich. = He is said to be rich." w="Pasiva impersonal (say, believe, think, know)." />
        <Case k="p" n="Causativa: have something done" e="I had my hair cut. We're having the kitchen painted." w="Otro lo hace por ti (lo pagas o lo pides)." />
        <Case k="p" n="Causativa: get something done" e="I need to get my car repaired." w="Igual que have, más informal." />
        <Case k="x" n="Causativa = algo malo" e="She had her bag stolen." w="Le pasó algo (no lo pidió)." />
      </div>
    },
    {
      h: '3. Causativa: la fórmula',
      body: <div className="key">
        <F>sujeto + have / get (en cualquier tiempo) + OBJETO + PARTICIPIO</F><br />
        <F>I <b>cut my hair</b>.</F> → lo corté yo · <F>I <b>had my hair cut</b>.</F> → me lo cortó el peluquero.<br />
        <F>She <b>is having</b> her nails <b>done</b>.</F> · <F>We <b>will have</b> the windows <b>cleaned</b>.</F> · <F>Have you <b>had</b> your eyes <b>tested</b>?</F>
      </div>
    },
  ],
  errors: [
    ['The house was build in 1990.', 'The house was built in 1990.', 'Pasiva → participio (built).'],
    ['English is speak in many countries.', 'English is spoken in many countries.', 'speak → spoken.'],
    ['The car was repaired from a mechanic.', 'The car was repaired by a mechanic.', 'Agente → by.'],
    ['Did the window broken?', 'Was the window broken?', 'Pregunta pasiva → auxiliar be.'],
    ['The road is repairing now.', 'The road is being repaired now.', 'Continuo pasivo → is being + participio.'],
    ['The letter has sent.', 'The letter has been sent.', 'Perfect pasivo → has been + participio.'],
    ['It will finished tomorrow.', 'It will be finished tomorrow.', 'Futuro pasivo → will be + participio.'],
    ['I cut my hair at the hairdresser\'s.', "I had my hair cut at the hairdresser's.", 'Lo hizo otro → causativa.'],
    ['I had cut my hair (causativa).', 'I had my hair cut.', 'Orden: have + OBJETO + participio.'],
    ['I was born on 1999.', 'I was born in 1999.', 'Año → in (y born es pasiva).'],
  ],
  quiz: [
    { t: 'mc', q: 'This bridge ___ in 1950.', o: ['built', 'was built', 'was build', 'has built'], a: 1, e: 'Past simple pasivo → was + participio.' },
    { t: 'mc', q: 'Spanish ___ in most of South America.', o: ['speaks', 'is spoken', 'is speak', 'spoke'], a: 1, e: 'Present simple pasivo.' },
    { t: 'mc', q: 'My wallet ___! I can\'t find it anywhere.', o: ['has stolen', 'has been stolen', 'was stealing', 'stole'], a: 1, e: 'Present perfect pasivo: has been + participio.' },
    { t: 'mc', q: 'The room ___ at the moment, so you can\'t go in.', o: ['is cleaned', 'is being cleaned', 'is cleaning', 'cleans'], a: 1, e: 'Continuo pasivo: is being + participio.' },
    { t: 'mc', q: 'The results ___ next week.', o: ['will announce', 'will be announced', 'are announce', 'will announced'], a: 1, e: 'Futuro pasivo: will be + participio.' },
    { t: 'mc', q: '"Mona Lisa" was painted ___ Leonardo da Vinci.', o: ['from', 'with', 'by', 'of'], a: 2, e: 'Agente → by.' },
    { t: 'mc', q: '___ this phone made in Korea?', o: ['Did', 'Was', 'Has', 'Does'], a: 1, e: 'Pregunta pasiva → Was…made?' },
    { t: 'mc', q: 'Where ___ born?', o: ['did you', 'were you', 'have you', 'you were'], a: 1, e: 'born es pasiva → Where were you born?' },
    { t: 'mc', q: 'Active: "Someone has broken the window." Passive:', o: ['The window has broken.', 'The window has been broken.', 'The window was broke.', 'The window is broken by someone has.'], a: 1, e: 'Mismo tiempo (present perfect) → has been broken.' },
    { t: 'mc', q: 'Active: "They are building a new school." Passive:', o: ['A new school is built.', 'A new school is being built.', 'A new school was building.', 'A new school has built.'], a: 1, e: 'Continuo → is being built.' },
    { t: 'mc', q: 'This work ___ done before Friday.', o: ['must', 'must be', 'must been', 'must to be'], a: 1, e: 'Modal pasivo → must be + participio.' },
    { t: 'mc', q: 'When we arrived, the food ___ already ___.', o: ['had / eaten', 'had / been eaten', 'was / eating', 'has / been eaten'], a: 1, e: 'Past perfect pasivo → had been eaten.' },
    { t: 'mc', q: 'I ___ my car ___ yesterday. It was making a strange noise.', o: ['repaired / —', 'had / repaired', 'had / repair', 'was / repaired'], a: 1, e: 'Causativa: had + objeto + participio.' },
    { t: 'mc', q: "She's going to ___ her hair ___ for the wedding.", o: ['have / done', 'do / have', 'have / do', 'get / doing'], a: 0, e: 'have + objeto + participio.' },
    { t: 'mc', q: 'Which sentence means "someone else cut my hair"?', o: ['I cut my hair.', 'I had cut my hair.', 'I had my hair cut.', 'I have cut my hair.'], a: 2, e: 'Causativa: had my hair cut.' },
    { t: 'mc', q: 'We need to get the house ___ before winter.', o: ['paint', 'painting', 'painted', 'to paint'], a: 2, e: 'get + objeto + participio.' },
    { t: 'mc', q: 'He ___ his phone stolen on the bus.', o: ['had', 'was', 'did', 'got to'], a: 0, e: 'Algo malo que le pasó → had something done.' },
    { t: 'mc', q: 'It ___ that the company will close.', o: ['says', 'is said', 'said', 'is saying'], a: 1, e: 'Pasiva impersonal → It is said that…' },
    { t: 'mc', q: 'I ___ a free ticket by the organisers.', o: ['gave', 'was given', 'was give', 'have give'], a: 1, e: 'Dos objetos: la persona pasa a sujeto.' },
    { t: 'mc', q: 'The letters ___ yet.', o: ["haven't been sent", "haven't sent", "weren't send", "didn't been sent"], a: 0, e: 'yet → present perfect pasivo negativo.' },
  ],
}
