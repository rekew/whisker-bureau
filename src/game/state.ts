import { useEffect, useReducer } from 'react'
import { generateCat } from './generate'
import { MAX_STORY_DAY, RULES, violationsOf } from './rules'
import type { Cat, Decision, Feedback, Screen, Verdict } from './types'
import { chance, pick } from './util'
import { HONEST_REPLIES } from './data'

export const dayLength = (day: number) => (day > MAX_STORY_DAY ? Math.max(50, 90 - (day - MAX_STORY_DAY) * 8) : 90)

export interface GameState {
  screen: Screen
  day: number
  timeLeft: number
  treats: number
  chaos: number
  streak: number
  bestStreak: number
  cat: Cat | null
  phase: 'idle' | 'approve' | 'deny'
  todayLog: Verdict[]
  totalProcessed: number
  totalCorrect: number
  feedback: Feedback | null
  line: string
  interrogated: boolean
  shake: number
}

export type Action =
  | { type: 'START' }
  | { type: 'BEGIN_SHIFT' }
  | { type: 'TICK' }
  | { type: 'DECIDE'; decision: Decision }
  | { type: 'NEXT_CAT' }
  | { type: 'INTERROGATE' }
  | { type: 'FINISH_REPORT' }
  | { type: 'OVERTIME' }
  | { type: 'TITLE' }

export const initialState: GameState = {
  screen: 'title',
  day: 1,
  timeLeft: dayLength(1),
  treats: 0,
  chaos: 0,
  streak: 0,
  bestStreak: 0,
  cat: null,
  phase: 'idle',
  todayLog: [],
  totalProcessed: 0,
  totalCorrect: 0,
  feedback: null,
  line: '',
  interrogated: false,
  shake: 0,
}

let feedbackId = 0

export function judge(cat: Cat, day: number, decision: Decision) {
  const violations = violationsOf(cat, day)
  const shouldApprove = violations.length === 0
  return { violations, correct: (decision === 'approve') === shouldApprove }
}

function reducer(s: GameState, a: Action): GameState {
  switch (a.type) {
    case 'START':
      return { ...initialState, screen: 'memo' }

    case 'BEGIN_SHIFT': {
      const cat = generateCat(s.day)
      return {
        ...s,
        screen: 'shift',
        timeLeft: dayLength(s.day),
        todayLog: [],
        cat,
        phase: 'idle',
        line: cat.line,
        interrogated: false,
        feedback: null,
      }
    }

    case 'TICK': {
      if (s.screen !== 'shift') return s
      const timeLeft = Math.max(0, s.timeLeft - 1)
      if (timeLeft === 0 && s.phase === 'idle') return { ...s, timeLeft, screen: 'report', cat: null }
      return { ...s, timeLeft }
    }

    case 'DECIDE': {
      if (s.screen !== 'shift' || s.phase !== 'idle' || !s.cat) return s
      const { violations, correct } = judge(s.cat, s.day, a.decision)
      const verdict: Verdict = { cat: s.cat, decision: a.decision, correct, violations }
      let { treats, chaos, streak } = s
      let feedback: Feedback
      if (correct) {
        streak += 1
        const bonus = Math.min(streak - 1, 5) * 2
        treats += 10 + bonus
        chaos = Math.max(0, chaos - 3)
        feedback = {
          id: ++feedbackId,
          good: true,
          title: `+${10 + bonus} treats`,
          text:
            a.decision === 'deny'
              ? `Good catch! ${violations[0]}`
              : streak >= 3
                ? `${streak} in a row! The Bureau purrs.`
                : 'Paperwork in order.',
        }
      } else if (a.decision === 'approve') {
        streak = 0
        chaos = Math.min(100, chaos + 22)
        feedback = { id: ++feedbackId, good: false, title: 'CITATION', text: violations.join(' ') }
      } else {
        streak = 0
        chaos = Math.min(100, chaos + 8)
        treats = Math.max(0, treats - 5)
        feedback = {
          id: ++feedbackId,
          good: false,
          title: 'COMPLAINT FILED',
          text: `${s.cat.card.name} was fully compliant and is now writing a strongly worded hiss.`,
        }
      }
      return {
        ...s,
        treats,
        chaos,
        streak,
        bestStreak: Math.max(s.bestStreak, streak),
        phase: a.decision,
        todayLog: [...s.todayLog, verdict],
        totalProcessed: s.totalProcessed + 1,
        totalCorrect: s.totalCorrect + (correct ? 1 : 0),
        feedback,
        line: a.decision === 'approve' ? pick(['Purrrr ♥', 'Excellent. Carry on.', 'Mrrrow! ♥']) : pick(['HSSSS.', 'I will remember this.', 'You will find a hairball in your shoe.']),
        shake: correct ? s.shake : s.shake + 1,
      }
    }

    case 'NEXT_CAT': {
      if (s.screen !== 'shift') return s
      if (s.chaos >= 100) return { ...s, screen: 'gameover', cat: null }
      if (s.timeLeft <= 0) return { ...s, screen: 'report', cat: null }
      const cat = generateCat(s.day)
      return { ...s, cat, phase: 'idle', line: cat.line, interrogated: false }
    }

    case 'INTERROGATE': {
      if (!s.cat || s.phase !== 'idle' || s.interrogated) return s
      const broken = RULES.filter((r) => s.cat!.planted.includes(r.id) && !r.check(s.cat!, s.day) && r.day <= s.day)
      let line: string
      if (broken.length && chance(0.65)) line = pick(pick(broken).tells)
      else if (!broken.length && chance(0.12)) line = pick(pick(RULES.filter((r) => r.day <= s.day)).tells)
      else line = pick(HONEST_REPLIES)
      return { ...s, line, interrogated: true, timeLeft: Math.max(1, s.timeLeft - 3) }
    }

    case 'FINISH_REPORT':
      if (s.day === MAX_STORY_DAY) return { ...s, screen: 'victory' }
      return { ...s, day: s.day + 1, screen: 'memo' }

    case 'OVERTIME':
      return { ...s, day: s.day + 1, screen: 'memo' }

    case 'TITLE':
      return { ...initialState }
  }
}

export function useGame() {
  const [state, dispatch] = useReducer(reducer, initialState)

  useEffect(() => {
    if (state.screen !== 'shift') return
    const id = setInterval(() => dispatch({ type: 'TICK' }), 1000)
    return () => clearInterval(id)
  }, [state.screen])

  useEffect(() => {
    if (state.phase === 'idle') return
    const id = setTimeout(() => dispatch({ type: 'NEXT_CAT' }), 1300)
    return () => clearTimeout(id)
  }, [state.phase, state.cat?.id])

  return [state, dispatch] as const
}
