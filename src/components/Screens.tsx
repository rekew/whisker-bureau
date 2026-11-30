import { useEffect, useState, type Dispatch } from 'react'
import { MAX_STORY_DAY, newRules } from '../game/rules'
import type { Action, GameState } from '../game/state'
import * as sfx from '../game/sound'
import { formatDate } from '../game/util'
import { CatAvatar } from './CatAvatar'

type P = { state: GameState; dispatch: Dispatch<Action> }

const BEST_KEY = 'wb-best'
function readBest(): number {
  try {
    return Number(localStorage.getItem(BEST_KEY)) || 0
  } catch {
    return 0
  }
}
function saveBest(v: number) {
  try {
    if (v > readBest()) localStorage.setItem(BEST_KEY, String(v))
  } catch {
    /* ignore */
  }
}

function Biscuit({ mood = 'neutral' as const }: { mood?: 'neutral' | 'happy' | 'grumpy' }) {
  return (
    <div className="biscuit">
      <CatAvatar fur="grey" pattern="tabby" eyes="#E7B526" hat="tophat" monocle mood={mood} />
      <span className="biscuit-name">Supervisor Biscuit</span>
    </div>
  )
}

export function TitleScreen({ dispatch }: P) {
  const best = readBest()
  return (
    <div className="screen title-screen">
      <div className="title-cats" aria-hidden="true">
        <CatAvatar fur="orange" pattern="tabby" eyes="#7FB843" hat="party" />
        <CatAvatar fur="black" pattern="tuxedo" eyes="#E7B526" hat="crown" />
        <CatAvatar fur="cream" pattern="spotted" eyes="#4FA3D9" hat="fez" />
      </div>
      <h1>
        Whisker <span>Bureau</span>
      </h1>
      <p className="tagline">Department of Feline Permits · Window 3</p>
      <p className="lede">
        Cats want permits to knock glasses off tables, zoom at 3&nbsp;AM and nap on your keyboard. You are the clerk.
        Check their papers against an ever-growing rulebook, stamp <b className="approve-text">APPROVE</b> or{' '}
        <b className="deny-text">DENY</b>, and keep household chaos below 100%.
      </p>
      <button
        className="btn primary big"
        onClick={() => {
          sfx.meow(1.1)
          dispatch({ type: 'START' })
        }}
      >
        Clock in 🐾
      </button>
      <SoundToggle />
      {best > 0 && <p className="best">Personal best: 🐟 {best} treats</p>}
      <p className="hint">Keyboard: A approve · D deny · Q interrogate · R rulebook. Click a cat to pet it.</p>
    </div>
  )
}

export function SoundToggle() {
  const [muted, setMuted] = useState(sfx.isMuted())
  return (
    <button
      className="btn ghost sound"
      onClick={() => {
        sfx.setMuted(!muted)
        setMuted(!muted)
        if (muted) sfx.meow()
      }}
    >
      {muted ? '🔇 Sound off' : '🔊 Sound on'}
    </button>
  )
}

const MEMO_INTRO: Record<number, string> = {
  1: 'Welcome to the Bureau, new hire. Cats will present a Paw ID and Form 27-B/MEOW. Check them. Stamp them. Do not pet them on company time (we know you will).',
  2: 'Yesterday a dog in a cat costume got a Sunbeam permit. Unacceptable. Look at the actual cat in front of you from now on.',
  3: 'The kitchen is covered in glass. Accounting is asleep in a sunbeam since Tuesday. New measures are in effect.',
  4: 'Two words: Incident 4471. Also, we are seeing a worrying surge in undeclared headwear.',
  5: 'Final day of your probation. The Ministry of Naps is auditing us. Every seal matters. Every box matters.',
}

export function MemoScreen({ state, dispatch }: P) {
  const rules = newRules(state.day)
  const overtime = state.day > MAX_STORY_DAY
  return (
    <div className="screen memo-screen">
      <article className="memo paper">
        <header>
          <span className="eyebrow">Interdepartmental memo · {formatDate(state.day)}</span>
          <h2>{overtime ? `Overtime — Day ${state.day}` : `Day ${state.day} directives`}</h2>
        </header>
        <div className="memo-body">
          <Biscuit />
          <div>
            <p>
              {overtime
                ? 'All regulations remain in force. The days are getting shorter. The cats are getting bolder. Good luck.'
                : MEMO_INTRO[state.day]}
            </p>
            {rules.length > 0 && (
              <ul className="memo-rules">
                {rules.map((r) => (
                  <li key={r.id}>
                    <span>{r.icon}</span>
                    <div>
                      <strong>{r.title}</strong>
                      <p>{r.text}</p>
                    </div>
                  </li>
                ))}
              </ul>
            )}
            {state.day === 1 && <p className="small">Cats are known liars. Interrogating costs 3 seconds. Trust paperwork.</p>}
          </div>
        </div>
        <button className="btn primary big" onClick={() => dispatch({ type: 'BEGIN_SHIFT' })}>
          Open window 3 →
        </button>
      </article>
    </div>
  )
}

function grade(acc: number, n: number) {
  if (n === 0) return { label: 'ASLEEP', cls: 'bad' }
  if (acc >= 0.95) return { label: 'PURRFECT', cls: 'good' }
  if (acc >= 0.8) return { label: 'ACCEPTABLE', cls: 'good' }
  if (acc >= 0.6) return { label: 'SUSPICIOUS', cls: 'meh' }
  return { label: 'DISGRACEFUL', cls: 'bad' }
}

export function ReportScreen({ state, dispatch }: P) {
  const log = state.todayLog
  const correct = log.filter((v) => v.correct).length
  const acc = log.length ? correct / log.length : 0
  const g = grade(acc, log.length)
  useEffect(() => {
    saveBest(state.treats)
    if (g.cls === 'good') sfx.fanfare()
  }, []) // eslint-disable-line react-hooks/exhaustive-deps -- run once on mount

  return (
    <div className="screen report-screen">
      <article className="paper report">
        <span className="eyebrow">End of shift · {formatDate(state.day)}</span>
        <h2>Day {state.day} report</h2>
        <div className={`grade-stamp ${g.cls}`}>{g.label}</div>
        <dl className="stats">
          <div>
            <dt>Cats processed</dt>
            <dd>{log.length}</dd>
          </div>
          <div>
            <dt>Accuracy</dt>
            <dd>{Math.round(acc * 100)}%</dd>
          </div>
          <div>
            <dt>Treats</dt>
            <dd>🐟 {state.treats}</dd>
          </div>
          <div>
            <dt>Chaos</dt>
            <dd>{state.chaos}%</dd>
          </div>
        </dl>
        {log.length > 0 && (
          <>
            <h3>Today’s applicants</h3>
            <ul className="polaroids">
              {log.map((v) => (
                <li key={v.cat.id} className={`polaroid ${v.correct ? 'ok' : 'miss'}`} title={v.violations.join(' ') || 'Compliant'}>
                  <CatAvatar fur={v.cat.fur} pattern={v.cat.pattern} eyes={v.cat.eyes} hat={v.cat.hat} mood={v.decision === 'approve' ? 'happy' : 'grumpy'} animated={false} />
                  <span className="pol-name">{v.cat.card.name.split(' ').slice(-2).join(' ')}</span>
                  <span className={`pol-stamp ${v.decision}`}>{v.decision === 'approve' ? '✔' : '✖'}</span>
                  {!v.correct && <span className="pol-miss">oops</span>}
                </li>
              ))}
            </ul>
          </>
        )}
        <button className="btn primary big" onClick={() => dispatch({ type: 'FINISH_REPORT' })}>
          {state.day === MAX_STORY_DAY ? 'A letter has arrived… ✉️' : 'Go home & sleep 💤'}
        </button>
      </article>
    </div>
  )
}

function ShareButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false)
  return (
    <button
      className="btn ghost"
      onClick={async () => {
        try {
          if (navigator.share) await navigator.share({ text, url: location.href })
          else {
            await navigator.clipboard.writeText(`${text} ${location.href}`)
            setCopied(true)
          }
        } catch {
          /* user cancelled */
        }
      }}
    >
      {copied ? '✔ Copied!' : '📤 Share result'}
    </button>
  )
}

export function VictoryScreen({ state, dispatch }: P) {
  const acc = state.totalProcessed ? Math.round((state.totalCorrect / state.totalProcessed) * 100) : 0
  useEffect(() => {
    saveBest(state.treats)
    sfx.fanfare()
  }, []) // eslint-disable-line react-hooks/exhaustive-deps -- run once on mount
  return (
    <div className="screen victory-screen">
      <div className="confetti" aria-hidden="true">
        {Array.from({ length: 40 }, (_, i) => (
          <i key={i} style={{ left: `${(i * 37) % 100}%`, animationDelay: `${(i % 10) * 0.25}s`, background: ['#ff6fa8', '#ffd23f', '#59c3a6', '#3d7dd8'][i % 4] }} />
        ))}
      </div>
      <article className="paper memo">
        <span className="eyebrow">Official letter · Ministry of Naps</span>
        <h2>You passed probation!</h2>
        <div className="memo-body">
          <Biscuit mood="happy" />
          <p>
            Against all odds, the household still stands. You processed <b>{state.totalProcessed}</b> cats with{' '}
            <b>{acc}%</b> accuracy and earned <b>🐟 {state.treats}</b> treats. Best streak: <b>{state.bestStreak}</b>. You are
            hereby promoted to <b>Senior Clerk of Mischief</b>.
          </p>
        </div>
        <div className="row">
          <button className="btn primary" onClick={() => dispatch({ type: 'OVERTIME' })}>
            Work overtime (endless) ⏰
          </button>
          <ShareButton text={`🐾 I passed probation at the Whisker Bureau with ${acc}% accuracy and ${state.treats} treats!`} />
          <button className="btn ghost" onClick={() => dispatch({ type: 'TITLE' })}>
            Retire
          </button>
        </div>
      </article>
    </div>
  )
}

export function GameOverScreen({ state, dispatch }: P) {
  useEffect(() => {
    saveBest(state.treats)
    sfx.crash()
  }, []) // eslint-disable-line react-hooks/exhaustive-deps -- run once on mount
  return (
    <div className="screen gameover-screen">
      <div className="rubble" aria-hidden="true">
        🥛🪴🧶📚🖼️☕
      </div>
      <article className="paper memo">
        <span className="eyebrow">Incident report · {formatDate(state.day)}</span>
        <h2>The household has fallen.</h2>
        <div className="memo-body">
          <Biscuit mood="grumpy" />
          <p>
            Every glass is on the floor. The curtains are gone. Someone approved an orange cat for the keyboard and the
            internet is down. You lasted until <b>day {state.day}</b> and earned <b>🐟 {state.treats}</b> treats.
          </p>
        </div>
        <div className="row">
          <button className="btn primary" onClick={() => dispatch({ type: 'START' })}>
            Reapply for the job
          </button>
          <ShareButton text={`🐾 I let the household fall on day ${state.day} at the Whisker Bureau (🐟 ${state.treats} treats).`} />
          <button className="btn ghost" onClick={() => dispatch({ type: 'TITLE' })}>
            Title screen
          </button>
        </div>
      </article>
    </div>
  )
}
