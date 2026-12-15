// Tema 5 · Condicionales + wish / if only / should have
import { F, Case } from './ui.jsx'

export default {
  title: 'Tema 5 · Condicionales (0, 1, 2, 3, mixto) + wish',
  intro: (
    <div className="key big">
      <b>¿Qué tan real es?</b><br />
      0️⃣ Siempre pasa → <F>If + presente, presente</F><br />
      1️⃣ Posible / real en el futuro → <F>If + presente, will + base</F><br />
      2️⃣ Imaginario ahora / poco probable → <F>If + pasado, would + base</F><br />
      3️⃣ Pasado que ya no se puede cambiar → <F>If + had + participio, would have + participio</F><br />
      <span className="tip">La parte del <b>if NUNCA</b> lleva will ni would.</span>
    </div>
  ),
  blocks: [
    {
      h: '1. Los 4 condicionales + mixto',
      body: <table><tbody>
        <tr><th>Tipo</th><th>If-clause</th><th>Resultado</th><th>Ejemplo</th></tr>
        <tr><td><b>Zero</b> · verdad general</td><td>presente</td><td>presente</td><td>If you heat ice, it melts.</td></tr>
        <tr><td><b>First</b> · posible</td><td>presente</td><td>will / can / may + base · imperativo</td><td>If it rains, we'll stay home. If you see him, call me.</td></tr>
        <tr><td><b>Second</b> · imaginario</td><td>pasado simple (were)</td><td>would / could / might + base</td><td>If I had money, I would travel. If I were you, I'd study.</td></tr>
        <tr><td><b>Third</b> · pasado irreal</td><td>had + participio</td><td>would have + participio</td><td>If she had studied, she would have passed.</td></tr>
        <tr><td><b>Mixto</b></td><td>had + participio (pasado)</td><td>would + base (ahora)</td><td>If I had taken the job, I would be rich now.</td></tr>
      </tbody></table>
    },
    {
      h: '2. Casos que se confunden',
      body: <div className="cases">
        <Case k="s" n="If I were you" e="If I were you, I'd apologise." w="Consejo. Con 2º condicional: were para todos (I/he/she were)." />
        <Case k="s" n="Orden invertido" e="We'll stay home if it rains." w="Si el if va segundo, no hay coma. La regla de tiempos no cambia." />
        <Case k="c" n="1º vs 2º" e="If I win the match… (es posible) / If I won the lottery… (muy improbable)" w="Mismo significado, distinta probabilidad." />
        <Case k="c" n="unless = if … not" e="You'll fail unless you study. = …if you don't study." />
        <Case k="p" n="as long as / provided that" e="You can go as long as you're back by 10." w="= solo si. Mismos tiempos que el 1º." />
        <Case k="p" n="in case" e="Take an umbrella in case it rains." w="= por si acaso (precaución), ≠ if." />
        <Case k="x" n="3º con could / might" e="If you had asked, I could have helped." w="could have / might have + participio." />
      </div>
    },
    {
      h: '3. Wish / If only / should have',
      body: <>
        <table><tbody>
          <tr><th>Quiero cambiar…</th><th>Fórmula</th><th>Ejemplo</th></tr>
          <tr><td>el <b>presente</b></td><td><F>wish + pasado simple</F></td><td>I wish I <b>had</b> a car. I wish I <b>were</b> taller. (= no tengo / no soy)</td></tr>
          <tr><td>el <b>pasado</b> (lamento)</td><td><F>wish + had + participio</F></td><td>I wish I <b>had studied</b> more. (= no estudié)</td></tr>
          <tr><td>queja de otro</td><td><F>wish + would + base</F></td><td>I wish you <b>would stop</b> talking!</td></tr>
          <tr><td>habilidad</td><td><F>wish + could + base</F></td><td>I wish I <b>could</b> swim.</td></tr>
          <tr><td>reproche / crítica</td><td><F>should have + participio</F></td><td>You <b>should have told</b> me. (no lo hiciste)</td></tr>
        </tbody></table>
        <div className="tip">If only = wish con más emoción: <i>If only I had listened!</i> · <i>It's time we went</i> (it's time + pasado).</div>
      </>
    },
  ],
  errors: [
    ['If it will rain, we will stay home.', "If it rains, we'll stay home.", 'Nunca will en la parte del if.'],
    ['If I would have money, I would buy it.', 'If I had money, I would buy it.', 'Nunca would en la parte del if.'],
    ['If I was you, I would go.', 'If I were you, I would go.', 'Consejo → If I were you.'],
    ['If she studied, she would have passed.', 'If she had studied, she would have passed.', '3º: had + participio en el if.'],
    ['If I had known, I would told you.', "If I had known, I would have told you.", '3º: would have + participio.'],
    ['I wish I have a car.', 'I wish I had a car.', 'wish (presente) + pasado.'],
    ['I wish I studied more for the last exam.', 'I wish I had studied more for the last exam.', 'Lamento del pasado → had + participio.'],
    ['You should told me.', 'You should have told me.', 'Reproche → should have + participio.'],
    ["Unless you don't hurry, you'll miss it.", "Unless you hurry, you'll miss it.", 'unless ya es negativo.'],
    ["If you heat water to 100°, it will boil (regla científica).", 'If you heat water to 100°, it boils.', 'Verdad general → zero.'],
  ],
  quiz: [
    { t: 'mc', q: 'If you heat ice, it ___.', o: ['melts', 'will melt', 'would melt', 'melted'], a: 0, e: 'Verdad general → zero conditional.' },
    { t: 'mc', q: 'If it ___ tomorrow, we will go to the beach.', o: ["doesn't rain", "won't rain", "wouldn't rain", "didn't rain"], a: 0, e: '1º: if + presente.' },
    { t: 'mc', q: 'If I ___ a lot of money, I would buy a house.', o: ['have', 'had', 'would have', 'will have'], a: 1, e: '2º: if + pasado.' },
    { t: 'mc', q: 'If I ___ you, I would talk to her.', o: ['am', 'was', 'were', 'be'], a: 2, e: 'Consejo → If I were you.' },
    { t: 'mc', q: 'If she had left earlier, she ___ the bus.', o: ['would catch', "wouldn't miss", 'would have caught', 'will catch'], a: 2, e: '3º: would have + participio.' },
    { t: 'mc', q: 'If they ___ harder, they would have won.', o: ['tried', 'had tried', 'would try', 'have tried'], a: 1, e: '3º: had + participio.' },
    { t: 'mc', q: 'What would you do if you ___ the lottery?', o: ['win', 'won', 'will win', 'had won'], a: 1, e: '2º (imaginario) → won.' },
    { t: 'mc', q: "You won't get the job ___ you improve your English.", o: ['if', 'unless', 'when', 'in case'], a: 1, e: 'unless = if not.' },
    { t: 'mc', q: 'Take your jacket ___ it gets cold.', o: ['unless', 'if', 'in case', 'as long as'], a: 2, e: 'Por si acaso → in case.' },
    { t: 'mc', q: 'If I had gone to bed earlier, I ___ so tired now.', o: ["wouldn't be", "wouldn't have been", "won't be", "am not"], a: 0, e: 'Mixto: pasado → resultado ahora (would + base).' },
    { t: 'mc', q: 'I wish I ___ taller.', o: ['am', 'were', 'will be', 'have been'], a: 1, e: 'wish (presente) + pasado (were).' },
    { t: 'mc', q: "I wish I ___ to your advice. Now I'm in trouble.", o: ['listened', 'had listened', 'would listen', 'listen'], a: 1, e: 'Lamento del pasado → had + participio.' },
    { t: 'mc', q: 'I wish my neighbours ___ so much noise!', o: ["wouldn't make", "didn't made", "won't make", "don't make"], a: 0, e: 'Queja sobre otros → wish + would.' },
    { t: 'mc', q: 'I wish I ___ play the guitar.', o: ['can', 'could', 'will', 'would can'], a: 1, e: 'Habilidad → wish + could.' },
    { t: 'mc', q: 'You failed. You ___ more.', o: ['should study', 'should have studied', 'should studied', 'had to study'], a: 1, e: 'Reproche del pasado → should have + participio.' },
    { t: 'mc', q: 'If you see Maria, ___ her to call me.', o: ['tell', 'would tell', 'told', 'will told'], a: 0, e: '1º con imperativo.' },
    { t: 'mc', q: 'Which sentence is correct?', o: ['If I will see him, I will tell him.', 'If I see him, I will tell him.', 'If I would see him, I tell him.', 'If I saw him, I will tell him.'], a: 1, e: '1º: presente + will.' },
    { t: 'mc', q: 'Which sentence is correct?', o: ['If I had known, I would have helped.', 'If I knew, I would have helped.', 'If I would have known, I would help.', 'If I had known, I would helped.'], a: 0, e: '3º completo.' },
    { t: 'mc', q: '"I don\'t have a car, so I can\'t drive to work." = If I ___ a car, I ___ drive to work.', o: ['have / will', 'had / could', 'had had / could have', 'have / can'], a: 1, e: 'Situación irreal presente → 2º.' },
    { t: 'mc', q: '"She didn\'t study, so she failed." = If she ___, she ___.', o: ['studied / would pass', 'had studied / would have passed', 'studies / will pass', 'had studied / would pass'], a: 1, e: 'Pasado irreal → 3º.' },
    { t: 'mc', q: 'You can borrow my car ___ you drive carefully.', o: ['unless', 'as long as', 'in case', 'otherwise'], a: 1, e: 'as long as = siempre que.' },
    { t: 'mc', q: "If only I ___ more time! I can't finish this.", o: ['have', 'had', 'will have', 'am having'], a: 1, e: 'If only (presente) + pasado.' },
  ],
}
