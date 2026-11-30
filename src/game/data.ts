import type { Fur, PermitId } from './types'

export const FUR: Record<Fur, { base: string; shade: string; line: string; label: string }> = {
  orange: { base: '#E98A3B', shade: '#B85F1E', line: '#6b3510', label: 'Orange' },
  black: { base: '#2C2A2E', shade: '#151416', line: '#77707a', label: 'Black' },
  white: { base: '#F7F3EA', shade: '#D6CEBD', line: '#6e6658', label: 'White' },
  grey: { base: '#9097A0', shade: '#646B74', line: '#33373c', label: 'Grey' },
  cream: { base: '#EBD3A4', shade: '#C9A86C', line: '#6d5530', label: 'Cream' },
  brown: { base: '#835536', shade: '#5A3820', line: '#2d1a0d', label: 'Brown' },
}
export const FURS = Object.keys(FUR) as Fur[]

export const EYE_COLORS = ['#7FB843', '#E7B526', '#4FA3D9', '#C77A2A', '#59C3A6']

export const PERMITS: Record<PermitId, { label: string; emoji: string }> = {
  glass: { label: 'Glass Knocking (Table Edge)', emoji: '🥛' },
  zoomies: { label: '3 AM Zoomies', emoji: '💨' },
  sunbeam: { label: 'Sunbeam Occupancy', emoji: '☀️' },
  keyboard: { label: 'Keyboard Sleeping', emoji: '⌨️' },
  box: { label: 'Box Sitting', emoji: '📦' },
  birds: { label: 'Window Bird Yelling', emoji: '🐦' },
  curtain: { label: 'Curtain Ascent', emoji: '🧗' },
  laundry: { label: 'Clean Laundry Shedding', emoji: '🧺' },
}
export const PERMIT_IDS = Object.keys(PERMITS) as PermitId[]

export const TITLES = ['Sir', 'Lady', 'Captain', 'Professor', 'Duchess', 'Baron', 'Agent', 'Dr.', 'Madame', 'Lil', 'Count']
export const FIRST = [
  'Whiskers', 'Mittens', 'Noodle', 'Pickles', 'Tofu', 'Mochi', 'Pumpkin', 'Socks', 'Shadow', 'Waffles',
  'Clementine', 'Bean', 'Gizmo', 'Salem', 'Pudding', 'Marmalade', 'Nugget', 'Luna', 'Oreo', 'Ziggy',
  'Toast', 'Meatball', 'Fig', 'Olive', 'Pretzel', 'Dumpling', 'Pepper', 'Sardine',
]
export const LAST = [
  'Fluffington', 'McWhiskers', 'von Purrsalot', 'Beanstalk', 'Snugglebottom', 'Clawsworth', 'Mewington',
  'Pawston', 'Fuzzbucket', 'Napsworth', 'Scratchley', 'Loafman', 'Biscuitson', 'Tailwick',
]

export const LOCATIONS = [
  'Kitchen counter', 'Living room bookshelf', "Grandma's armchair", 'Home office', 'Hallway runner',
  'Bathroom sink', 'Sunroom', 'Top of the fridge', 'Guest bed', 'Staircase landing',
]

export const DOCTORS = ['Dr. Hairball', 'Dr. Paws, DVM', 'Dr. Meowski', 'Dr. Tabitha Vet', 'Dr. Kibble']

export const PERMIT_LINES: Record<PermitId, string[]> = {
  glass: ['It was ALREADY near the edge.', 'Gravity needs testing. Daily.', "I'm a scientist, really."],
  zoomies: ["The 3 AM energy just arrives. I don't choose it.", 'Hallway sprint finals are tonight.', 'Thunder paws. It is my calling.'],
  sunbeam: ['The sunbeam and I have an understanding.', 'I go where the warm rectangle goes.', 'Solar powered. Must charge.'],
  keyboard: ['The keyboard is warm. Your emails can wait.', 'asdfjkl;;;;;;;;;; — see? I can type.', 'I am helping with the report.'],
  box: ['If I fits, I sits. That is the law.', 'A box arrived. I must investigate.', 'The box chose me.'],
  birds: ['They KNOW what they did.', 'Ek-ek-ek-ek-ek.', 'One day, birds. One day.'],
  curtain: ['The summit calls to me.', 'Because it is there.', 'I have trained my whole life for this.'],
  laundry: ['Black pants deserve white fur.', 'The warm pile is my birthright.', 'I am adding texture.'],
}

export const GENERIC_LINES = ['Mrrrp.', 'I have places to nap.', 'Is this the line for treats?', '…', 'Make it quick, human.']

export const HONEST_REPLIES = [
  'I have nothing to hide. Except a mouse under the couch.',
  "Ask me anything. I'll ignore you, but ask.",
  'Everything is in order, human. Purr.',
  'My paperwork is impeccable. I licked it myself.',
  'I am a law-abiding loaf.',
]
