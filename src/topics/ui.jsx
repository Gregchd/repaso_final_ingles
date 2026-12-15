export const F = ({ children }) => <span className="f">{children}</span>
export const Case = ({ k, n, e, w, sig }) => (
  <div className={'case ' + k}>
    <div className="n">{n}</div>
    <div className="e">{e}</div>
    {w && <div className="w">{w}</div>}
    {sig && <div className="sig"><b>Señales:</b> {sig}</div>}
  </div>
)

