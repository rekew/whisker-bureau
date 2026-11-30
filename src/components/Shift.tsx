import { useCallback, useEffect, useRef, useState, type CSSProperties, type Dispatch } from 'react'
import { activeRules } from '../game/rules'
import { dayLength, judge, type Action, type GameState } from '../game/state'
import * as sfx from '../game/sound'
import type { Decision } from '../game/types'
import { formatDate } from '../game/util'
import { CatAvatar } from './CatAvatar'
import { FormDoc, IdCardDoc, VetDoc } from './Documents'
import { Rulebook } from './Rulebook'

function clockOf(day: number, timeLeft: number) {
  const total = dayLength(day)
  const minutes = Math.round(((total - timeLeft) / total) * 8 * 60) // 9:00 → 17:00
  const h = 9 + Math.floor(minutes / 60)
  const m = minutes % 60
  return `${h}:${String(m - (m % 5)).padStart(2, '0')}`
}

export function Shift({ state, dispatch }: { state: GameState; dispatch: Dispatch<Action> }) {
  const { cat, phase, day, chaos } = state
  const [bookOpen, setBookOpen] = useState(false)
  const [petted, setPetted] = useState(0)
  const rootRef = useRef<HTMLDivElement>(null)

  const decide = useCallback(
    (decision: Decision) => {
      if (!cat || phase !== 'idle') return
      const { correct } = judge(cat, day, decision)
      sfx.stamp()
      setTimeout(() => {
        if (correct) sfx.ding()
        else sfx.buzz()
        sfx.meow(cat.card.age < 1 ? 1.5 : 1, decision === 'deny')
      }, 160)
      if (!correct && decision === 'approve' && chaos + 22 >= 60) setTimeout(sfx.crash, 400)
      dispatch({ type: 'DECIDE', decision })
    },
    [cat, phase, day, chaos, dispatch],
  )

  const pet = () => {
    if (!cat) return
    setPetted((p) => p + 1)
    if (Math.random() < 0.5) sfx.purr()
    else sfx.meow(cat.card.age < 1 ? 1.5 : 0.9 + Math.random() * 0.3)
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement) return
      const k = e.key.toLowerCase()
      if (k === 'a') decide('approve')
      else if (k === 'd') decide('deny')
      else if (k === 'q') dispatch({ type: 'INTERROGATE' })
      else if (k === 'r') setBookOpen((o) => !o)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [decide, dispatch])

  // screen shake on every mistake
  useEffect(() => {
    const el = rootRef.current
    if (!state.shake || !el) return
    el.classList.remove('shaking')
    void el.offsetWidth
    el.classList.add('shaking')
  }, [state.shake])

  const mood = phase === 'approve' ? 'happy' : phase === 'deny' ? 'grumpy' : 'neutral'
  const chaosLevel = chaos >= 80 ? 'high' : chaos >= 45 ? 'mid' : 'low'
  const urgent = state.timeLeft <= 10

  return (
    <div ref={rootRef} className={`shift chaos-${chaosLevel}`} style={{ '--chaos': chaos / 100 } as CSSProperties}>
      <header className="hud">
        <div className="hud-item">
          <span className="hud-label">Day</span>
          <strong>{day > 5 ? `${day} · OT` : day}</strong>
        </div>
        <div className="hud-item">
          <span className="hud-label">{formatDate(day)}</span>
          <strong className={urgent ? 'urgent' : ''}>🕘 {clockOf(day, state.timeLeft)}</strong>
        </div>
        <div className="hud-item">
          <span className="hud-label">Treats</span>
          <strong>🐟 {state.treats}</strong>
        </div>
        <div className="hud-item streak">
          <span className="hud-label">Streak</span>
          <strong>{state.streak >= 3 ? '🔥' : '·'} {state.streak}</strong>
        </div>
        <div className="hud-item chaos-meter" title="Household chaos — at 100% the house falls">
          <span className="hud-label">Household chaos</span>
          <div className="meter">
            <div className="meter-fill" style={{ width: `${chaos}%` }} />
            <span className="meter-cup">☕</span>
          </div>
        </div>
        <button className="btn ghost book-toggle" onClick={() => setBookOpen(true)}>
          📘 Rules
        </button>
      </header>

      <div className="shift-grid">
        <aside className={`rulebook-wrap ${bookOpen ? 'open' : ''}`} onClick={() => setBookOpen(false)}>
          <div onClick={(e) => e.stopPropagation()}>
            <Rulebook rules={activeRules(day)} day={day} onClose={() => setBookOpen(false)} />
          </div>
        </aside>

        <main className="workspace">
          <section className="booth" aria-label="Service counter">
            <div className="wall">
              <div className="window">
                <span className="bird">🐦</span>
              </div>
              <div className="frame frame-1">
                <span>EMPLOYEE<br />OF THE<br />MONTH</span>
              </div>
              <div className="frame frame-2">NO<br />DOGS</div>
              <div className="plant">🪴</div>
              {chaos >= 60 && <div className="falling-mug">☕</div>}
              {chaos >= 30 && <div className="yarn">🧶</div>}
            </div>

            {cat && (
              <div key={cat.id} className={`cat-stage phase-${phase}`}>
                <button className="cat-button" onClick={pet} aria-label="Pet the cat" style={{ transform: `scale(${cat.scale})` }}>
                  <CatAvatar
                    key={petted}
                    fur={cat.fur}
                    pattern={cat.pattern}
                    eyes={cat.eyes}
                    hat={cat.hat}
                    mood={mood}
                    className={petted ? 'petted' : ''}
                  />
                </button>
                <div className="bubble" key={state.line}>
                  {state.line}
                </div>
              </div>
            )}
            <div className="counter">
              <span className="counter-sign">WINDOW 3 · PERMITS</span>
            </div>
          </section>

          <section className="desk" aria-label="Documents">
            {cat ? (
              <div className="docs" key={cat.id}>
                <IdCardDoc cat={cat} />
                <FormDoc cat={cat} stamp={phase === 'idle' ? null : phase} />
                <VetDoc cat={cat} />
              </div>
            ) : (
              <div className="docs empty">Next!</div>
            )}

            {state.feedback && (
              <div key={state.feedback.id} className={`toast ${state.feedback.good ? 'good' : 'bad'}`} role="status">
                <strong>{state.feedback.title}</strong>
                <span>{state.feedback.text}</span>
              </div>
            )}
          </section>

          <footer className="actions">
            <button
              className="btn ask"
              disabled={!cat || phase !== 'idle' || state.interrogated}
              onClick={() => dispatch({ type: 'INTERROGATE' })}
              title="Costs 3 seconds. Cats may lie."
            >
              🔎 Interrogate <kbd>Q</kbd>
            </button>
            <button className="btn stamp-btn deny" disabled={!cat || phase !== 'idle'} onClick={() => decide('deny')}>
              DENY <kbd>D</kbd>
            </button>
            <button className="btn stamp-btn approve" disabled={!cat || phase !== 'idle'} onClick={() => decide('approve')}>
              APPROVE <kbd>A</kbd>
            </button>
          </footer>
        </main>
      </div>
    </div>
  )
}
