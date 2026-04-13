import { useState, useId } from 'react'

// ─── Inline SVG Icons ──────────────────────────────────────────────────────────

function SearchIcon({ color }: { color: string }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
      <circle cx="6.5" cy="6.5" r="4" stroke={color} strokeWidth="1.5" />
      <line x1="9.5" y1="9.5" x2="13" y2="13" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

function SendIcon({ color }: { color: string }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
      <path d="M14 2L2 6.5L6.5 8.5L8.5 13L14 2Z" stroke={color} strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round" />
      <line x1="6.5" y1="8.5" x2="9" y2="6" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

function InfoIcon({ color }: { color: string }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
      <circle cx="8" cy="8" r="6.5" stroke={color} strokeWidth="1.5" />
      <path d="M8 7.5V11" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="8" cy="5.5" r="0.875" fill={color} />
    </svg>
  )
}

function WarningIcon({ color }: { color: string }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
      <path d="M7.134 2.5a1 1 0 0 1 1.732 0l5 8.66A1 1 0 0 1 13 12.66H3a1 1 0 0 1-.866-1.5l5-8.66Z" stroke={color} strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M8 6.5V9.5" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="8" cy="11" r="0.875" fill={color} />
    </svg>
  )
}

// ─── Types ─────────────────────────────────────────────────────────────────────

export interface TextFieldProps {
  /** Floating label shown inside the input box */
  label?: string
  /** Placeholder text when the field is empty */
  placeholder?: string
  /** Controlled input value */
  value?: string
  /** Default value for uncontrolled usage */
  defaultValue?: string
  /** Input change handler */
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void
  /** Size variant: Large (16 px body) or Small (14 px body) */
  size?: 'large' | 'small'
  /** Force a visual interaction state — useful in Storybook */
  state?: 'default' | 'hover' | 'focused'
  /** Disables the field entirely */
  disabled?: boolean
  /** Makes the field read-only (focusable, but not editable) */
  readOnly?: boolean
  /** Shows destructive / error styling with a red border */
  destructive?: boolean
  /** Whether to show the leading (search) icon */
  showLeadingIcon?: boolean
  /** Custom leading icon node — replaces the default search icon */
  leadingIcon?: React.ReactNode
  /** Whether to show the trailing (send) icon */
  showTrailingIcon?: boolean
  /** Custom trailing icon node — replaces the default send icon */
  trailingIcon?: React.ReactNode
  /** Whether to show the helper text row beneath the field */
  showHelperText?: boolean
  /** Helper text content */
  helperText?: string
  /** Prefix text shown before the value (e.g. "$") */
  prefix?: string
  /** Whether to render the prefix */
  showPrefix?: boolean
  /** Suffix text shown after the value (e.g. "kg") */
  suffix?: string
  /** Whether to render the suffix */
  showSuffix?: boolean
  /** Optional extra className on the root wrapper */
  className?: string
  /** Input type */
  type?: string
}

// ─── Style resolution ──────────────────────────────────────────────────────────

interface FieldTokens {
  bg: string
  border: string
  labelColor: string
  textColor: string
  iconColor: string
  helperColor: string
  helperWeight: number
  cursor: string
  placeholderColor: string
}

function resolveTokens(
  disabled: boolean,
  readOnly: boolean,
  destructive: boolean,
  isFocused: boolean,
  isHovered: boolean,
): FieldTokens {
  // ── Disabled ────────────────────────────────────────────────────────────────
  if (disabled) {
    return {
      bg: '#ebebeb',
      border: '1px solid #e5e5e5',
      labelColor: '#b3b3b3',
      textColor: '#b3b3b3',
      iconColor: '#b3b3b3',
      helperColor: '#b3b3b3',
      helperWeight: 400,
      cursor: 'not-allowed',
      placeholderColor: '#b3b3b3',
    }
  }

  // ── Focused ─────────────────────────────────────────────────────────────────
  if (isFocused) {
    const accent = destructive ? '#ef4444' : '#354d97'
    return {
      bg: '#ffffff',
      border: `1px solid ${accent}`,
      labelColor: accent,
      textColor: '#333333',
      iconColor: accent,
      helperColor: destructive ? '#ef4444' : '#777777',
      helperWeight: destructive ? 700 : 400,
      cursor: 'text',
      placeholderColor: '#777777',
    }
  }

  // ── Hovered (skip for readOnly) ─────────────────────────────────────────────
  if (isHovered && !readOnly) {
    return {
      bg: '#cccccc',
      border: destructive ? '1px solid #dc2626' : '1px solid #cccccc',
      labelColor: '#777777',
      textColor: '#1a1a1a',
      iconColor: '#1a1a1a',
      helperColor: destructive ? '#ef4444' : '#777777',
      helperWeight: destructive ? 700 : 400,
      cursor: 'text',
      placeholderColor: '#1a1a1a',
    }
  }

  // ── Read-only ────────────────────────────────────────────────────────────────
  if (readOnly) {
    return {
      bg: '#ffffff',
      border: '1px solid #e5e5e5',
      labelColor: '#777777',
      textColor: '#777777',
      iconColor: '#777777',
      helperColor: '#777777',
      helperWeight: 400,
      cursor: 'default',
      placeholderColor: '#777777',
    }
  }

  // ── Destructive default ──────────────────────────────────────────────────────
  if (destructive) {
    return {
      bg: '#ffffff',
      border: '1px solid #ef4444',
      labelColor: '#777777',
      textColor: '#333333',
      iconColor: '#777777',
      helperColor: '#ef4444',
      helperWeight: 700,
      cursor: 'text',
      placeholderColor: '#333333',
    }
  }

  // ── Default ──────────────────────────────────────────────────────────────────
  return {
    bg: '#ffffff',
    border: '1px solid #e5e5e5',
    labelColor: '#777777',
    textColor: '#333333',
    iconColor: '#777777',
    helperColor: '#777777',
    helperWeight: 400,
    cursor: 'text',
    placeholderColor: '#999999',
  }
}

// ─── Component ─────────────────────────────────────────────────────────────────

export function TextField({
  label = 'Label',
  placeholder = 'Placeholder',
  value,
  defaultValue,
  onChange,
  size = 'large',
  state = 'default',
  disabled = false,
  readOnly = false,
  destructive = false,
  showLeadingIcon = true,
  leadingIcon,
  showTrailingIcon = true,
  trailingIcon,
  showHelperText = true,
  helperText = 'Feedback message',
  prefix = 'Prefix',
  showPrefix = false,
  suffix = 'Suffix',
  showSuffix = false,
  className,
  type = 'text',
}: TextFieldProps) {
  const [jsHovered, setJsHovered] = useState(false)
  const [jsFocused, setJsFocused] = useState(false)
  const uid = useId()

  // Merge Storybook-forced state with real interaction state
  const isHovered = state === 'hover' || jsHovered
  const isFocused = state === 'focused' || jsFocused

  const t = resolveTokens(disabled, readOnly, destructive, isFocused, isHovered)

  const bodySize = size === 'large' ? 16 : 14

  // Unique class name used to inject ::placeholder colour
  const inputClass = `tf-input-${uid.replace(/[^a-zA-Z0-9]/g, '')}`

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 4,
        width: '100%',
        fontFamily: "'Poppins', sans-serif",
      }}
      className={className}
    >
      {/* Inject placeholder colour — can't be done via inline styles */}
      <style>{`.${inputClass}::placeholder { color: ${t.placeholderColor}; opacity: 1; }`}</style>

      {/* ── Input field box ─────────────────────────────────────────────────── */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          paddingLeft: 16,
          paddingRight: 16,
          paddingTop: 8,
          paddingBottom: 8,
          background: t.bg,
          border: t.border,
          borderRadius: 8,
          cursor: t.cursor,
          width: '100%',
          boxSizing: 'border-box',
          transition: 'background 0.12s ease, border-color 0.12s ease',
          pointerEvents: disabled ? 'none' : undefined,
        }}
        onMouseEnter={() => { if (!disabled) setJsHovered(true) }}
        onMouseLeave={() => setJsHovered(false)}
      >
        {/* Leading icon */}
        {showLeadingIcon && (
          <div
            style={{
              flexShrink: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: t.iconColor,
            }}
          >
            {leadingIcon ?? <SearchIcon color={t.iconColor} />}
          </div>
        )}

        {/* Label + input content */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
          {/* Floating label (always visible above value) */}
          <label
            htmlFor={uid}
            style={{
              fontFamily: "'Poppins', sans-serif",
              fontSize: 12,
              fontWeight: 400,
              lineHeight: 1.67,
              color: t.labelColor,
              display: 'block',
              pointerEvents: 'none',
              userSelect: 'none',
              transition: 'color 0.12s ease',
            }}
          >
            {label}
          </label>

          {/* Prefix + native input + suffix */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            {showPrefix && (
              <span
                style={{
                  fontFamily: "'Poppins', sans-serif",
                  fontSize: bodySize,
                  fontWeight: 400,
                  lineHeight: 1.5,
                  color: t.textColor,
                  flexShrink: 0,
                  whiteSpace: 'nowrap',
                }}
              >
                {prefix}
              </span>
            )}

            <input
              id={uid}
              type={type}
              value={value}
              defaultValue={defaultValue}
              onChange={onChange}
              disabled={disabled}
              readOnly={readOnly}
              placeholder={placeholder}
              aria-label={label}
              className={`${inputClass} focus-visible:outline-none`}
              onFocus={() => setJsFocused(true)}
              onBlur={() => setJsFocused(false)}
              style={{
                flex: 1,
                fontFamily: "'Poppins', sans-serif",
                fontSize: bodySize,
                fontWeight: 400,
                lineHeight: 1.5,
                color: t.textColor,
                background: 'transparent',
                border: 'none',
                outline: 'none',
                padding: 0,
                margin: 0,
                minWidth: 0,
                cursor: t.cursor,
                caretColor: disabled ? 'transparent' : isFocused ? (destructive ? '#ef4444' : '#354d97') : 'auto',
              }}
            />

            {showSuffix && (
              <span
                style={{
                  fontFamily: "'Poppins', sans-serif",
                  fontSize: bodySize,
                  fontWeight: 400,
                  lineHeight: 1.5,
                  color: t.textColor,
                  flexShrink: 0,
                  whiteSpace: 'nowrap',
                }}
              >
                {suffix}
              </span>
            )}
          </div>
        </div>

        {/* Trailing icon */}
        {showTrailingIcon && (
          <div
            style={{
              flexShrink: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: t.iconColor,
            }}
          >
            {trailingIcon ?? <SendIcon color={t.iconColor} />}
          </div>
        )}
      </div>

      {/* ── Helper text ─────────────────────────────────────────────────────── */}
      {showHelperText && (
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
          }}
          role={destructive ? 'alert' : undefined}
          aria-live={destructive ? 'polite' : undefined}
        >
          <div style={{ flexShrink: 0, display: 'flex', alignItems: 'center' }}>
            {destructive ? (
              <WarningIcon color={t.helperColor} />
            ) : (
              <InfoIcon color={t.helperColor} />
            )}
          </div>
          <span
            style={{
              fontFamily: "'Poppins', sans-serif",
              fontSize: 12,
              fontWeight: t.helperWeight,
              lineHeight: 1.67,
              color: t.helperColor,
            }}
          >
            {helperText}
          </span>
        </div>
      )}
    </div>
  )
}
