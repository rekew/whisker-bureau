import { DOCTORS, FURS } from './data'
import type { Cat, Hat } from './types'
import { misspell, pick, rand, randInt } from './util'

export interface Rule {
  id: string
  day: number
  icon: string
  title: string
  text: string
  /** true when the cat complies */
  check: (cat: Cat, today: number) => boolean
  /** mutate a compliant cat so it breaks this rule */
  corrupt: (cat: Cat, today: number) => void
  reason: (cat: Cat) => string
  tells: string[]
}

const HATS: Hat[] = ['tophat', 'beanie', 'crown', 'party', 'fez', 'cowboy']

export const RULES: Rule[] = [
  {
    id: 'expired',
    day: 1,
    icon: '📅',
    title: 'Valid Paw ID',
    text: "The Paw ID must not be expired. Compare its expiry date with today's date.",
    check: (c, today) => c.card.expires >= today,
    corrupt: (c, today) => {
      c.card.expires = today - randInt(1, 420)
    },
    reason: () => 'The Paw ID was expired.',
    tells: ['My ID? It is… vintage. Like me.', 'Expiry dates are a human construct.', 'I renewed it in my dreams.'],
  },
  {
    id: 'name',
    day: 1,
    icon: '✍️',
    title: 'Names Must Match',
    text: 'The applicant name on Form 27-B/MEOW must match the Paw ID exactly. Letter by letter.',
    check: (c) => c.form.name === c.card.name,
    corrupt: (c) => {
      c.form.name = misspell(c.card.name)
    },
    reason: (c) => `Form said “${c.form.name}”, ID said “${c.card.name}”.`,
    tells: ['Names are fluid. Like me in a vase.', 'I signed it with my paw. Spelling is hard.', 'That is my… stage name.'],
  },
  {
    id: 'fur',
    day: 2,
    icon: '🎨',
    title: 'Fur Color Check',
    text: 'The fur color on the Paw ID must match the cat standing in front of you.',
    check: (c) => c.card.fur === c.fur,
    corrupt: (c) => {
      c.card.fur = pick(FURS.filter((f) => f !== c.fur))
    },
    reason: (c) => `ID says ${c.card.fur} fur, but the applicant is ${c.fur}.`,
    tells: ['I was a different color that day. Lighting.', 'That photo is my good side.', 'I have been… repainted.'],
  },
  {
    id: 'kitten',
    day: 2,
    icon: '🍼',
    title: 'No Kitten Zoomies',
    text: 'Kittens (under 1 year) may NOT be granted 3 AM Zoomies permits. Check the age on the ID.',
    check: (c) => !(c.form.permit === 'zoomies' && c.card.age < 1),
    corrupt: (c) => {
      c.form.permit = 'zoomies'
      c.card.age = rand(0.15, 0.9)
    },
    reason: () => 'A kitten requested 3 AM Zoomies.',
    tells: ['I am a VERY mature eight months.', 'I can zoom responsibly. Mostly.', 'My mom said it was fine.'],
  },
  {
    id: 'vet',
    day: 3,
    icon: '🩺',
    title: 'Clumsiness Waiver',
    text: 'Glass Knocking permits require an attached Vet Clumsiness Waiver.',
    check: (c) => c.form.permit !== 'glass' || !!c.vet,
    corrupt: (c) => {
      c.form.permit = 'glass'
      c.vet = undefined
    },
    reason: () => 'Glass Knocking without a Vet Clumsiness Waiver.',
    tells: ['Vet? I have never needed a vet. I am perfectly coordinated.', 'The waiver is… in the mail.', 'I ate the waiver.'],
  },
  {
    id: 'sunbeam',
    day: 3,
    icon: '☀️',
    title: 'Sunbeam Limit',
    text: 'Sunbeam Occupancy permits are capped at 6 hours. Sunbeams must be shared.',
    check: (c) => c.form.permit !== 'sunbeam' || c.form.hours <= 6,
    corrupt: (c) => {
      c.form.permit = 'sunbeam'
      c.form.hours = randInt(7, 16)
    },
    reason: (c) => `Requested ${c.form.hours} h of sunbeam (max 6).`,
    tells: ['Just a quick nap. Ten, twelve hours tops.', 'The sun does not wear a watch, why should I?', 'I will move with the beam. Technically new beam.'],
  },
  {
    id: 'orange',
    day: 4,
    icon: '🟧',
    title: 'Incident #4471',
    text: 'Orange cats may NOT be granted Keyboard Sleeping permits. We do not talk about Incident #4471.',
    check: (c) => !(c.fur === 'orange' && c.form.permit === 'keyboard'),
    corrupt: (c) => {
      c.fur = 'orange'
      c.card.fur = 'orange'
      c.form.permit = 'keyboard'
    },
    reason: () => 'An orange cat asked for Keyboard Sleeping. Remember #4471.',
    tells: ['Incident #4471 was a misunderstanding.', 'I promise not to delete the database this time.', 'Orange is a state of mind.'],
  },
  {
    id: 'hat',
    day: 4,
    icon: '🎩',
    title: 'Hat Declaration',
    text: 'Any cat wearing a hat must tick “Hat declared” on the application.',
    check: (c) => !c.hat || c.form.hatDeclared,
    corrupt: (c) => {
      if (!c.hat) c.hat = pick(HATS)
      c.form.hatDeclared = false
    },
    reason: () => 'Undeclared hat on the premises.',
    tells: ['What hat?', 'This is not a hat. It is a lifestyle.', 'The hat is wearing me.'],
  },
  {
    id: 'box',
    day: 5,
    icon: '📦',
    title: 'The Box Paradox',
    text: 'Box Sitting permits are only for boxes SMALLER than the cat’s length. Otherwise it is just sitting.',
    check: (c) => c.form.permit !== 'box' || (c.form.boxSize ?? 0) < c.card.length,
    corrupt: (c) => {
      c.form.permit = 'box'
      c.form.boxSize = c.card.length + randInt(0, 25)
    },
    reason: (c) => `Box was ${c.form.boxSize} cm, cat is ${c.card.length} cm. That is just sitting.`,
    tells: ['It is a cozy box. Roomy, even.', 'I want a box I can stretch in. Is that a crime?', 'Big box, big dreams.'],
  },
  {
    id: 'seal',
    day: 5,
    icon: '🔴',
    title: 'Ministry Seal',
    text: 'Every application must bear the red seal of the Ministry of Naps.',
    check: (c) => c.form.sealed,
    corrupt: (c) => {
      c.form.sealed = false
    },
    reason: () => 'Application had no Ministry of Naps seal.',
    tells: ['The seal? The Ministry was napping.', 'I licked it off. It tasted like authority.', 'Seals are for the ocean.'],
  },
]

/** Placeholder doctor helper to keep generator tidy */
export const randomDoctor = () => pick(DOCTORS)

export const MAX_STORY_DAY = 5

export const activeRules = (day: number) => RULES.filter((r) => r.day <= Math.min(day, MAX_STORY_DAY))
export const newRules = (day: number) => (day > MAX_STORY_DAY ? [] : RULES.filter((r) => r.day === day))

export function violationsOf(cat: Cat, day: number): string[] {
  return activeRules(day)
    .filter((r) => !r.check(cat, day))
    .map((r) => r.reason(cat))
}
