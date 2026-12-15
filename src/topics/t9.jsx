// Tema 9 · Relativos, gerundio / infinitivo, question tags
import { F, Case } from './ui.jsx'

export default {
  title: 'Tema 9 · Relativos, -ing vs to + verbo, question tags',
  intro: (
    <div className="key big">
      Tres estructuras de oración que caen como "elige la palabra":<br />
      🔗 <b>Relativos</b>: who (personas) · which (cosas) · that · whose (de quién) · where (lugar) · when (tiempo)<br />
      ➰ <b>-ing o to</b>: depende del verbo que va antes (hay que memorizar las listas)<br />
      ❓ <b>Tags</b>: afirmativa → tag negativo · negativa → tag afirmativo, con el MISMO auxiliar.
    </div>
  ),
  blocks: [
    {
      h: '1. Pronombres relativos',
      body: <>
        <table><tbody>
          <tr><td><b>who</b></td><td>personas</td><td>The man <b>who</b> lives next door is a doctor.</td></tr>
          <tr><td><b>which</b></td><td>cosas / animales</td><td>The book <b>which</b> I bought is great.</td></tr>
          <tr><td><b>that</b></td><td>personas o cosas (solo sin comas)</td><td>The car <b>that</b> he drives is old.</td></tr>
          <tr><td><b>whose</b></td><td>posesión (cuyo)</td><td>That's the girl <b>whose</b> dad is a pilot.</td></tr>
          <tr><td><b>where</b></td><td>lugar</td><td>This is the house <b>where</b> I grew up.</td></tr>
          <tr><td><b>when</b></td><td>tiempo</td><td>I remember the day <b>when</b> we met.</td></tr>
        </tbody></table>
        <div className="key">
          <b>Con comas</b> (non-defining, info extra): ✘ <b>that</b> → <F>My sister, <b>who</b> lives in Lima, is a nurse.</F><br />
          <b>Se puede omitir</b> el relativo cuando es OBJETO: <F>The film (that) I saw was great.</F> — no cuando es sujeto: <F>The man <b>who</b> called…</F><br />
          No repitas el pronombre: ✘ <i>The book which I read <b>it</b></i>.
        </div>
      </>
    },
    {
      h: '2. Gerundio (-ing) vs infinitivo (to + base)',
      body: <>
        <table><tbody>
          <tr><th>+ -ing</th><td>enjoy, avoid, finish, mind, suggest, keep, practise, miss, consider, imagine, give up, can't stand, don't mind, feel like, it's worth</td></tr>
          <tr><th>+ to</th><td>want, decide, hope, plan, need, promise, agree, refuse, manage, afford, learn, offer, expect, seem, would like</td></tr>
          <tr><th>+ ambos (igual)</th><td>like, love, hate, start, begin, continue, prefer</td></tr>
          <tr><th>después de preposición</th><td>siempre -ing: good <b>at</b> swimming, interested <b>in</b> learning, <b>before</b> leaving, look forward <b>to</b> seeing, <b>instead of</b> going</td></tr>
          <tr><th>sujeto</th><td>-ing: <b>Smoking</b> is bad for you.</td></tr>
          <tr><th>propósito (para)</th><td>to: I went to the shop <b>to buy</b> milk. (✘ for buy)</td></tr>
          <tr><th>make / let + base</th><td>She made me <b>cry</b>. Let me <b>go</b>. (sin to)</td></tr>
        </tbody></table>
        <h3>Cambian de significado</h3>
        <table><tbody>
          <tr><td><b>stop</b></td><td>stop smoking = dejar de fumar</td><td>stop to smoke = parar para fumar</td></tr>
          <tr><td><b>remember</b></td><td>remember locking = recuerdo haberlo hecho</td><td>remember to lock = acordarse de hacerlo</td></tr>
          <tr><td><b>forget</b></td><td>I'll never forget meeting you (recuerdo)</td><td>Don't forget to call (no olvides hacerlo)</td></tr>
          <tr><td><b>try</b></td><td>try opening the window (probar)</td><td>try to open (esforzarse)</td></tr>
        </tbody></table>
      </>
    },
    {
      h: '3. Question tags',
      body: <>
        <div className="cases">
          <Case k="s" n="Con auxiliar" e="She is tired, isn't she? You can swim, can't you? They have finished, haven't they?" />
          <Case k="s" n="Sin auxiliar → do / does / did" e="You like it, don't you? She works here, doesn't she? He went home, didn't he?" />
          <Case k="c" n="Negativa → tag positivo" e="He isn't here, is he? You didn't call, did you?" />
          <Case k="c" n="never / nobody / hardly = negativos" e="She never cooks, does she? Nobody called, did they?" />
          <Case k="p" n="Especiales" e="I'm late, aren't I? · Let's go, shall we? · Open the door, will you? · There's a bank, isn't there?" />
        </div>
        <div className="tip">El tag usa un pronombre: <i>Maria is nice, isn't <b>she</b>?</i> · <i>Everybody / nobody → they</i> · <i>This/that → it</i>.</div>
      </>
    },
  ],
  errors: [
    ['The man which lives here is a doctor.', 'The man who lives here is a doctor.', 'Persona → who.'],
    ['My brother, that lives in Quito, is a teacher.', 'My brother, who lives in Quito, is a teacher.', 'Con comas → nunca that.'],
    ['That\'s the girl who\'s father is a pilot.', "That's the girl whose father is a pilot.", 'Posesión → whose.'],
    ['The book which I read it was great.', 'The book which I read was great.', 'No repitas el objeto.'],
    ['I enjoy to swim.', 'I enjoy swimming.', 'enjoy + -ing.'],
    ['I want going out.', 'I want to go out.', 'want + to.'],
    ["I'm looking forward to see you.", "I'm looking forward to seeing you.", 'look forward to + -ing (to es preposición).'],
    ['I went there for buy bread.', 'I went there to buy bread.', 'Propósito → to + base.'],
    ['She made me to cry.', 'She made me cry.', 'make + base.'],
    ["She's nice, doesn't she?", "She's nice, isn't she?", 'Mismo auxiliar (is).'],
    ["I'm right, amn't I?", "I'm right, aren't I?", 'I am → aren\'t I.'],
    ['He never calls, doesn\'t he?', 'He never calls, does he?', 'never = negativo → tag positivo.'],
  ],
  quiz: [
    { t: 'mc', q: 'The woman ___ lives next door is very friendly.', o: ['which', 'who', 'whose', 'where'], a: 1, e: 'Persona sujeto → who.' },
    { t: 'mc', q: 'This is the restaurant ___ we had our first date.', o: ['which', 'who', 'where', 'whose'], a: 2, e: 'Lugar → where.' },
    { t: 'mc', q: "That's the boy ___ mother is my teacher.", o: ['who', "who's", 'whose', 'which'], a: 2, e: 'Posesión → whose.' },
    { t: 'mc', q: 'The phone ___ I bought last week is broken.', o: ['who', 'which', 'whose', 'where'], a: 1, e: 'Cosa → which / that.' },
    { t: 'mc', q: 'My father, ___ is 60, still plays football.', o: ['that', 'who', 'which', 'whose'], a: 1, e: 'Con comas y persona → who (nunca that).' },
    { t: 'mc', q: 'In which sentence can you OMIT the relative pronoun?', o: ['The man who called was rude.', 'The film that we watched was long.', 'The dog which bit me ran away.', 'The girl who won is my cousin.'], a: 1, e: 'Se omite cuando es objeto (we watched it).' },
    { t: 'mc', q: 'I really enjoy ___ in the sea.', o: ['to swim', 'swimming', 'swim', 'to swimming'], a: 1, e: 'enjoy + -ing.' },
    { t: 'mc', q: 'We decided ___ a taxi because it was late.', o: ['taking', 'to take', 'take', 'took'], a: 1, e: 'decide + to.' },
    { t: 'mc', q: "Would you mind ___ the window?", o: ['to close', 'closing', 'close', 'closed'], a: 1, e: 'mind + -ing.' },
    { t: 'mc', q: "I'm really looking forward to ___ you.", o: ['see', 'seeing', 'to see', 'saw'], a: 1, e: 'look forward to + -ing.' },
    { t: 'mc', q: "She's very good at ___ problems.", o: ['solve', 'to solve', 'solving', 'solved'], a: 2, e: 'Preposición + -ing.' },
    { t: 'mc', q: 'He went to the bank ___ some money.', o: ['for get', 'to get', 'getting', 'for getting'], a: 1, e: 'Propósito → to + base.' },
    { t: 'mc', q: "My parents won't let me ___ out late.", o: ['to stay', 'stay', 'staying', 'stayed'], a: 1, e: 'let + base.' },
    { t: 'mc', q: 'He stopped ___ two years ago. He feels much healthier now.', o: ['to smoke', 'smoking', 'smoke', 'smoked'], a: 1, e: 'stop + -ing = dejar de.' },
    { t: 'mc', q: "Remember ___ the door when you leave!", o: ['locking', 'to lock', 'lock', 'locked'], a: 1, e: 'remember to = acordarse de hacerlo.' },
    { t: 'mc', q: "I can't afford ___ a new car.", o: ['buying', 'to buy', 'buy', 'bought'], a: 1, e: 'afford + to.' },
    { t: 'mc', q: 'You speak Spanish, ___?', o: ["don't you", "aren't you", "do you", "doesn't you"], a: 0, e: 'Sin auxiliar → do; afirmativa → tag negativo.' },
    { t: 'mc', q: "She can't drive, ___?", o: ["can't she", 'can she', 'does she', "doesn't she"], a: 1, e: 'Negativa → tag positivo con can.' },
    { t: 'mc', q: 'They went to the party, ___?', o: ["didn't they", "weren't they", "don't they", 'did they'], a: 0, e: 'Past simple → didn\'t.' },
    { t: 'mc', q: "I'm late again, ___?", o: ["amn't I", "aren't I", "am not I", "isn't I"], a: 1, e: 'I am → aren\'t I.' },
    { t: 'mc', q: "Let's go to the cinema, ___?", o: ['will we', 'shall we', "don't we", 'do we'], a: 1, e: "Let's → shall we." },
    { t: 'mc', q: 'He has never been to Europe, ___?', o: ["hasn't he", 'has he', "doesn't he", 'did he'], a: 1, e: 'never = negativo → has he.' },
    { t: 'mc', q: "There's a pharmacy near here, ___?", o: ["isn't it", "isn't there", "is there", "doesn't it"], a: 1, e: "There is → isn't there." },
  ],
}
