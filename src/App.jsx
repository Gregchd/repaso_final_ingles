import { useEffect, useState } from 'react'
import { ROADMAP, TOPICS } from './topics/index.js'
import Quiz from './Quiz.jsx'

const LS = 'repasoFinal_v1'
const load = () => { try { return JSON.parse(localStorage.getItem(LS) || '{}') } catch { return {} } }

export default function App() {
  const [progress, setProgress] = useState(load) // { t1: { best, total } }
  // Abre el primer tema que aún no está dominado
  const [cur, setCur] = useState(() => {
    const p = load(), avail = ROADMAP.filter(r => TOPICS[r.id])
    return (avail.find(r => !(p[r.id] && p[r.id].best / p[r.id].total >= 0.8)) || avail[0]).id
  })

  useEffect(() => { try { localStorage.setItem(LS, JSON.stringify(progress)) } catch { /* sin storage */ } }, [progress])

  const go = id => { setCur(id); window.scrollTo(0, 0) }
  const onFinish = (correct, total) =>
    setProgress(p => (!p[cur] || correct > p[cur].best) ? { ...p, [cur]: { best: correct, total } } : p)

  const T = TOPICS[cur]
  return (
    <div className="wrap">
      <h1>🔥 Repaso final: examen mañana</h1>
      <div className="mut">Temas agrupados · casos · errores típicos · cuestionario al terminar cada tema. Tu avance se guarda en este navegador.</div>
      <div className="links"><a href="/plan-estudio.html">📘 Plan 14 días</a><a href="/simulacro.html">⏱ Simulacro</a><a href="/plan-4-dias.html">🗓 Plan 4 días</a></div>

      <nav className="road">
        {ROADMAP.map(r => {
          const has = !!TOPICS[r.id], s = progress[r.id], done = s && s.best / s.total >= 0.8
          return (
            <button key={r.id} className={r.id === cur ? 'on' : ''} disabled={!has}
              title={has ? '' : 'Próximamente'} onClick={() => go(r.id)}>
              {done && <span className="ck">✔ </span>}{!has && '🔒 '}{r.t}
            </button>
          )
        })}
      </nav>

      <div className="card"><h2>{T.title}</h2>{T.intro}</div>
      {T.blocks.map(b => <div className="card" key={b.h}><h2>{b.h}</h2>{b.body}</div>)}

      <div className="card">
        <h2>⚠️ Fallas comunes (las que más restan puntos)</h2>
        {T.errors.map(([no, si, why]) => (
          <div className="err" key={no}>
            <div><span className="no">✘ {no}</span></div>
            <div className="si">✔ {si}</div>
            <div className="why">{why}</div>
          </div>
        ))}
      </div>

      <Quiz key={cur} items={T.quiz} onFinish={onFinish} />
    </div>
  )
}
