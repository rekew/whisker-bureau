export const rand = (min: number, max: number) => min + Math.random() * (max - min)
export const randInt = (min: number, max: number) => Math.floor(rand(min, max + 1))
export const pick = <T,>(arr: readonly T[]): T => arr[Math.floor(Math.random() * arr.length)]
export const chance = (p: number) => Math.random() < p

const MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC']

/** Day 1 of the game is 14 MAR 2047. Dates are stored as integer day offsets. */
export const todayOf = (day: number) => day

export function formatDate(offset: number): string {
  const d = new Date(Date.UTC(2047, 2, 13 + offset))
  return `${String(d.getUTCDate()).padStart(2, '0')} ${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`
}

export function formatAge(years: number): string {
  if (years < 1) return `${Math.max(1, Math.round(years * 12))} months`
  return `${Math.floor(years)} years`
}

/** Returns a subtly different spelling of a name (guaranteed to differ). */
export function misspell(name: string): string {
  const words = name.split(' ')
  for (let attempt = 0; attempt < 20; attempt++) {
    const wi = words.length > 1 ? randInt(words.length > 2 ? 1 : 0, words.length - 1) : 0
    const w = words[wi]
    if (w.length < 4) continue
    const i = randInt(1, w.length - 2)
    let next: string
    const mode = randInt(0, 2)
    if (mode === 0) next = w.slice(0, i) + w.slice(i + 1)
    else if (mode === 1) next = w.slice(0, i) + w[i] + w.slice(i)
    else next = w.slice(0, i) + w[i + 1] + w[i] + w.slice(i + 2)
    const out = [...words.slice(0, wi), next, ...words.slice(wi + 1)].join(' ')
    if (out !== name) return out
  }
  return name + 's'
}

export const uid = () => Math.random().toString(36).slice(2, 10)
