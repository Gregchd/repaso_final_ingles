// Tema 11 · Conectores, phrasal verbs, collocations, frases funcionales
import { F, Case } from './ui.jsx'

export default {
  title: 'Tema 11 · Conectores, phrasal verbs, make/do y frases funcionales',
  intro: (
    <div className="key big">
      <b>Conectores:</b> mira lo que viene DESPUÉS.<br />
      <F>although / because / so + ORACIÓN (sujeto + verbo)</F> · <F>despite / in spite of / because of + SUSTANTIVO o -ing</F><br />
      <span className="tip">Phrasal verbs y frases funcionales: son vocabulario, se memorizan. Aquí van los que más caen.</span>
    </div>
  ),
  blocks: [
    {
      h: '1. Conectores (linking words)',
      body: <>
        <table><tbody>
          <tr><th>Función</th><th>+ oración</th><th>+ sustantivo / -ing</th></tr>
          <tr><td><b>Contraste</b></td><td>although / even though / though · but · however, (al inicio + coma) · whereas / while</td><td>despite · in spite of</td></tr>
          <tr><td><b>Causa</b></td><td>because · as · since</td><td>because of · due to</td></tr>
          <tr><td><b>Resultado</b></td><td>so · therefore, · as a result,</td><td>—</td></tr>
          <tr><td><b>Propósito</b></td><td>so that (+ can/could)</td><td>to + base · in order to</td></tr>
          <tr><td><b>Añadir</b></td><td>and · also · moreover, · in addition,</td><td>as well as · besides</td></tr>
        </tbody></table>
        <div className="key">
          <F><b>Although</b> it was raining, we went out.</F> = <F><b>Despite</b> the rain, we went out.</F> = <F><b>In spite of</b> raining…</F> = <F>It was raining. <b>However</b>, we went out.</F><br />
          ✘ <i>despite of</i> · ✘ <i>although of</i> · ✘ <i>in spite the rain</i>
        </div>
      </>
    },
    {
      h: '2. Phrasal verbs que más caen',
      body: <>
        <table><tbody>
          <tr><td><b>look for</b> = buscar</td><td><b>look after</b> = cuidar</td><td><b>look up</b> = buscar (en diccionario)</td><td><b>look forward to</b> = esperar con ganas</td></tr>
          <tr><td><b>give up</b> = dejar / rendirse</td><td><b>find out</b> = averiguar</td><td><b>turn on / off</b> = encender / apagar</td><td><b>turn up / down</b> = subir / bajar volumen</td></tr>
          <tr><td><b>take off</b> = despegar / quitarse</td><td><b>put on</b> = ponerse</td><td><b>try on</b> = probarse (ropa)</td><td><b>get up</b> = levantarse</td></tr>
          <tr><td><b>put off</b> = posponer</td><td><b>call off</b> = cancelar</td><td><b>run out of</b> = quedarse sin</td><td><b>break down</b> = averiarse</td></tr>
          <tr><td><b>get on with</b> = llevarse bien</td><td><b>come across</b> = encontrarse con</td><td><b>fill in</b> = rellenar (formulario)</td><td><b>bring up</b> = criar</td></tr>
          <tr><td><b>grow up</b> = crecer</td><td><b>set off</b> = salir de viaje</td><td><b>pick up</b> = recoger</td><td><b>get over</b> = recuperarse</td></tr>
        </tbody></table>
        <div className="key">Con pronombre va EN MEDIO: <F>turn <b>it</b> off</F> (✘ turn off it) · <F>pick <b>her</b> up</F> · <F>try <b>them</b> on</F></div>
      </>
    },
    {
      h: '3. MAKE vs DO, y otras collocations',
      body: <table><tbody>
        <tr><th>MAKE (crear / producir)</th><td>a mistake · a decision · a cake · a noise · money · friends · a phone call · progress · an effort · a plan · the bed</td></tr>
        <tr><th>DO (tareas / actividades)</th><td>homework · housework · the shopping · exercise · a course · your best · business · the dishes · a favour · a job</td></tr>
        <tr><th>TAKE</th><td>a photo · a break · a shower · a bus/taxi · an exam · care of · part in · place</td></tr>
        <tr><th>HAVE</th><td>breakfast/lunch · a party · a good time · a shower · a look · fun</td></tr>
        <tr><th>Otros</th><td>pay attention · keep in touch · catch a cold · tell the truth / a lie / a joke · say sorry / hello · spend time / money · waste time</td></tr>
      </tbody></table>
    },
    {
      h: '4. Frases funcionales (diálogos)',
      body: <div className="cases">
        <Case k="s" n="Disculpa" e="I'm sorry I'm late. — Don't worry. / That's OK. / Never mind." />
        <Case k="s" n="Agradecer" e="Thanks a lot! — You're welcome. / Not at all. / No problem." />
        <Case k="c" n="Invitación" e="Would you like to come? — I'd love to! / I'd love to, but I can't. I'm busy." w="✘ Yes, I like." />
        <Case k="c" n="Sugerencia" e="Why don't we… / How about going…? / Let's… — Good idea! / Sounds great." w="How about + -ing." />
        <Case k="p" n="Pedir algo" e="Could you pass the salt? — Sure. / Here you are." />
        <Case k="p" n="Permiso" e="Do you mind if I open the window? — Not at all. (= adelante)" w="Mind = molestar → 'No' significa SÍ puedes." />
        <Case k="x" n="Buenas / malas noticias" e="I passed my exam! — Congratulations! / Well done! · I'm ill. — I'm sorry to hear that. · I can't come. — What a pity!" />
        <Case k="x" n="Teléfono / tienda / restaurante" e="Can I speak to Ana? — Hold on, please. · Can I help you? — I'm just looking, thanks. · Can I have the bill, please?" />
        <Case k="s" n="Opinión / acuerdo" e="I think… / In my opinion… — I agree. / I don't agree. / So do I. / Neither do I." w="So do I (+) · Neither do I (−)." />
        <Case k="c" n="Saludos" e="How are you? — Fine, thanks. · How do you do? — How do you do? · Nice to meet you. — Nice to meet you too." />
      </div>
    },
  ],
  errors: [
    ['Despite of the rain, we played.', 'Despite the rain, we played.', 'despite sin of (in spite of sí lleva of).'],
    ['Although the rain, we played.', 'Although it was raining, we played.', 'although + oración.'],
    ['Because of it was late, I took a taxi.', 'Because it was late, I took a taxi.', 'because of + sustantivo.'],
    ['I made my homework.', 'I did my homework.', 'homework → do.'],
    ['I did a mistake.', 'I made a mistake.', 'mistake → make.'],
    ['Turn off it.', 'Turn it off.', 'Pronombre en medio.'],
    ['I\'m looking after my keys.', "I'm looking for my keys.", 'buscar = look for; look after = cuidar.'],
    ['Would you like to come? — Yes, I like.', "Would you like to come? — I'd love to.", 'Respuesta a invitación.'],
    ['How about go to the cinema?', 'How about going to the cinema?', 'How about + -ing.'],
    ['I like pizza. — So I do.', 'I like pizza. — So do I.', 'So + auxiliar + sujeto.'],
    ["I don't like it. — So don't I.", "I don't like it. — Neither do I.", 'Negativo → Neither do I.'],
    ['Do you mind if I sit here? — Yes, sit down.', 'Do you mind if I sit here? — No, not at all.', 'mind = te molesta → "no" da permiso.'],
  ],
  quiz: [
    { t: 'mc', q: '___ it was very cold, we went swimming.', o: ['Despite', 'Although', 'Because', 'In spite of'], a: 1, e: 'Oración completa → although.' },
    { t: 'mc', q: '___ the bad weather, the plane took off on time.', o: ['Although', 'Despite', 'Even though', 'However'], a: 1, e: 'Sustantivo → despite.' },
    { t: 'mc', q: 'The match was cancelled ___ the rain.', o: ['because', 'because of', 'so', 'although'], a: 1, e: 'Sustantivo → because of.' },
    { t: 'mc', q: 'I was tired, ___ I went to bed early.', o: ['because', 'so', 'although', 'despite'], a: 1, e: 'Resultado → so.' },
    { t: 'mc', q: 'The hotel was expensive. ___, it was very comfortable.', o: ['Despite', 'However', 'Because', 'So'], a: 1, e: 'Contraste entre oraciones → However,' },
    { t: 'mc', q: 'He saved money ___ he could buy a car.', o: ['so that', 'because', 'despite', 'although'], a: 0, e: 'Propósito + oración → so that.' },
    { t: 'mc', q: 'Can you ___ my cat while I\'m on holiday?', o: ['look for', 'look after', 'look up', 'look at'], a: 1, e: 'Cuidar → look after.' },
    { t: 'mc', q: "I'm ___ my glasses. Have you seen them?", o: ['looking for', 'looking after', 'looking forward', 'looking up'], a: 0, e: 'Buscar → look for.' },
    { t: 'mc', q: 'The meeting was ___ because the boss was ill.', o: ['called off', 'turned off', 'taken off', 'given up'], a: 0, e: 'Cancelar → call off.' },
    { t: 'mc', q: 'We ___ petrol in the middle of the road.', o: ['ran out of', 'ran off', 'gave up', 'broke down'], a: 0, e: 'Quedarse sin → run out of.' },
    { t: 'mc', q: "It's too loud. Can you turn ___?", o: ['down it', 'it down', 'it off down', 'down'], a: 1, e: 'Pronombre en medio: turn it down.' },
    { t: 'mc', q: 'Can I ___ these shoes ___?', o: ['try / on', 'put / off', 'take / up', 'try / up'], a: 0, e: 'Probarse ropa → try on.' },
    { t: 'mc', q: 'She ___ smoking last year.', o: ['gave up', 'gave off', 'put off', 'took up'], a: 0, e: 'Dejar un hábito → give up.' },
    { t: 'mc', q: 'I always ___ my homework after dinner.', o: ['make', 'do', 'take', 'have'], a: 1, e: 'do homework.' },
    { t: 'mc', q: "Don't worry, everybody ___ mistakes.", o: ['does', 'makes', 'takes', 'has'], a: 1, e: 'make a mistake.' },
    { t: 'mc', q: "Let's ___ a break. We've been working for hours.", o: ['make', 'do', 'take', 'get'], a: 2, e: 'take a break.' },
    { t: 'mc', q: '"Would you like to come to my party?" — "___"', o: ['Yes, I like.', "I'd love to!", 'Yes, I would like.', "Yes, I'd like it."], a: 1, e: "Aceptar invitación → I'd love to." },
    { t: 'mc', q: '"I passed my driving test!" — "___"', o: ["I'm sorry to hear that.", 'Congratulations!', 'Never mind.', "You're welcome."], a: 1, e: 'Buena noticia → Congratulations!' },
    { t: 'mc', q: '"I\'ve got a terrible headache." — "___"', o: ['Congratulations!', "I'm sorry to hear that.", 'Not at all.', 'Good idea!'], a: 1, e: "Mala noticia → I'm sorry to hear that." },
    { t: 'mc', q: '"Thank you so much for your help." — "___"', o: ["You're welcome.", 'Me too.', 'Of course not.', 'Here you are.'], a: 0, e: "Respuesta a thanks → You're welcome." },
    { t: 'mc', q: '"Do you mind if I open the window?" — "___"', o: ['Yes, of course.', 'Not at all. Go ahead.', 'Yes, I mind it.', "No, you can't."], a: 1, e: 'Not at all = no me molesta, adelante.' },
    { t: 'mc', q: '"How about going to the beach?" — "___"', o: ['Good idea!', "You're welcome.", 'Not at all.', 'Same to you.'], a: 0, e: 'Aceptar sugerencia → Good idea!' },
    { t: 'mc', q: '"I don\'t like horror films." — "___"', o: ['So do I.', 'Neither do I.', "So don't I.", 'Me neither not.'], a: 1, e: 'Acuerdo con negativa → Neither do I.' },
    { t: 'mc', q: '"I\'m sorry I\'m late." — "___"', o: ["Don't worry.", "You're welcome.", 'Congratulations.', 'Hold on.'], a: 0, e: 'Aceptar disculpa → Don\'t worry / That\'s OK.' },
  ],
}
