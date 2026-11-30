import { EYE_COLORS, FIRST, FURS, GENERIC_LINES, LAST, LOCATIONS, PERMIT_IDS, PERMIT_LINES, TITLES } from './data'
import { activeRules, randomDoctor } from './rules'
import type { Cat, Hat, Pattern } from './types'
import { chance, pick, rand, randInt, uid } from './util'

const PATTERNS: Pattern[] = ['solid', 'tabby', 'tuxedo', 'spotted']
const HATS: Hat[] = ['tophat', 'beanie', 'crown', 'party', 'fez', 'cowboy']

function makeName() {
  const parts = []
  if (chance(0.45)) parts.push(pick(TITLES))
  parts.push(pick(FIRST))
  parts.push(pick(LAST))
  return parts.join(' ')
}

/** A cat that complies with every rule in the rulebook. */
function compliantCat(today: number): Cat {
  const fur = pick(FURS)
  const name = makeName()
  const hat = chance(0.35) ? pick(HATS) : null
  let permit = pick(PERMIT_IDS)
  if (fur === 'orange' && permit === 'keyboard') permit = pick(PERMIT_IDS.filter((p) => p !== 'keyboard'))
  const length = randInt(34, 68)
  const age = permit === 'zoomies' ? rand(1, 17) : chance(0.2) ? rand(0.2, 0.95) : rand(1, 18)

  return {
    id: uid(),
    fur,
    pattern: pick(PATTERNS),
    eyes: pick(EYE_COLORS),
    hat,
    scale: rand(0.92, 1.06),
    card: {
      name,
      fur,
      age,
      length,
      idNo: `PAW-${randInt(100, 999)}-${String.fromCharCode(65 + randInt(0, 25))}${randInt(10, 99)}`,
      expires: today + randInt(2, 900),
    },
    form: {
      name,
      permit,
      location: pick(LOCATIONS),
      hours: permit === 'sunbeam' ? randInt(1, 6) : randInt(1, 12),
      hatDeclared: hat !== null || chance(0.05),
      sealed: true,
      boxSize: permit === 'box' ? randInt(14, length - 4) : undefined,
    },
    vet: permit === 'glass' ? { name, doctor: randomDoctor() } : undefined,
    line: chance(0.75) ? pick(PERMIT_LINES[permit]) : pick(GENERIC_LINES),
    planted: [],
  }
}

export function violationChance(day: number) {
  return Math.min(0.38 + day * 0.03, 0.55)
}

export function generateCat(day: number): Cat {
  const today = day
  const cat = compliantCat(today)
  if (chance(violationChance(day))) {
    const rules = activeRules(day)
    // favour the newest rules a little so players actually practise them
    const weighted = rules.flatMap((r) => (r.day === Math.min(day, 5) ? [r, r] : [r]))
    const rule = pick(weighted)
    rule.corrupt(cat, today)
    cat.planted.push(rule.id)
    if (day >= 4 && chance(0.15)) {
      const extra = pick(rules.filter((r) => r.id !== rule.id))
      extra.corrupt(cat, today)
      cat.planted.push(extra.id)
    }
    // the cat's opening line should still match its requested permit
    if (chance(0.75)) cat.line = pick(PERMIT_LINES[cat.form.permit])
  }
  return cat
}
