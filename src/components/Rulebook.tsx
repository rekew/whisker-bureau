import type { Rule } from '../game/rules'
import { formatDate } from '../game/util'

export function Rulebook({ rules, day, onClose }: { rules: Rule[]; day: number; onClose?: () => void }) {
  return (
    <div className="rulebook">
      <header className="rulebook-head">
        <div>
          <span className="eyebrow">Official Rulebook</span>
          <h2>Regulations</h2>
        </div>
        {onClose && (
          <button className="btn ghost close" onClick={onClose} aria-label="Close rulebook">
            ✕
          </button>
        )}
      </header>
      <div className="today mono">TODAY: {formatDate(day)}</div>
      <ol className="rules">
        {rules.map((r) => (
          <li key={r.id} className={r.day === day ? 'is-new' : ''}>
            <span className="rule-icon">{r.icon}</span>
            <div>
              <strong>
                {r.title} {r.day === day && <em className="new-tag">NEW</em>}
              </strong>
              <p>{r.text}</p>
            </div>
          </li>
        ))}
      </ol>
      <p className="rulebook-foot">
        If <b>any</b> rule is broken → <span className="deny-text">DENY</span>. Otherwise →{' '}
        <span className="approve-text">APPROVE</span>.
      </p>
    </div>
  )
}
