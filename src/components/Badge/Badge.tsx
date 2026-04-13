import React from 'react'

export interface BadgeProps {
  /** Visual type of the badge */
  type?: 'Number' | 'Dot' | 'Icon'
  /** Colour variant */
  color?: 'Primary' | 'Neutral' | 'Error' | 'Warning' | 'Success' | 'Info'
  /** Size tier */
  size?: 'Small' | 'Medium' | 'Large'
  /** Label text shown inside a Number badge */
  label?: string
  /** Icon element shown inside an Icon badge */
  icon?: React.ReactNode
}

// ─── Token maps ───────────────────────────────────────────────────────────────

const numberBg: Record<string, string> = {
  Primary: '#354d97',
  Neutral: '#ffffff',
  Error: '#fee2e2',
  Warning: '#fef3c7',
  Success: '#dcfce7',
  Info: '#e0f2fe',
}

const numberText: Record<string, string> = {
  Primary: '#ffffff',
  Neutral: '#333333',
  Error: '#991b1b',
  Warning: '#92400e',
  Success: '#166534',
  Info: '#075985',
}

const numberBorder: Record<string, string | undefined> = {
  Primary: undefined,
  Neutral: '#e5e5e5',
  Error: undefined,
  Warning: undefined,
  Success: undefined,
  Info: undefined,
}

const dotColor: Record<string, string> = {
  Primary: '#354d97',
  Neutral: '#cccccc',
  Error: '#ef4444',
  Warning: '#f59e0b',
  Success: '#22c55e',
  Info: '#0ea5e9',
}

const iconBg: Record<string, string> = {
  Primary: '#354d97',
  Neutral: '#ffffff',
  Error: '#fee2e2',
  Warning: '#fef3c7',
  Success: '#dcfce7',
  Info: '#e0f2fe',
}

const iconBorder: Record<string, string | undefined> = {
  Primary: undefined,
  Neutral: '#cccccc',
  Error: undefined,
  Warning: undefined,
  Success: undefined,
  Info: undefined,
}

// ─── Size maps ────────────────────────────────────────────────────────────────

const numberSize: Record<string, React.CSSProperties> = {
  Small: { minHeight: 16, minWidth: 20, paddingLeft: 4, paddingRight: 4, fontSize: 10 },
  Medium: { minHeight: 24, minWidth: 24, paddingLeft: 8, paddingRight: 8, paddingTop: 2, paddingBottom: 2, fontSize: 12 },
  Large: { minHeight: 32, minWidth: 32, paddingLeft: 8, paddingRight: 8, paddingTop: 4, paddingBottom: 4, fontSize: 14 },
}

const dotSize: Record<string, number> = {
  Small: 8,
  Medium: 10,
  Large: 12,
}

const iconContainerSize: Record<string, number> = {
  Small: 20,
  Medium: 24,
  Large: 32,
}

const iconPadding: Record<string, number> = {
  Small: 2,
  Medium: 4,
  Large: 8,
}

// ─── Default icon (checkmark) ─────────────────────────────────────────────────

function CheckIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" focusable="false">
      <path d="M3 8l3.5 3.5L13 5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

// ─── Badge ────────────────────────────────────────────────────────────────────

export function Badge({
  type = 'Number',
  color = 'Primary',
  size = 'Medium',
  label = '9',
  icon,
}: BadgeProps) {
  if (type === 'Dot') {
    const d = dotSize[size]
    return (
      <span
        style={{
          display: 'inline-flex',
          width: d,
          height: d,
          borderRadius: 9999,
          backgroundColor: dotColor[color],
          flexShrink: 0,
        }}
        aria-label="Status indicator"
      />
    )
  }

  if (type === 'Icon') {
    const sz = iconContainerSize[size]
    const pad = iconPadding[size]
    const bg = iconBg[color]
    const border = iconBorder[color]
    const textColor = numberText[color]
    return (
      <span
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: sz,
          height: sz,
          borderRadius: 9999,
          backgroundColor: bg,
          border: border ? `1px solid ${border}` : undefined,
          padding: pad,
          boxSizing: 'border-box',
          color: textColor,
          flexShrink: 0,
        }}
        aria-label="Badge icon"
      >
        {icon ?? <CheckIcon />}
      </span>
    )
  }

  // Number
  const sizeCss = numberSize[size]
  const bg = numberBg[color]
  const text = numberText[color]
  const border = numberBorder[color]

  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 9999,
        backgroundColor: bg,
        border: border ? `1px solid ${border}` : undefined,
        fontFamily: "'Poppins', sans-serif",
        fontWeight: 700,
        lineHeight: 1.67,
        color: text,
        boxSizing: 'border-box',
        whiteSpace: 'nowrap',
        flexShrink: 0,
        ...sizeCss,
      }}
      aria-label={`${label} notifications`}
    >
      {label}
    </span>
  )
}
