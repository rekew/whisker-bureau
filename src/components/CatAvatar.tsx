import { FUR } from '../game/data'
import type { Fur, Hat, Mood, Pattern } from '../game/types'

interface Props {
  fur: Fur
  pattern: Pattern
  eyes: string
  hat?: Hat | null
  mood?: Mood
  animated?: boolean
  monocle?: boolean
  className?: string
}

const PINK = '#F2A7B4'
const BIB = '#FBF8F1'

function HatShape({ hat }: { hat: Hat }) {
  switch (hat) {
    case 'tophat':
      return (
        <g>
          <rect x="72" y="-6" width="56" height="50" rx="4" fill="#1f1d22" />
          <rect x="72" y="30" width="56" height="8" fill="#b3261e" />
          <rect x="54" y="40" width="92" height="10" rx="5" fill="#1f1d22" />
        </g>
      )
    case 'beanie':
      return (
        <g>
          <path d="M56 62 Q100 -6 144 62 Z" fill="#3d7dd8" />
          <rect x="52" y="54" width="96" height="15" rx="7" fill="#2b5fae" />
          <circle cx="100" cy="14" r="11" fill="#f3f0ff" />
        </g>
      )
    case 'crown':
      return (
        <g>
          <path d="M66 52 L66 14 L84 32 L100 6 L116 32 L134 14 L134 52 Z" fill="#F2C230" stroke="#b78a0e" strokeWidth="3" strokeLinejoin="round" />
          <circle cx="100" cy="38" r="5" fill="#d6336c" />
          <circle cx="80" cy="42" r="3.5" fill="#3d7dd8" />
          <circle cx="120" cy="42" r="3.5" fill="#3d7dd8" />
        </g>
      )
    case 'party':
      return (
        <g transform="rotate(14 100 50)">
          <path d="M76 54 L100 -14 L124 54 Z" fill="#ff6fa8" />
          <path d="M84 32 L116 32 M90 14 L110 14" stroke="#fff3" strokeWidth="6" />
          <path d="M81 44 L119 44" stroke="#ffd23f" strokeWidth="5" />
          <circle cx="100" cy="-14" r="8" fill="#ffd23f" />
        </g>
      )
    case 'fez':
      return (
        <g>
          <path d="M76 54 L83 12 L117 12 L124 54 Z" fill="#c0392b" />
          <ellipse cx="100" cy="12" rx="17" ry="4" fill="#a93226" />
          <path d="M100 12 Q122 18 124 42" stroke="#f1c40f" strokeWidth="3" fill="none" />
          <circle cx="124" cy="44" r="4" fill="#f1c40f" />
        </g>
      )
    case 'cowboy':
      return (
        <g>
          <path d="M66 50 Q64 4 100 10 Q136 4 134 50 Z" fill="#a0693a" />
          <rect x="66" y="36" width="68" height="7" fill="#5a3820" />
          <path d="M26 48 Q100 72 174 48 Q170 62 100 64 Q30 62 26 48 Z" fill="#8b5a2b" />
        </g>
      )
  }
}

export function CatAvatar({ fur, pattern, eyes, hat, mood = 'neutral', animated = true, monocle, className }: Props) {
  const c = FUR[fur]
  const lid = mood === 'grumpy'
  return (
    <svg viewBox="0 -24 200 234" className={`cat-svg ${animated ? 'is-animated' : ''} ${className ?? ''}`} aria-hidden="true">
      {/* body */}
      <path d="M26 210 Q30 138 100 138 Q170 138 174 210 Z" fill={c.base} />
      {pattern === 'tuxedo' && <path d="M72 210 Q78 158 100 150 Q122 158 128 210 Z" fill={BIB} />}
      {pattern === 'tabby' && (
        <g stroke={c.shade} strokeWidth="7" strokeLinecap="round">
          <path d="M44 180 Q52 172 58 176" />
          <path d="M156 180 Q148 172 142 176" />
          <path d="M38 198 Q48 190 56 194" />
          <path d="M162 198 Q152 190 144 194" />
        </g>
      )}

      {/* ears */}
      <g className="ear ear-l">
        <path d="M46 86 L50 20 L96 58 Z" fill={c.base} />
        <path d="M56 74 L58 36 L84 58 Z" fill={PINK} />
      </g>
      <g className="ear ear-r">
        <path d="M154 86 L150 20 L104 58 Z" fill={c.base} />
        <path d="M144 74 L142 36 L116 58 Z" fill={PINK} />
      </g>

      {/* head */}
      <ellipse cx="100" cy="102" rx="64" ry="54" fill={c.base} />
      {pattern === 'tabby' && (
        <g stroke={c.shade} strokeWidth="5" strokeLinecap="round" fill="none">
          <path d="M100 52 L100 70" />
          <path d="M87 55 L90 70" />
          <path d="M113 55 L110 70" />
          <path d="M38 100 L56 103" />
          <path d="M40 114 L57 112" />
          <path d="M162 100 L144 103" />
          <path d="M160 114 L143 112" />
        </g>
      )}
      {pattern === 'spotted' && (
        <g fill={c.shade}>
          <circle cx="70" cy="70" r="8" />
          <circle cx="136" cy="78" r="6" />
          <circle cx="58" cy="128" r="5" />
          <circle cx="146" cy="124" r="7" />
          <circle cx="120" cy="62" r="4" />
        </g>
      )}
      {pattern === 'tuxedo' && <ellipse cx="100" cy="131" rx="30" ry="22" fill={BIB} />}

      {/* eyes */}
      {mood === 'happy' ? (
        <g stroke={c.line} strokeWidth="5" strokeLinecap="round" fill="none">
          <path d="M66 104 Q78 88 90 104" />
          <path d="M110 104 Q122 88 134 104" />
        </g>
      ) : (
        <g className="eyes">
          <ellipse cx="78" cy="100" rx="12" ry="14" fill={eyes} stroke={c.line} strokeWidth="2" />
          <ellipse cx="122" cy="100" rx="12" ry="14" fill={eyes} stroke={c.line} strokeWidth="2" />
          <ellipse className="pupil" cx="78" cy="101" rx="4" ry="11" fill="#111" />
          <ellipse className="pupil" cx="122" cy="101" rx="4" ry="11" fill="#111" />
          <circle cx="82" cy="94" r="3" fill="#fff" />
          <circle cx="126" cy="94" r="3" fill="#fff" />
          {lid && (
            <g fill={c.base}>
              <path d="M62 84 L96 84 L96 100 Q78 94 62 100 Z" />
              <path d="M104 84 L138 84 L138 100 Q122 94 104 100 Z" />
              <path d="M62 96 L94 88" stroke={c.line} strokeWidth="4" strokeLinecap="round" />
              <path d="M138 96 L106 88" stroke={c.line} strokeWidth="4" strokeLinecap="round" />
            </g>
          )}
        </g>
      )}
      {monocle && (
        <g>
          <circle cx="122" cy="100" r="17" fill="#cfe8ff44" stroke="#c9a227" strokeWidth="3" />
          <path d="M138 106 Q150 140 140 170" stroke="#c9a227" strokeWidth="1.5" fill="none" />
        </g>
      )}

      {/* nose + mouth */}
      <path d="M93 118 L107 118 L100 126 Z" fill={PINK} />
      {mood === 'grumpy' ? (
        <path d="M88 138 Q100 128 112 138" stroke={c.line} strokeWidth="3" fill="none" strokeLinecap="round" />
      ) : (
        <path d="M100 126 Q94 136 86 130 M100 126 Q106 136 114 130" stroke={c.line} strokeWidth="3" fill="none" strokeLinecap="round" />
      )}

      {/* whiskers */}
      <g className="whiskers" stroke={fur === 'white' || fur === 'cream' ? '#8c8474' : '#f4f0e6'} strokeWidth="1.8" strokeLinecap="round" opacity="0.85">
        <path d="M70 124 L22 116" />
        <path d="M70 130 L20 134" />
        <path d="M130 124 L178 116" />
        <path d="M130 130 L180 134" />
      </g>

      {hat && <HatShape hat={hat} />}
    </svg>
  )
}
