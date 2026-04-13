import React, { useState } from 'react'

export interface CardProps {
  /** Visual style — Elevated has a drop shadow, Filled is flat with a surface fill, Outlined has a border */
  type?: 'Elevated' | 'Filled' | 'Outlined'
  /** Explicit interaction state — useful for Storybook/documentation. When omitted and onClick is provided the card tracks hover/press internally. */
  state?: 'Default' | 'Hovered' | 'Focused' | 'Pressed' | 'Dragged'
  /** Disables the card and applies the disabled colour palette */
  disabled?: boolean
  /** Headline (title) text */
  headlineText?: string
  /** Subhead (caption) text */
  subheadText?: string
  /** Show the subhead line below the headline */
  showSubhead?: boolean
  /** Show the media placeholder above the text block */
  showMedia?: boolean
  /** Replace default content (media + text) with custom children */
  children?: React.ReactNode
  /** Optional click handler — when provided the card renders as a focusable element */
  onClick?: () => void
}

// ─── Design tokens ────────────────────────────────────────────────────────────

type VisualState = 'Default' | 'Hovered' | 'Focused' | 'Pressed' | 'Dragged' | 'Disabled'

interface CardStyle {
  bg: string
  border?: string
  shadow?: string
}

const SHADOW_DEFAULT = '0px 1px 2px 0px rgba(0,0,0,0.3), 0px 1px 3px 0px rgba(0,0,0,0.15)'
const SHADOW_HOVER_ELEVATED = '0px 1px 2px 0px rgba(0,0,0,0.3), 0px 2px 6px 0px rgba(0,0,0,0.15)'
const SHADOW_DRAG_ELEVATED = '0px 2px 3px 0px rgba(0,0,0,0.3), 0px 6px 10px 0px rgba(0,0,0,0.15)'

function getCardStyle(
  type: string,
  visualState: VisualState,
): CardStyle {
  if (visualState === 'Disabled') {
    if (type === 'Outlined') {
      return { bg: '#ebebeb', border: '1px solid #e5e5e5' }
    }
    return { bg: '#ebebeb' }
  }

  if (type === 'Elevated') {
    switch (visualState) {
      case 'Hovered':
        return { bg: '#cccccc', shadow: SHADOW_HOVER_ELEVATED }
      case 'Focused':
        return { bg: '#f9f9f9', border: '2px solid #354d97', shadow: SHADOW_DEFAULT }
      case 'Pressed':
        return { bg: '#d9d9d9', shadow: SHADOW_DEFAULT }
      case 'Dragged':
        return { bg: '#cccccc', shadow: SHADOW_DRAG_ELEVATED }
      default: // Default
        return { bg: '#f9f9f9', shadow: SHADOW_DEFAULT }
    }
  }

  if (type === 'Filled') {
    switch (visualState) {
      case 'Hovered':
        return { bg: '#cccccc' }
      case 'Focused':
        return { bg: '#ffffff', border: '2px solid #354d97' }
      case 'Pressed':
        return { bg: '#d9d9d9' }
      case 'Dragged':
        return { bg: '#cccccc', shadow: SHADOW_DEFAULT }
      default:
        return { bg: '#ffffff' }
    }
  }

  // Outlined
  switch (visualState) {
    case 'Hovered':
      return { bg: '#cccccc', border: '1px solid #e5e5e5' }
    case 'Focused':
      return { bg: '#ffffff', border: '2px solid #354d97' }
    case 'Pressed':
      return { bg: '#d9d9d9', border: '1px solid #e5e5e5' }
    case 'Dragged':
      return { bg: '#cccccc', border: '1px solid #e5e5e5', shadow: SHADOW_DEFAULT }
    default:
      return { bg: '#ffffff', border: '1px solid #e5e5e5' }
  }
}

// ─── Media placeholder ────────────────────────────────────────────────────────

function CardMediaPlaceholder() {
  return (
    <div
      style={{
        width: '100%',
        height: 80,
        borderRadius: 8,
        backgroundColor: '#e0f2fe',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
        overflow: 'hidden',
      }}
      aria-hidden="true"
    >
      <svg
        width="32"
        height="32"
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        focusable="false"
      >
        <rect x="3" y="5" width="18" height="14" rx="2" stroke="#94a3b8" strokeWidth="1.5" />
        <circle cx="8.5" cy="10" r="1.5" stroke="#94a3b8" strokeWidth="1.5" />
        <path
          d="M3 15l4-4 3 3 3-4 5 6"
          stroke="#94a3b8"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  )
}

// ─── Card ─────────────────────────────────────────────────────────────────────

export function Card({
  type = 'Elevated',
  state,
  disabled = false,
  headlineText = 'Headline',
  subheadText = 'Subhead',
  showSubhead = true,
  showMedia = true,
  children,
  onClick,
}: CardProps) {
  const [isHovered, setIsHovered] = useState(false)
  const [isPressed, setIsPressed] = useState(false)
  const [isFocused, setIsFocused] = useState(false)

  // Resolve the visual state: explicit prop wins, then JS-tracked state, then Default
  const resolvedState: VisualState = disabled
    ? 'Disabled'
    : state
    ? state
    : isPressed
    ? 'Pressed'
    : isFocused
    ? 'Focused'
    : isHovered
    ? 'Hovered'
    : 'Default'

  const { bg, border, shadow } = getCardStyle(type, resolvedState)

  const containerStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    gap: 8,             // spacing/8
    alignItems: 'flex-start',
    padding: 16,        // spacing/16
    borderRadius: 12,   // radius/lg
    width: 300,
    backgroundColor: bg,
    border: border ?? 'none',
    boxShadow: shadow,
    boxSizing: 'border-box',
    transition: 'background-color 0.12s ease, box-shadow 0.12s ease',
    cursor: onClick ? 'pointer' : 'default',
    outline: 'none',
    position: 'relative',
  }

  const textColor = disabled ? '#b3b3b3' : undefined

  const defaultContent = (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 8,
        alignItems: 'flex-start',
        width: '100%',
        flexShrink: 0,
      }}
    >
      {showMedia && <CardMediaPlaceholder />}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 4,          // spacing/4
          width: '100%',
          overflow: 'hidden',
        }}
      >
        <p
          style={{
            fontFamily: "'Poppins', sans-serif",
            fontWeight: 600,
            fontSize: 16,
            lineHeight: 1.5,
            color: textColor ?? '#333333',
            margin: 0,
            width: '100%',
          }}
        >
          {headlineText}
        </p>
        {showSubhead && (
          <p
            style={{
              fontFamily: "'Poppins', sans-serif",
              fontWeight: 400,
              fontSize: 14,
              lineHeight: 1.5,
              color: textColor ?? '#777777',
              margin: 0,
              width: '100%',
            }}
          >
            {subheadText}
          </p>
        )}
      </div>
    </div>
  )

  const interactionProps = onClick
    ? {
        role: 'button' as const,
        tabIndex: disabled ? -1 : 0,
        onClick: disabled ? undefined : onClick,
        onMouseEnter: () => !disabled && setIsHovered(true),
        onMouseLeave: () => {
          setIsHovered(false)
          setIsPressed(false)
        },
        onMouseDown: () => !disabled && setIsPressed(true),
        onMouseUp: () => setIsPressed(false),
        onFocus: () => !disabled && setIsFocused(true),
        onBlur: () => setIsFocused(false),
        onKeyDown: (e: React.KeyboardEvent) => {
          if (!disabled && (e.key === 'Enter' || e.key === ' ')) onClick()
        },
        className:
          'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#354d97]',
        'aria-disabled': disabled,
      }
    : {}

  return (
    <div style={containerStyle} {...interactionProps}>
      {children ?? defaultContent}
    </div>
  )
}
