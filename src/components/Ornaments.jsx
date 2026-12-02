// Reusable SVG decorative components — gold Islamic-style ornaments.

export function CornerOrnament({ size = 90, className = '', flipX = false, flipY = false, stroke = '#C6A15B', opacity = 0.9, ...props }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      className={className}
      style={{ transform: `scale(${flipX ? -1 : 1}, ${flipY ? -1 : 1})`, opacity, ...props.style }}
      aria-hidden="true"
      {...props}
    >
      <path
        d="M4 4 C 30 6, 60 14, 78 34 C 88 45, 92 58, 93 72 M4 4 C 6 30, 14 60, 34 78 C 45 88, 58 92, 72 93"
        stroke={stroke}
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M10 10 C 32 14, 55 24, 68 42 M10 10 C 14 32, 24 55, 42 68"
        stroke={stroke}
        strokeWidth="0.8"
        strokeLinecap="round"
        opacity="0.7"
      />
      <circle cx="93" cy="72" r="2.2" fill={stroke} />
      <circle cx="72" cy="93" r="2.2" fill={stroke} />
      <path
        d="M50 22 q 6 -8 12 0 q -6 8 -12 0 Z"
        fill={stroke}
        opacity="0.55"
      />
      <path
        d="M22 50 q -8 6 0 12 q 8 -6 0 -12 Z"
        fill={stroke}
        opacity="0.55"
      />
      <circle cx="66" cy="34" r="1.4" fill={stroke} opacity="0.8" />
      <circle cx="34" cy="66" r="1.4" fill={stroke} opacity="0.8" />
    </svg>
  )
}

export function FloralDivider({ width = 220, className = '', stroke = '#C6A15B', ...props }) {
  return (
    <svg
      width={width}
      height={width * 0.14}
      viewBox="0 0 220 30"
      fill="none"
      className={className}
      aria-hidden="true"
      style={{ maxWidth: '80vw', ...props.style }}
      {...props}
    >
      <path d="M4 15 H 82" stroke={stroke} strokeWidth="1" strokeLinecap="round" opacity="0.85" />
      <path d="M138 15 H 216" stroke={stroke} strokeWidth="1" strokeLinecap="round" opacity="0.85" />
      <circle cx="87" cy="15" r="1.6" fill={stroke} />
      <circle cx="133" cy="15" r="1.6" fill={stroke} />
      <g transform="translate(110 15)">
        <path
          d="M0 -8 C 3 -5, 3 -2, 0 0 C -3 -2, -3 -5, 0 -8 Z"
          fill={stroke}
          opacity="0.9"
        />
        <path d="M0 -8 C 3 -5, 3 -2, 0 0 C -3 -2, -3 -5, 0 -8 Z" transform="rotate(72)" fill={stroke} opacity="0.9" />
        <path d="M0 -8 C 3 -5, 3 -2, 0 0 C -3 -2, -3 -5, 0 -8 Z" transform="rotate(144)" fill={stroke} opacity="0.9" />
        <path d="M0 -8 C 3 -5, 3 -2, 0 0 C -3 -2, -3 -5, 0 -8 Z" transform="rotate(216)" fill={stroke} opacity="0.9" />
        <path d="M0 -8 C 3 -5, 3 -2, 0 0 C -3 -2, -3 -5, 0 -8 Z" transform="rotate(288)" fill={stroke} opacity="0.9" />
        <circle r="1.8" fill={stroke} />
      </g>
    </svg>
  )
}

export function EightPointStar({ size = 28, className = '', fill = '#C6A15B', opacity = 0.9 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" className={className} aria-hidden="true">
      <g opacity={opacity}>
        <rect x="12" y="12" width="16" height="16" fill={fill} transform="rotate(45 20 20)" />
        <rect x="12" y="12" width="16" height="16" fill={fill} />
        <circle cx="20" cy="20" r="3.2" fill="#FFF9F0" />
      </g>
    </svg>
  )
}

export function CrescentStar({ size = 40, className = '', stroke = '#C6A15B' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <path
        d="M30 6 C 20 8, 13 16, 13 24 C 13 33, 21 41, 30 42 C 24 44, 12 41, 8 30 C 4 20, 12 9, 22 6 C 25 5.2, 28 5.3, 30 6 Z"
        stroke={stroke}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M32 18 l 1.8 3.6 4 .6 -2.9 2.8 .7 4 -3.6 -1.9 -3.6 1.9 .7 -4 -2.9 -2.8 4 -.6 Z"
        fill={stroke}
        opacity="0.95"
      />
    </svg>
  )
}
