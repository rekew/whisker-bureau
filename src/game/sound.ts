/** Tiny WebAudio synth — every sound in the game is generated, no audio files. */
let ctx: AudioContext | null = null
let muted = false

try {
  muted = localStorage.getItem('wb-muted') === '1'
} catch {
  /* storage unavailable */
}

export const isMuted = () => muted
export function setMuted(m: boolean) {
  muted = m
  try {
    localStorage.setItem('wb-muted', m ? '1' : '0')
  } catch {
    /* ignore */
  }
}

function ac(): AudioContext | null {
  if (muted) return null
  try {
    if (!ctx) ctx = new AudioContext()
    if (ctx.state === 'suspended') void ctx.resume()
    return ctx
  } catch {
    return null
  }
}

/** pitch: 1 = normal cat, >1 kitten, <1 grumpy old tom */
export function meow(pitch = 1, grumpy = false) {
  const a = ac()
  if (!a) return
  const t = a.currentTime
  const dur = grumpy ? 0.7 : 0.5
  const osc = a.createOscillator()
  const vib = a.createOscillator()
  const vibGain = a.createGain()
  const filter = a.createBiquadFilter()
  const gain = a.createGain()

  osc.type = 'sawtooth'
  const base = 420 * pitch * (grumpy ? 0.7 : 1)
  osc.frequency.setValueAtTime(base, t)
  osc.frequency.linearRampToValueAtTime(base * (grumpy ? 1.15 : 1.7), t + dur * 0.35)
  osc.frequency.exponentialRampToValueAtTime(base * (grumpy ? 0.6 : 0.85), t + dur)

  vib.frequency.value = 7
  vibGain.gain.value = 12
  vib.connect(vibGain).connect(osc.frequency)

  filter.type = 'bandpass'
  filter.Q.value = 3
  filter.frequency.setValueAtTime(900, t)
  filter.frequency.linearRampToValueAtTime(2200, t + dur * 0.35)
  filter.frequency.linearRampToValueAtTime(800, t + dur)

  gain.gain.setValueAtTime(0.0001, t)
  gain.gain.exponentialRampToValueAtTime(0.35, t + 0.05)
  gain.gain.exponentialRampToValueAtTime(0.0001, t + dur)

  osc.connect(filter).connect(gain).connect(a.destination)
  osc.start(t)
  vib.start(t)
  osc.stop(t + dur + 0.05)
  vib.stop(t + dur + 0.05)
}

export function stamp() {
  const a = ac()
  if (!a) return
  const t = a.currentTime
  const len = 0.18
  const buf = a.createBuffer(1, a.sampleRate * len, a.sampleRate)
  const data = buf.getChannelData(0)
  for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / data.length, 4)
  const noise = a.createBufferSource()
  noise.buffer = buf
  const lp = a.createBiquadFilter()
  lp.type = 'lowpass'
  lp.frequency.value = 1400
  const g = a.createGain()
  g.gain.value = 0.9
  noise.connect(lp).connect(g).connect(a.destination)
  noise.start(t)

  const thump = a.createOscillator()
  const tg = a.createGain()
  thump.frequency.setValueAtTime(140, t)
  thump.frequency.exponentialRampToValueAtTime(45, t + 0.15)
  tg.gain.setValueAtTime(0.7, t)
  tg.gain.exponentialRampToValueAtTime(0.001, t + 0.18)
  thump.connect(tg).connect(a.destination)
  thump.start(t)
  thump.stop(t + 0.2)
}

function tone(freq: number, start: number, dur: number, type: OscillatorType = 'sine', vol = 0.2) {
  const a = ac()
  if (!a) return
  const t = a.currentTime + start
  const o = a.createOscillator()
  const g = a.createGain()
  o.type = type
  o.frequency.value = freq
  g.gain.setValueAtTime(0.0001, t)
  g.gain.exponentialRampToValueAtTime(vol, t + 0.02)
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur)
  o.connect(g).connect(a.destination)
  o.start(t)
  o.stop(t + dur + 0.02)
}

export function ding() {
  tone(880, 0, 0.15, 'triangle')
  tone(1320, 0.08, 0.25, 'triangle')
}

export function buzz() {
  tone(110, 0, 0.35, 'square', 0.12)
  tone(104, 0.02, 0.35, 'square', 0.12)
}

export function fanfare() {
  ;[523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.12, 0.3, 'triangle', 0.18))
}

export function crash() {
  const a = ac()
  if (!a) return
  ;[1800, 2400, 3100, 2000].forEach((f, i) => tone(f + Math.random() * 300, i * 0.04, 0.4, 'triangle', 0.08))
  tone(70, 0, 0.5, 'sawtooth', 0.15)
}

export function purr() {
  const a = ac()
  if (!a) return
  const t = a.currentTime
  const o = a.createOscillator()
  const lfo = a.createOscillator()
  const lfoGain = a.createGain()
  const g = a.createGain()
  o.type = 'sawtooth'
  o.frequency.value = 55
  lfo.frequency.value = 24
  lfoGain.gain.value = 0.12
  g.gain.value = 0.0
  lfo.connect(lfoGain).connect(g.gain)
  const lp = a.createBiquadFilter()
  lp.type = 'lowpass'
  lp.frequency.value = 300
  o.connect(lp).connect(g).connect(a.destination)
  o.start(t)
  lfo.start(t)
  o.stop(t + 1.1)
  lfo.stop(t + 1.1)
}
