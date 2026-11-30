export type Fur = 'orange' | 'black' | 'white' | 'grey' | 'cream' | 'brown'
export type Pattern = 'solid' | 'tabby' | 'tuxedo' | 'spotted'
export type Hat = 'tophat' | 'beanie' | 'crown' | 'party' | 'fez' | 'cowboy'
export type PermitId =
  | 'glass'
  | 'zoomies'
  | 'sunbeam'
  | 'keyboard'
  | 'box'
  | 'birds'
  | 'curtain'
  | 'laundry'

export type Decision = 'approve' | 'deny'
export type Mood = 'neutral' | 'happy' | 'grumpy'

export interface IdCard {
  name: string
  fur: Fur
  age: number
  length: number
  idNo: string
  /** expiry date as a day offset (see dates.ts) */
  expires: number
}

export interface PermitForm {
  name: string
  permit: PermitId
  location: string
  hours: number
  hatDeclared: boolean
  sealed: boolean
  boxSize?: number
}

export interface VetWaiver {
  name: string
  doctor: string
}

export interface Cat {
  id: string
  fur: Fur
  pattern: Pattern
  eyes: string
  hat: Hat | null
  scale: number
  card: IdCard
  form: PermitForm
  vet?: VetWaiver
  line: string
  /** rule ids this cat was deliberately generated to break */
  planted: string[]
}

export interface Verdict {
  cat: Cat
  decision: Decision
  correct: boolean
  violations: string[]
}

export interface Feedback {
  id: number
  good: boolean
  title: string
  text: string
}

export type Screen = 'title' | 'memo' | 'shift' | 'report' | 'victory' | 'gameover'
