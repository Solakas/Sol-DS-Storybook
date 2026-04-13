import React, { useState } from 'react'

export interface ButtonProps {
  /** Visual style of the button */
  variant?: 'primary' | 'outline' | 'ghost' | 'tonal'
  /** Size tier — controls height, padding and font size */
  size?: 'small' | 'medium' | 'large'
  /** Switches to the destructive (error) colour palette */
  destructive?: boolean
  /** Disables interaction and applies the disabled colour palette */
  disabled?: boolean
  /** Text label rendered inside the button */
  label?: string
  /** Show the leading (left) icon slot */
  showLeftIcon?: boolean
  /** Show the trailing (right) icon slot */
  showRightIcon?: boolean
  /** Custom leading icon — defaults to a Plus icon */
  iconLeft?: React.ReactNode
  /** Custom trailing icon — defaults to a Chevron Right icon */
  iconRight?: React.ReactNode
  /** HTML button type attribute */
  type?: 'button' | 'submit' | 'reset'
  /** Stretch the button to fill its container width */
  fullWidth?: boolean
  /** Click handler */
  onClick?: () => void
}

// ─── Size tokens (exact Figma values) ────────────────────────────────────────

interface SizeSpec {
  height: number
  paddingX: number
  gap: number
  fontSize: number
  lineHeight: number
  radius: number
  touchTarget: number
  iconSize: number
}

const sizeMap: Record<string, SizeSpec> = {
  // spacing/12 = 12px, spacing/8 = 8px, radius/md = 8px
  small: {
    height: 32,
    paddingX: 12,
    gap: 8,
    fontSize: 14,
    lineHeight: 1.43,
    radius: 8,
    touchTarget: 44,
    iconSize: 24,
  },
  // spacing/16 = 16px, radius/md = 8px
  medium: {
    height: 44,
    paddingX: 16,
    gap: 8,
    fontSize: 16,
    lineHeight: 1.5,
    radius: 8,
    touchTarget: 44,
    iconSize: 24,
  },
  // spacing/20 = 20px, radius/lg = 12px
  large: {
    height: 56,
    paddingX: 20,
    gap: 8,
    fontSize: 18,
    lineHeight: 1.33,
    radius: 12,
    touchTarget: 56,
    iconSize: 24,
  },
}

// ─── Colour tokens ────────────────────────────────────────────────────────────

type InteractionState = 'default' | 'hover' | 'pressed' | 'disabled'

interface ColourSet {
  bg?: string
  border?: string
  text: string
}

function getColours(
  variant: string,
  destructive: boolean,
  state: InteractionState,
): ColourSet {
  // Disabled palette (same for all variants & destructive states)
  if (state === 'disabled') {
    if (variant === 'ghost') return { text: '#b3b3b3' }
    if (variant === 'outline') return { border: '#b3b3b3', text: '#b3b3b3' }
    return { bg: '#ebebeb', text: '#b3b3b3' }
  }

  if (variant === 'primary') {
    if (destructive) {
      const bg = state === 'hover' ? '#dc2626' : state === 'pressed' ? '#b91c1c' : '#ef4444'
      return { bg, text: '#ffffff' }
    }
    const bg = state === 'hover' ? '#32498f' : state === 'pressed' ? '#2f4486' : '#354d97'
    return { bg, text: '#ffffff' }
  }

  if (variant === 'outline') {
    if (destructive) {
      const c = state === 'hover' ? '#dc2626' : state === 'pressed' ? '#b91c1c' : '#ef4444'
      return { border: c, text: c }
    }
    const c = state === 'hover' ? '#32498f' : state === 'pressed' ? '#2f4486' : '#354d97'
    return { border: c, text: c }
  }

  if (variant === 'ghost') {
    if (destructive) {
      const c = state === 'hover' ? '#dc2626' : state === 'pressed' ? '#b91c1c' : '#ef4444'
      return { text: c }
    }
    const c = state === 'hover' ? '#32498f' : state === 'pressed' ? '#2f4486' : '#354d97'
    return { text: c }
  }

  // tonal
  if (destructive) {
    const bg = state === 'hover' ? '#fecaca' : state === 'pressed' ? '#fca5a5' : '#fee2e2'
    return { bg, text: '#991b1b' }
  }
  const bg = state === 'hover' ? '#c0c9e8' : state === 'pressed' ? '#a8b3dc' : '#d6dcf0'
  return { bg, text: '#1f3070' }
}

// ─── Default icons ────────────────────────────────────────────────────────────

function PlusIcon({ size }: { size: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M12 5v14M5 12h14"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  )
}

function ChevronRightIcon({ size }: { size: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M9 6l6 6-6 6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

// ─── Button ───────────────────────────────────────────────────────────────────

export function Button({
  variant = 'primary',
  size = 'medium',
  destructive = false,
  disabled = false,
  label = 'Button',
  showLeftIcon = false,
  showRightIcon = false,
  iconLeft,
  iconRight,
  type = 'button',
  fullWidth = false,
  onClick,
}: ButtonProps) {
  const [isHovered, setIsHovered] = useState(false)
  const [isPressed, setIsPressed] = useState(false)

  const sz = sizeMap[size]

  const interactionState: InteractionState = disabled
    ? 'disabled'
    : isPressed
    ? 'pressed'
    : isHovered
    ? 'hover'
    : 'default'

  const colours = getColours(variant, destructive, interactionState)

  // Outer wrapper provides the 44/56 px touch target for Small size
  const outerStyle: React.CSSProperties = {
    display: fullWidth ? 'flex' : 'inline-flex',
    alignItems: 'center',
    justifyContent: fullWidth ? 'stretch' : 'center',
    minHeight: sz.touchTarget,
    width: fullWidth ? '100%' : undefined,
  }

  const btnStyle: React.CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    height: sz.height,
    paddingLeft: sz.paddingX,
    paddingRight: sz.paddingX,
    gap: sz.gap,
    borderRadius: sz.radius,
    backgroundColor: colours.bg ?? 'transparent',
    // always render a border so layout doesn't shift between outline/non-outline
    border: colours.border
      ? `1px solid ${colours.border}`
      : '1px solid transparent',
    color: colours.text,
    cursor: disabled ? 'not-allowed' : 'pointer',
    fontFamily: "'Poppins', sans-serif",
    fontWeight: 700,
    fontSize: sz.fontSize,
    lineHeight: sz.lineHeight,
    whiteSpace: 'nowrap',
    width: fullWidth ? '100%' : undefined,
    boxSizing: 'border-box',
    transition: 'background-color 0.1s ease, color 0.1s ease, border-color 0.1s ease',
    outline: 'none',
    padding: `0 ${sz.paddingX}px`,
  }

  const iconWrap: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    width: sz.iconSize,
    height: sz.iconSize,
  }

  return (
    <div style={outerStyle}>
      <button
        type={type}
        disabled={disabled}
        onClick={disabled ? undefined : onClick}
        onMouseEnter={() => !disabled && setIsHovered(true)}
        onMouseLeave={() => {
          setIsHovered(false)
          setIsPressed(false)
        }}
        onMouseDown={() => !disabled && setIsPressed(true)}
        onMouseUp={() => setIsPressed(false)}
        style={btnStyle}
        className="focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#354d97]"
        aria-disabled={disabled}
      >
        {showLeftIcon && (
          <span style={iconWrap}>
            {iconLeft ?? <PlusIcon size={sz.iconSize} />}
          </span>
        )}
        <span>{label}</span>
        {showRightIcon && (
          <span style={iconWrap}>
            {iconRight ?? <ChevronRightIcon size={sz.iconSize} />}
          </span>
        )}
      </button>
    </div>
  )
}
