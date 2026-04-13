import React, { useState, useId } from 'react'

export interface CheckboxOptionProps {
  /** Whether the checkbox is checked */
  selected?: boolean
  /** Indeterminate state — shown as a dash, overrides selected visually */
  intermediate?: boolean
  /** Switches to the destructive (error) colour palette */
  destructive?: boolean
  /** Prevents interaction; applies disabled styling */
  disabled?: boolean
  /** Shows a muted checked/dash state; non-interactive */
  readOnly?: boolean
  /** Explicit interaction state for documentation previews */
  state?: 'Standard' | 'Hovered' | 'Pressed' | 'Focused'
  /** Label text rendered beside the checkbox */
  label?: string
  /** Custom content slot — replaces the default text label */
  children?: React.ReactNode
  /** Change handler — called with the new checked value */
  onChange?: (checked: boolean) => void
}

// ─── Token helpers ────────────────────────────────────────────────────────────

interface BoxStyle {
  bg: string
  border?: string
  showFocusRing?: boolean
}

function getBoxStyle(
  selected: boolean,
  intermediate: boolean,
  destructive: boolean,
  disabled: boolean,
  readOnly: boolean,
  state: string,
): BoxStyle {
  const filled = selected || intermediate

  if (disabled) {
    if (filled) return { bg: '#ebebeb' }
    return { bg: '#ebebeb', border: '1px solid #e5e5e5' }
  }

  if (readOnly) {
    if (filled) return { bg: '#ffffff', border: '1px solid #cccccc' }
    return { bg: '#ffffff', border: '1px solid #e5e5e5' }
  }

  if (state === 'Hovered') {
    if (filled) return { bg: destructive ? '#dc2626' : '#32498f' }
    return {
      bg: '#cccccc',
      border: `1px solid ${destructive ? '#ef4444' : '#354d97'}`,
    }
  }

  if (state === 'Pressed') {
    if (filled) return { bg: destructive ? '#b91c1c' : '#2f4486' }
    return {
      bg: '#d9d9d9',
      border: `1px solid ${destructive ? '#b91c1c' : '#2f4486'}`,
    }
  }

  if (state === 'Focused') {
    if (filled)
      return {
        bg: destructive ? '#ef4444' : '#354d97',
        showFocusRing: true,
      }
    return {
      bg: '#ffffff',
      border: `1px solid ${destructive ? '#ef4444' : '#354d97'}`,
      showFocusRing: true,
    }
  }

  // Standard
  if (filled) return { bg: destructive ? '#ef4444' : '#354d97' }
  if (destructive) return { bg: '#ffffff', border: '1px solid #ef4444' }
  return { bg: '#ffffff', border: '1px solid #cccccc' }
}

// ─── Icon colours ─────────────────────────────────────────────────────────────

function getIconColor(disabled: boolean, readOnly: boolean): string {
  if (disabled || readOnly) return '#cccccc'
  return '#ffffff'
}

// ─── Inline SVG icons ─────────────────────────────────────────────────────────

function CheckIcon({ color }: { color: string }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M3 8l3.5 3.5L13 5"
        stroke={color}
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function MinusIcon({ color }: { color: string }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M3.5 8h9"
        stroke={color}
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  )
}

// ─── CheckboxOption ───────────────────────────────────────────────────────────

export function CheckboxOption({
  selected = false,
  intermediate = false,
  destructive = false,
  disabled = false,
  readOnly = false,
  state = 'Standard',
  label = 'Checkbox label',
  children,
  onChange,
}: CheckboxOptionProps) {
  const [internalSelected, setInternalSelected] = useState(selected)
  const [jsState, setJsState] = useState<'Standard' | 'Hovered' | 'Pressed' | 'Focused'>('Standard')
  const uid = useId()

  // Controlled vs uncontrolled
  const isControlled = onChange !== undefined
  const checked = isControlled ? selected : internalSelected

  // Resolve the effective visual state
  const effectiveState =
    state !== 'Standard' ? state : disabled || readOnly ? 'Standard' : jsState

  const filled = checked || intermediate
  const boxStyle = getBoxStyle(
    checked,
    intermediate,
    destructive,
    disabled,
    readOnly,
    effectiveState,
  )
  const iconColor = getIconColor(disabled, readOnly)

  const handleChange = () => {
    if (disabled || readOnly) return
    if (isControlled) {
      onChange(!selected)
    } else {
      setInternalSelected((prev) => !prev)
    }
  }

  const labelStyle: React.CSSProperties = {
    fontFamily: "'Poppins', sans-serif",
    fontWeight: 400,
    fontSize: 16,
    lineHeight: 1.5,
    color: disabled ? '#b3b3b3' : '#333333',
    whiteSpace: 'nowrap',
    userSelect: 'none',
    cursor: disabled || readOnly ? 'default' : 'pointer',
  }

  const boxContainerStyle: React.CSSProperties = {
    position: 'relative',
    flexShrink: 0,
    width: 20,
    height: 20,
  }

  const boxStyle2: React.CSSProperties = {
    width: 20,
    height: 20,
    borderRadius: 4,         // radius/sm
    backgroundColor: boxStyle.bg,
    border: boxStyle.border ?? 'none',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxSizing: 'border-box',
    flexShrink: 0,
    transition: 'background-color 0.1s ease, border-color 0.1s ease',
  }

  // Focus ring: 28×28px, 2px solid, radius 8px, offset -4px (filled) or -5px (empty)
  const ringOffset = filled ? -4 : -5
  const focusRingStyle: React.CSSProperties = {
    position: 'absolute',
    top: ringOffset,
    left: ringOffset,
    width: 28,
    height: 28,
    borderRadius: 8,
    border: `2px solid ${destructive ? '#ef4444' : '#354d97'}`,
    pointerEvents: 'none',
  }

  return (
    <label
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 8,              // spacing/8
        minHeight: 44,       // size/AAA-target-size
        cursor: disabled || readOnly ? 'default' : 'pointer',
      }}
      htmlFor={uid}
    >
      {/* Hidden native checkbox for accessibility */}
      <input
        id={uid}
        type="checkbox"
        checked={isControlled ? selected : internalSelected}
        disabled={disabled}
        readOnly={readOnly}
        onChange={handleChange}
        onFocus={() => !disabled && !readOnly && setJsState('Focused')}
        onBlur={() => setJsState('Standard')}
        onMouseEnter={() => !disabled && !readOnly && jsState !== 'Focused' && setJsState('Hovered')}
        onMouseLeave={() => {
          if (jsState !== 'Focused') setJsState('Standard')
        }}
        onMouseDown={() => !disabled && !readOnly && setJsState('Pressed')}
        onMouseUp={() => !disabled && !readOnly && setJsState(jsState === 'Focused' ? 'Focused' : 'Standard')}
        style={{ position: 'absolute', opacity: 0, width: 0, height: 0, pointerEvents: 'none' }}
        aria-checked={intermediate ? 'mixed' : isControlled ? selected : internalSelected}
        className="focus-visible:outline-none"
      />

      {/* Visual checkbox */}
      <div style={boxContainerStyle}>
        <div style={boxStyle2}>
          {(checked && !intermediate) && <CheckIcon color={iconColor} />}
          {intermediate && <MinusIcon color={iconColor} />}
        </div>
        {boxStyle.showFocusRing && <div style={focusRingStyle} aria-hidden="true" />}
      </div>

      {/* Label / content slot */}
      <span style={labelStyle}>
        {children ?? label}
      </span>
    </label>
  )
}
