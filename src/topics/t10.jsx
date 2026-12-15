// Tema 10 · Comparativos, adverbios, cuantificadores, artículos, pronombres
import { F, Case } from './ui.jsx'

export default {
  title: 'Tema 10 · Comparativos, adverbios, cuantificadores y artículos',
  intro: (
    <div className="key big">
      <b>Corto (1 sílaba o -y)</b> → <F>-er than</F> / <F>the -est</F> · <b>Largo</b> → <F>more … than</F> / <F>the most …</F><br />
      <b>Contable</b> (se puede contar: books) → many / a few · <b>Incontable</b> (water, money, advice) → much / a little<br />
      <span className="tip">Nunca doble: ✘ more bigger · ✘ the most best.</span>
    </div>
  ),
  blocks: [
    {
      h: '1. Comparativos y superlativos',
      body: <>
        <table><tbody>
          <tr><th>Adjetivo</th><th>Comparativo</th><th>Superlativo</th></tr>
          <tr><td>1 sílaba: tall, cheap</td><td>taller, cheaper</td><td>the tallest, the cheapest</td></tr>
          <tr><td>termina en e: nice, large</td><td>nicer</td><td>the nicest</td></tr>
          <tr><td>CVC: big, hot, thin</td><td>bi<b>gg</b>er, ho<b>tt</b>er</td><td>the biggest</td></tr>
          <tr><td>-y: easy, happy, busy</td><td>eas<b>ier</b>, happ<b>ier</b></td><td>the easiest</td></tr>
          <tr><td>2+ sílabas: expensive, interesting</td><td>more expensive</td><td>the most expensive</td></tr>
          <tr><td><b>Irregulares</b></td><td>good → <b>better</b> · bad → <b>worse</b> · far → <b>farther/further</b> · many/much → <b>more</b> · little → <b>less</b></td><td>the best · the worst · the farthest · the most · the least</td></tr>
        </tbody></table>
        <div className="cases">
          <Case k="s" n="Igualdad" e="She's as tall as her mum. It isn't as cold as yesterday." w="as + adj + as (✘ as taller as / ✘ as tall than)" />
          <Case k="s" n="Cuanto más… más…" e="The more you practise, the better you get." />
          <Case k="c" n="Cada vez más" e="It's getting colder and colder. More and more expensive." />
          <Case k="c" n="Superlativo + in / of" e="the tallest building in the world · the best of all" w="in + lugar/grupo (✘ of the world)." />
          <Case k="p" n="Intensificar comparativo" e="much / a lot / far better · a bit / slightly cheaper" w="✘ very better." />
        </div>
      </>
    },
    {
      h: '2. Adverbios, too / enough, so / such, -ed / -ing',
      body: <table><tbody>
        <tr><td>Adverbio de modo</td><td>adj + <b>-ly</b>: quick → quickly · careful → carefully · easy → easily · <b>good → well</b> · fast / hard / late = iguales (hardly = apenas, lately = últimamente)</td></tr>
        <tr><td>too + adj</td><td>demasiado (negativo): <F>It's <b>too</b> expensive to buy.</F></td></tr>
        <tr><td>adj + enough</td><td>suficiente (va DESPUÉS del adjetivo): <F>He isn't old <b>enough</b>.</F> · enough + sustantivo: <F><b>enough</b> money</F></td></tr>
        <tr><td>so + adj</td><td><F>The film was <b>so</b> boring that I slept.</F></td></tr>
        <tr><td>such (a) + adj + noun</td><td><F>It was <b>such a</b> boring film.</F> · <F><b>such</b> nice people</F></td></tr>
        <tr><td>-ed / -ing</td><td>-ed = cómo me siento (I'm <b>bored</b>, interested, tired) · -ing = cómo es la cosa (the film is <b>boring</b>, interesting)</td></tr>
      </tbody></table>
    },
    {
      h: '3. Cuantificadores',
      body: <>
        <table><tbody>
          <tr><th>Contables (plural)</th><th>Incontables</th></tr>
          <tr><td><b>many</b> (preguntas / negativas): How many books?</td><td><b>much</b>: How much money? I don't have much time.</td></tr>
          <tr><td><b>a few</b> = algunos (suficiente) · <b>few</b> = casi ninguno</td><td><b>a little</b> = un poco · <b>little</b> = casi nada</td></tr>
          <tr><td><b>fewer</b> people</td><td><b>less</b> water</td></tr>
          <tr><td colSpan="2">Ambos: a lot of / lots of · some (afirmativas y ofrecimientos: Would you like some tea?) · any (negativas y preguntas) · no · enough</td></tr>
        </tbody></table>
        <div className="key">Incontables que parecen contables: <b>advice, information, news, money, furniture, luggage, homework, bread, weather, work, hair, traffic</b> → sin a/an y sin plural: ✘ an advice → <F>some advice / a piece of advice</F>. <F>The news <b>is</b> good.</F></div>
        <div className="tip">some-/any-/no-/every- + body/thing/where: Somebody called. Is anybody there? Nobody knows. Everyone <b>is</b> here (singular).</div>
      </>
    },
    {
      h: '4. Artículos y pronombres',
      body: <>
        <table><tbody>
          <tr><td><b>a / an</b></td><td>primera mención, profesión, uno cualquiera. <b>an</b> por SONIDO vocal: an hour, an umbrella, but a university, a European</td></tr>
          <tr><td><b>the</b></td><td>ya mencionado, único (the sun), superlativos, ríos/mares/cordilleras (the Amazon, the Andes), instrumentos (play the guitar), the + plural de países (the USA)</td></tr>
          <tr><td><b>Ø (sin artículo)</b></td><td>plurales/incontables en general (Dogs are loyal. I love music), deportes (play football), comidas (have breakfast), idiomas, la mayoría de países y ciudades, go to school/bed/work, at home</td></tr>
        </tbody></table>
        <table><tbody>
          <tr><th>Sujeto</th><th>Objeto</th><th>Posesivo adj.</th><th>Posesivo pron.</th><th>Reflexivo</th></tr>
          <tr><td>I</td><td>me</td><td>my</td><td>mine</td><td>myself</td></tr>
          <tr><td>he / she / it</td><td>him / her / it</td><td>his / her / its</td><td>his / hers / —</td><td>himself / herself / itself</td></tr>
          <tr><td>we / they</td><td>us / them</td><td>our / their</td><td>ours / theirs</td><td>ourselves / themselves</td></tr>
        </tbody></table>
        <div className="tip">its (de ello) ≠ it's (it is) · their ≠ there ≠ they're · whose ≠ who's.</div>
      </>
    },
  ],
  errors: [
    ['She is more tall than me.', 'She is taller than me.', 'Adjetivo corto → -er.'],
    ['This is more bigger.', 'This is bigger.', 'No dobles el comparativo.'],
    ['He is the most good player.', 'He is the best player.', 'good → better → the best.'],
    ['She is as tall than her sister.', 'She is as tall as her sister.', 'as … as.'],
    ['the tallest building of the world', 'the tallest building in the world', 'Superlativo + in + lugar.'],
    ['He speaks English very good.', 'He speaks English very well.', 'Adverbio de good → well.'],
    ["He isn't enough old.", "He isn't old enough.", 'enough va después del adjetivo.'],
    ['It was so a nice day.', 'It was such a nice day.', 'such a + adj + noun.'],
    ['I am boring in this class.', 'I am bored in this class.', 'Cómo me siento → -ed.'],
    ['Can you give me an advice?', 'Can you give me some advice?', 'advice es incontable.'],
    ['How much people came?', 'How many people came?', 'people = contable → many.'],
    ['The news are bad.', 'The news is bad.', 'news es incontable (singular).'],
    ['She is a honest person.', 'She is an honest person.', 'an por sonido vocal (h muda).'],
    ['I play the football.', 'I play football.', 'Deportes sin artículo.'],
    ['This book is my.', 'This book is mine.', 'Pronombre posesivo → mine.'],
  ],
  quiz: [
    { t: 'mc', q: 'My brother is ___ than me.', o: ['more tall', 'taller', 'tallest', 'more taller'], a: 1, e: 'Corto → -er.' },
    { t: 'mc', q: 'This is ___ book I have ever read.', o: ['the most interesting', 'the more interesting', 'most interesting', 'the interestingest'], a: 0, e: 'Largo → the most.' },
    { t: 'mc', q: 'Today is ___ than yesterday.', o: ['badder', 'worse', 'worst', 'more bad'], a: 1, e: 'bad → worse.' },
    { t: 'mc', q: 'She is ___ student in the class.', o: ['the better', 'the best', 'the most good', 'best'], a: 1, e: 'good → the best.' },
    { t: 'mc', q: 'My car is not as fast ___ yours.', o: ['than', 'as', 'that', 'like'], a: 1, e: 'as … as.' },
    { t: 'mc', q: 'The ___ you study, the ___ your marks will be.', o: ['more / better', 'most / best', 'more / good', 'much / better'], a: 0, e: 'The more…, the better…' },
    { t: 'mc', q: 'This exercise is ___ easier than the last one.', o: ['very', 'much', 'more', 'most'], a: 1, e: 'Intensificar comparativo → much / a lot (✘ very).' },
    { t: 'mc', q: 'She drives very ___.', o: ['careful', 'carefully', 'carefuly', 'care'], a: 1, e: 'Adverbio → carefully.' },
    { t: 'mc', q: "He's not ___ to vote. He's only 15.", o: ['enough old', 'old enough', 'too old', 'so old'], a: 1, e: 'adj + enough.' },
    { t: 'mc', q: "This coffee is ___ hot to drink.", o: ['too', 'enough', 'so', 'such'], a: 0, e: 'Demasiado → too + adj.' },
    { t: 'mc', q: 'It was ___ good film that we watched it twice.', o: ['so', 'such a', 'so a', 'such'], a: 1, e: 'such a + adj + noun.' },
    { t: 'mc', q: 'The lesson was really ___. I almost fell asleep.', o: ['bored', 'boring', 'bore', 'boredom'], a: 1, e: 'Describe la cosa → -ing.' },
    { t: 'mc', q: 'How ___ money do you need?', o: ['many', 'much', 'few', 'a few'], a: 1, e: 'money incontable → much.' },
    { t: 'mc', q: 'There were ___ people at the party; it was nearly empty.', o: ['a few', 'few', 'a little', 'little'], a: 1, e: 'Casi ninguno (negativo) + contable → few.' },
    { t: 'mc', q: "I've got ___ time, so let's have a coffee.", o: ['a few', 'a little', 'few', 'many'], a: 1, e: 'Un poco (positivo) + incontable → a little.' },
    { t: 'mc', q: 'Can I give you ___?', o: ['an advice', 'some advice', 'advices', 'a advice'], a: 1, e: 'advice incontable.' },
    { t: 'mc', q: "Is there ___ milk in the fridge?", o: ['some', 'any', 'many', 'a'], a: 1, e: 'Pregunta → any.' },
    { t: 'mc', q: 'She is ___ engineer.', o: ['a', 'an', 'the', '—'], a: 1, e: 'Sonido vocal → an.' },
    { t: 'mc', q: 'He wants to study at ___ university in Quito.', o: ['an', 'a', '—', 'the a'], a: 1, e: 'university suena /ju/ → a.' },
    { t: 'mc', q: 'I play ___ piano and my brother plays ___ tennis.', o: ['the / the', 'the / —', '— / the', 'a / —'], a: 1, e: 'Instrumentos con the, deportes sin artículo.' },
    { t: 'mc', q: 'Is this bag ___? — No, it\'s ___.', o: ['your / her', 'yours / hers', 'yours / her', 'you / she'], a: 1, e: 'Pronombres posesivos: yours / hers.' },
    { t: 'mc', q: 'The dog hurt ___ leg.', o: ["it's", 'its', 'it', 'his own'], a: 1, e: 'Posesivo → its (it\'s = it is).' },
    { t: 'mc', q: 'The news ___ very good today.', o: ['are', 'is', 'were', 'have'], a: 1, e: 'news = incontable → is.' },
  ],
}
