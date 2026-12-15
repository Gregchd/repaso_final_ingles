// Tema 3 · Present Perfect (simple y continuo) vs Past Simple
import { F, Case } from './ui.jsx'

export default {
  title: 'Tema 3 · Present Perfect vs Past Simple',
  intro: (
    <div className="key big">
      <b>La pregunta clave:</b> ¿dice <b>CUÁNDO</b> pasó (una fecha o momento terminado)? → <b>PAST SIMPLE</b>.<br />
      ¿No dice cuándo, o el periodo <b>sigue abierto hasta hoy</b> (for, since, ever, yet, today, this week…)? → <b>PRESENT PERFECT</b>.<br />
      <span className="tip">yesterday · ago · last week · in 2019 · when I was a child → <b>nunca</b> con have/has.</span>
    </div>
  ),
  blocks: [
    {
      h: '1. Las fórmulas',
      body: <>
        <table><tbody>
          <tr><th></th><th>Present Perfect</th><th>Present Perfect Continuous</th></tr>
          <tr><td><b>+</b></td><td><F>I/you/we/they have + participio</F><br /><F>he/she/it has + participio</F></td><td><F>have / has been + -ing</F></td></tr>
          <tr><td><b>−</b></td><td><F>haven't / hasn't + participio</F></td><td><F>haven't / hasn't been + -ing</F></td></tr>
          <tr><td><b>?</b></td><td><F>Have / Has + sujeto + participio?</F></td><td><F>Have / Has + sujeto + been + -ing?</F></td></tr>
          <tr><td><b>Corta</b></td><td>Yes, I have. / No, she hasn't.</td><td>Yes, I have. / No, he hasn't.</td></tr>
        </tbody></table>
        <div className="key">
          <b>Participio</b> = 3ª columna: go → went → <b>gone</b> · see → saw → <b>seen</b> · eat → ate → <b>eaten</b> · write → wrote → <b>written</b><br />
          Regulares igual que el pasado: work → worked → <b>worked</b>.<br />
          Ojo con la contracción: <F>She<b>'s</b> gone</F> = she <b>has</b> gone (no "is").
        </div>
      </>
    },
    {
      h: '2. Todos los casos de uso',
      body: <div className="cases">
        <Case k="s" n="Past simple · momento terminado" e="I saw that film last week. She left two hours ago." sig="yesterday, last…, ago, in 2019, on Monday, when I was…, What time…? When…?" />
        <Case k="s" n="Past simple · persona/época que ya no existe" e="Shakespeare wrote many plays. I lived in Quito for 5 years (ya no vivo allá)." w="El periodo terminó → simple, aunque lleve for." />
        <Case k="p" n="Present perfect · experiencia (sin fecha)" e="Have you ever been to Peru? I've never eaten sushi." sig="ever, never, before, once, twice, three times" />
        <Case k="p" n="Present perfect · resultado ahora" e="I've lost my keys (no las tengo ahora). She's broken her leg." w="Importa el efecto en el presente, no cuándo." />
        <Case k="p" n="Present perfect · algo reciente / noticia" e="I've just finished. The president has arrived in Lima." sig="just, recently, lately" />
        <Case k="p" n="Present perfect · ya / todavía" e="I've already done it. Have you finished yet? He hasn't called yet." sig="already (+), yet (− / ?), still…not" />
        <Case k="p" n="Present perfect · periodo sin terminar" e="I've drunk three coffees today. We've had a lot of rain this month." sig="today, this week/month/year, so far, up to now" />
        <Case k="p" n="Present perfect · duración hasta hoy" e="She has lived here for ten years. I've known him since 2015." sig="for + periodo · since + punto de inicio · How long…?" />
        <Case k="c" n="Perfect continuous · acción que sigue / duración" e="I've been waiting for two hours! How long have you been studying English?" w="Enfatiza la actividad y su duración." />
        <Case k="c" n="Perfect continuous · evidencia ahora" e="You're wet. Have you been running? — Yes, I've been jogging." w="Se ve el efecto de una actividad reciente." />
        <Case k="x" n="Superlativo / first time" e="It's the best film I've ever seen. It's the first time I've flown." w="Siempre present perfect." />
      </div>
    },
    {
      h: '3. FOR vs SINCE',
      body: <>
        <table><tbody>
          <tr><th>FOR + duración (cuánto tiempo)</th><th>SINCE + punto de inicio (desde cuándo)</th></tr>
          <tr><td>for two hours · for ten years · for a long time · for ages · for a week</td><td>since 8 o'clock · since Monday · since 2015 · since I was a child · since last summer</td></tr>
          <tr><td><F>I've lived here <b>for</b> 5 years.</F></td><td><F>I've lived here <b>since</b> 2021.</F></td></tr>
        </tbody></table>
        <div className="key">
          Pregunta: <F><b>How long</b> have you lived here?</F> (✘ How long do you live here? / ✘ Since when you live?)<br />
          <F>It's two years <b>since</b> I last saw him.</F> = <F>I <b>haven't seen</b> him <b>for</b> two years.</F> = <F>The last time I saw him <b>was</b> two years <b>ago</b>.</F>
        </div>
      </>
    },
    {
      h: '4. just · already · yet · still · ever · never (posición)',
      body: <table><tbody>
        <tr><td><b>just</b> (recién)</td><td>entre have y participio</td><td><F>I've <b>just</b> eaten.</F></td></tr>
        <tr><td><b>already</b> (ya, antes de lo esperado)</td><td>entre have y participio · afirmativa</td><td><F>She's <b>already</b> left.</F></td></tr>
        <tr><td><b>yet</b> (ya / todavía)</td><td>AL FINAL · negativa y pregunta</td><td><F>Have you done it <b>yet</b>?</F> <F>I haven't done it <b>yet</b>.</F></td></tr>
        <tr><td><b>still</b> (todavía, con énfasis)</td><td>ANTES de haven't</td><td><F>He <b>still</b> hasn't called.</F></td></tr>
        <tr><td><b>ever</b> (alguna vez)</td><td>preguntas / superlativos</td><td><F>Have you <b>ever</b> been…?</F></td></tr>
        <tr><td><b>never</b> (nunca)</td><td>entre have y participio (sin not)</td><td><F>I've <b>never</b> seen it.</F> (✘ I haven't never)</td></tr>
      </tbody></table>
    },
    {
      h: '5. BEEN vs GONE',
      body: <div className="key">
        <F>She has <b>gone</b> to Paris.</F> → está allá ahora (se fue y no ha vuelto).<br />
        <F>She has <b>been</b> to Paris.</F> → fue y ya volvió (experiencia).<br />
        <F>Where have you <b>been</b>? I've been waiting!</F> → ¿dónde estabas?
      </div>
    },
    {
      h: '6. Simple vs continuo dentro del present perfect',
      body: <>
        <table><tbody>
          <tr><th>Present perfect SIMPLE</th><th>Present perfect CONTINUOUS</th></tr>
          <tr><td>resultado / cantidad / veces</td><td>actividad / duración</td></tr>
          <tr><td><F>I've written <b>three emails</b>.</F></td><td><F>I've been writing emails <b>all morning</b>.</F></td></tr>
          <tr><td><F>I've painted the room. (terminado)</F></td><td><F>I've been painting the room. (quizá no terminé; tengo pintura en las manos)</F></td></tr>
          <tr><td>verbos de estado: <F>I've known her for years.</F></td><td>✘ I've been knowing her</td></tr>
        </tbody></table>
        <div className="tip">Con cantidades o "how many / how much" → simple. Con "how long / all day / since" y verbo de acción → normalmente continuo (ambos suelen valer con live, work, study).</div>
      </>
    },
  ],
  errors: [
    ['I have seen him yesterday.', 'I saw him yesterday.', 'Fecha terminada → past simple.'],
    ['I have gone to the cinema last night.', 'I went to the cinema last night.', 'last night → past simple.'],
    ['When have you arrived?', 'When did you arrive?', 'When pregunta un momento → past simple.'],
    ['I live here since 2020.', "I've lived here since 2020.", 'since/for hasta hoy → present perfect (no present simple).'],
    ['How long do you know her?', 'How long have you known her?', 'How long hasta ahora → present perfect.'],
    ["I've lived here since five years.", "I've lived here for five years.", 'for + duración · since + punto de inicio.'],
    ["I've been to the shop for 2 hours ago.", 'I went to the shop two hours ago.', 'ago → past simple, y nunca con for.'],
    ['Did you ever eat sushi?', 'Have you ever eaten sushi?', 'Experiencia sin fecha → present perfect.'],
    ["I haven't finished it already.", "I haven't finished it yet.", 'yet en negativas y preguntas; already en afirmativas.'],
    ["I haven't never been there.", "I've never been there.", 'never ya es negativo: sin not.'],
    ["She's gone to Paris twice.", "She's been to Paris twice.", 'Experiencia (fue y volvió) → been.'],
    ['He has went home.', 'He has gone home.', 'have/has + participio (gone), no pasado.'],
    ['Have you saw the news?', 'Have you seen the news?', 'Participio de see = seen.'],
    ["I've been knowing him for years.", "I've known him for years.", 'know = estado → no continuo.'],
    ["I've been writing three emails.", "I've written three emails.", 'Cantidad / resultado → simple.'],
    ["It's the best film I ever saw.", "It's the best film I've ever seen.", 'Superlativo + ever → present perfect.'],
  ],
  quiz: [
    { t: 'mc', q: 'I ___ that film last Saturday.', o: ['have seen', 'saw', 'have saw', 'had see'], a: 1, e: 'last Saturday → past simple.' },
    { t: 'mc', q: '___ you ever ___ to London?', o: ['Did / go', 'Have / been', 'Have / went', 'Did / been'], a: 1, e: 'Experiencia con ever → Have you ever been…?' },
    { t: 'mc', q: 'She has lived in Guayaquil ___ 2018.', o: ['for', 'since', 'ago', 'during'], a: 1, e: '2018 = punto de inicio → since.' },
    { t: 'mc', q: "We've been friends ___ more than ten years.", o: ['since', 'for', 'ago', 'from'], a: 1, e: 'Duración → for.' },
    { t: 'mc', q: 'When ___ the letter?', o: ['have you sent', 'did you send', 'have you send', 'did you sent'], a: 1, e: 'When → past simple: Did + base.' },
    { t: 'mc', q: "I can't open the door. I ___ my keys.", o: ['lost', 'have lost', 'had lost', 'was losing'], a: 1, e: 'Resultado ahora (no tengo las llaves) → present perfect.' },
    { t: 'mc', q: 'Have you finished your homework ___?', o: ['already', 'just', 'yet', 'still'], a: 2, e: 'Pregunta → yet al final.' },
    { t: 'mc', q: "Don't worry, I've ___ paid the bill.", o: ['yet', 'already', 'ever', 'since'], a: 1, e: 'Afirmativa, "ya" → already.' },
    { t: 'mc', q: "He ___ called me. I'm still waiting.", o: ['still hasn\'t', "hasn't still", 'has still not yet', "didn't still"], a: 0, e: "still va ANTES de hasn't." },
    { t: 'mc', q: "Is Tom here? — No, he's ___ to the bank. He'll be back soon.", o: ['been', 'gone', 'went', 'go'], a: 1, e: 'Está allá ahora → gone.' },
    { t: 'mc', q: "I've ___ to Mexico three times. I love it.", o: ['gone', 'been', 'went', 'was'], a: 1, e: 'Experiencia (fue y volvió) → been.' },
    { t: 'mc', q: '___ have you known your best friend?', o: ['How much', 'When', 'How long', 'Since when do'], a: 2, e: 'Duración hasta hoy → How long have you…?' },
    { t: 'mc', q: 'How long ___ English?', o: ['do you study', 'have you been studying', 'are you studying', 'did you studied'], a: 1, e: 'Duración hasta ahora de una actividad → present perfect continuous.' },
    { t: 'mc', q: "You look tired. ___ all night?", o: ['Did you work', 'Have you been working', 'Do you work', 'Are you work'], a: 1, e: 'Evidencia ahora de una actividad reciente → perfect continuous.' },
    { t: 'mc', q: "I ___ five chapters of the book so far.", o: ['have been reading', 'have read', 'read', 'am reading'], a: 1, e: 'Cantidad (five chapters) → present perfect simple.' },
    { t: 'mc', q: "It's the most beautiful place I ___.", o: ['ever saw', 'have ever seen', 'never saw', 'have ever saw'], a: 1, e: 'Superlativo → present perfect + ever.' },
    { t: 'mc', q: 'Mozart ___ more than 600 pieces of music.', o: ['has written', 'wrote', 'has wrote', 'writes'], a: 1, e: 'Persona que ya murió → periodo terminado → past simple.' },
    { t: 'mc', q: 'I ___ in Cuenca for five years, but now I live in Quito.', o: ['have lived', 'lived', 'have been living', 'live'], a: 1, e: 'Ya no vive allá → periodo terminado → past simple.' },
    { t: 'mc', q: 'I ___ three cups of coffee today.', o: ['drank', 'have drunk', 'have drank', 'drink'], a: 1, e: 'today (periodo abierto) → present perfect; drink → drunk.' },
    { t: 'mc', q: 'Which sentence is correct?', o: ["I haven't never tried it.", "I've never tried it.", "I never have tried it.", "I didn't never try it."], a: 1, e: 'never sin not, entre have y participio.' },
    { t: 'mc', q: 'Which sentence is correct?', o: ['He has went to work.', 'He has gone to work.', 'He has go to work.', 'He gone to work.'], a: 1, e: 'has + participio (gone).' },
    { t: 'mc', q: 'Which sentence is correct?', o: ['I live here since 2019.', "I've lived here since 2019.", 'I lived here since 2019.', "I'm living here since 2019."], a: 1, e: 'since hasta hoy → present perfect.' },
    { t: 'mc', q: "I haven't seen her ___ we left school.", o: ['for', 'since', 'ago', 'yet'], a: 1, e: 'since + cláusula de inicio (we left school).' },
    { t: 'mc', q: 'She arrived in Ecuador two weeks ___.', o: ['since', 'for', 'ago', 'before now'], a: 2, e: 'ago + past simple.' },
    { t: 'mc', q: '"I last saw him in June." = "I ___ him since June."', o: ["didn't see", "haven't seen", "don't see", "wasn't seeing"], a: 1, e: 'Transformación típica: last … in June → haven\'t seen since June.' },
    { t: 'mc', q: "Have you ___ the new Marvel film?", o: ['saw', 'seen', 'see', 'seeing'], a: 1, e: 'Have + participio (seen).' },
    { t: 'mc', q: 'I ___ my homework, so now I can go out.', o: ['have just finished', 'just finish', 'had just finish', 'am just finished'], a: 0, e: 'Recién terminado con resultado ahora → have just finished.' },
    { t: 'mc', q: "I ___ her for years. She's my neighbour.", o: ['have been knowing', 'have known', 'know', 'knew'], a: 1, e: 'know (estado) + for hasta hoy → have known.' },
  ],
}
