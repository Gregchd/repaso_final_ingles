import { useEffect, useState } from 'react'

const norm = s => s.toLowerCase().replace(/[’`]/g, "'").replace(/[.?!,]/g, '').replace(/\s+/g, ' ').trim()
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0;[a[i], a[j]] = [a[j], a[i]] } return a }
// Baraja preguntas y también el orden de las opciones (para no memorizar la posición)
const prep = items => shuffle(items).map(q => {
  if (q.t !== 'mc') return q
  const order = shuffle(q.o.map((_, i) => i))
  return { ...q, o: order.map(i => q.o[i]), a: order.indexOf(q.a) }
})
const TAG = { mc: 'elige', fill: 'completa', fix: 'corrige' }

export default function Quiz({ items, onFinish }) {
  const [round, setRound] = useState(0)
  const [qs, setQs] = useState(() => prep(items))
  const [res, setRes] = useState({}) // idx -> { ok, pick?, text? }

  const restart = () => { setQs(prep(items)); setRes({}); setRound(r => r + 1) }

  const answered = Object.keys(res).length, correct = Object.values(res).filter(r => r.ok).length, total = qs.length
  const pct = Math.round(correct / total * 100)

  useEffect(() => { if (answered === total) onFinish(correct, total) }, [answered]) // eslint-disable-line

  return (
    <div className="card">
      <h2>🧠 Cuestionario del tema</h2>
      <div className="mut">Responde todo. Meta: <b>80%</b> para dar el tema por dominado. Cada respuesta te dice el porqué.</div>
      {qs.map((q, k) => (
        <Question key={round + '-' + k} n={k + 1} q={q} r={res[k]} onAnswer={r => setRes(p => ({ ...p, [k]: r }))} />
      ))}
      <div className="score">
        <span>Respondidas {answered}/{total} · Correctas <b>{correct}</b>
          {answered === total && <> · <b>{pct}%</b> {pct >= 80 ? '✅ Tema dominado. ¡Siguiente!' : '↩️ Repasa las fallas comunes y reintenta.'}</>}
        </span>
        <button className="btn o" onClick={restart}>🔄 Reintentar (otro orden)</button>
      </div>
    </div>
  )
}

function Question({ n, q, r, onAnswer }) {
  const [text, setText] = useState('')
  const check = () => {
    if (r || !norm(text)) return
    onAnswer({ ok: q.a.some(a => norm(a) === norm(text)) })
  }
  return (
    <div className="q">
      <div className="qt"><span className="num">{n}.</span><span className="tag">{TAG[q.t]}</span>{q.q}</div>
      {q.t === 'mc'
        ? q.o.map((o, j) => {
          let cls = 'opt'
          if (r) { if (j === q.a) cls += ' ok'; else if (j === r.pick) cls += ' bad' }
          return <button key={j} className={cls} disabled={!!r} onClick={() => onAnswer({ ok: j === q.a, pick: j })}>{o}</button>
        })
        : <>
          <input className={'fill' + (r ? (r.ok ? ' ok' : ' bad') : '')} value={text} disabled={!!r}
            placeholder={q.t === 'fix' ? 'Escribe la oración correcta' : 'Escribe la forma'}
            onChange={e => setText(e.target.value)} onKeyDown={e => e.key === 'Enter' && check()} />
          {!r && <button className="btn" onClick={check}>Comprobar</button>}
        </>}
      {r && <div className={'fb ' + (r.ok ? 'ok' : 'bad')}>
        {r.ok ? '✔ ' : '✘ '}{!r.ok && q.t !== 'mc' && <>Respuesta: <b>{q.a[0]}</b>. </>}{q.e}
      </div>}
    </div>
  )
}
