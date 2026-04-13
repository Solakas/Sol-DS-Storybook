import { useState } from 'react'

// ─── Types ────────────────────────────────────────────────────────────────────

export type AccordionSize = 'Large' | 'Small'
export type AccordionState = 'default' | 'hover' | 'focused' | 'disabled' | 'pressed'

export interface AccordionProps {
  /** Size variant — Large uses 16 px title, Small uses 14 px title */
  size?: AccordionSize
  /**
   * Visual state override — primarily for documentation demos.
   * In production, hover/focus/active states are driven by CSS pseudo-classes.
   */
  state?: AccordionState
  /**
   * Controlled open state. When provided the parent owns open/close.
   * Omit to let the component manage its own state (uncontrolled).
   */
  expanded?: boolean
  /** Initial open state for uncontrolled usage (ignored when `expanded` is supplied) */
  defaultExpanded?: boolean
  /** Header title text */
  title?: string
  /** Supporting description rendered below the title */
  description?: string
  /** Whether to render the description line */
  showDescription?: boolean
  /** Whether to render the leading icon */
  showIcon?: boolean
  /** Fallback text content inside the panel when no children are provided */
  content?: string
  /** Custom content to render inside the expanded panel — overrides `content` */
  children?: React.ReactNode
  /**
   * Fired when the header button is clicked, with the new requested open state.
   * In controlled mode the parent must update `expanded` to reflect the change.
   */
  onToggle?: (expanded: boolean) => void
}

// ─── Design-token maps ────────────────────────────────────────────────────────

const headerStateClasses: Record<AccordionState, string> = {
  default:  '',
  hover:    'bg-[#cccccc]',
  focused:  'outline outline-2 outline-[#354d97] outline-offset-[-2px]',
  disabled: '',
  pressed:  'bg-[#d9d9d9]',
}

const headerSizeClasses: Record<AccordionSize, string> = {
  Large: 'pl-[16px] pr-[8px] py-[8px] gap-[12px]',
  Small: 'pl-[12px] pr-[4px] gap-[8px]',
}

const contentPaddingClasses: Record<AccordionSize, string> = {
  Large: 'pb-[16px] px-[16px]',
  Small: 'pb-[12px] px-[12px]',
}

// ─── Icons (inline SVG — asset URLs expire) ───────────────────────────────────

function SearchIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <circle cx="7" cy="7" r="4" stroke="currentColor" strokeWidth="1.5" />
      <path d="M10.5 10.5L13 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

function ChevronDownIcon() {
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
        d="M4 6l4 4 4-4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function ChevronUpIcon() {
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
        d="M4 10l4-4 4 4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

// ─── Component ────────────────────────────────────────────────────────────────

export function Accordion({
  size = 'Large',
  state = 'default',
  expanded: expandedProp,
  defaultExpanded = false,
  title = 'Accordion title',
  description = 'Supporting description text',
  showDescription = false,
  showIcon = true,
  content = 'Content goes here. Add your description, links, or any other elements inside the accordion panel.',
  children,
  onToggle,
}: AccordionProps) {
  const [internalExpanded, setInternalExpanded] = useState(defaultExpanded)
  const isControlled = expandedProp !== undefined
  const isOpen = isControlled ? expandedProp! : internalExpanded

  const isDisabled = state === 'disabled'
  const isLarge = size === 'Large'

  const handleToggle = () => {
    if (isDisabled) return
    const next = !isOpen
    if (!isControlled) setInternalExpanded(next)
    onToggle?.(next)
  }

  // Text colours
  const titleColor  = isDisabled ? 'text-[#b3b3b3]' : 'text-[#333333]'
  const subtleColor = isDisabled ? 'text-[#b3b3b3]' : 'text-[#777777]'

  // Typography
  const titleSizeClass   = isLarge ? 'text-[16px] leading-[1.5]' : 'text-[14px] leading-[1.5]'
  const contentSizeClass = isLarge ? 'text-[16px] leading-[1.5]' : 'text-[12px] leading-[1.67]'

  const headerClasses = [
    'flex items-center w-full rounded-[8px] text-left transition-colors duration-100',
    headerSizeClasses[size],
    // Prop-based state override
    headerStateClasses[state],
    // CSS interactive states (no-op when state prop provides an override)
    !isDisabled && 'hover:bg-[#cccccc] active:bg-[#d9d9d9]',
    'focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#354d97] focus-visible:outline-offset-[-2px]',
    'disabled:cursor-not-allowed disabled:pointer-events-none',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div className="flex flex-col gap-[4px] items-start w-full">

      {/* ── Header button ───────────────────────────────────────────────────── */}
      <button
        type="button"
        onClick={handleToggle}
        disabled={isDisabled}
        aria-expanded={isOpen}
        className={headerClasses}
      >
        {/* Leading icon */}
        {showIcon && (
          <span className={['shrink-0', titleColor].join(' ')}>
            <SearchIcon />
          </span>
        )}

        {/* Text content */}
        <div className="flex flex-1 flex-col gap-[4px] items-start min-w-0">
          <span
            className={[
              "font-bold font-['Poppins',sans-serif]",
              titleSizeClass,
              titleColor,
            ].join(' ')}
          >
            {title}
          </span>

          {showDescription && (
            <span
              className={[
                "font-['Poppins',sans-serif] text-[12px] leading-[1.67]",
                subtleColor,
              ].join(' ')}
            >
              {description}
            </span>
          )}
        </div>

        {/* Chevron — 44 × 44 px touch target (WCAG 2.5.5 AAA) */}
        <div
          className={[
            'flex items-center justify-center min-h-[44px] min-w-[44px] shrink-0',
            titleColor,
          ].join(' ')}
        >
          {isOpen ? <ChevronUpIcon /> : <ChevronDownIcon />}
        </div>
      </button>

      {/* ── Collapsed divider ────────────────────────────────────────────────── */}
      {!isOpen && <div className="bg-[#e5e5e5] h-px w-full shrink-0" />}

      {/* ── Expanded content panel + divider ────────────────────────────────── */}
      {isOpen && (
        <>
          <div
            className={[
              'flex flex-col items-start w-full',
              contentPaddingClasses[size],
            ].join(' ')}
          >
            {children ?? (
              <p
                className={[
                  "font-['Poppins',sans-serif]",
                  contentSizeClass,
                  subtleColor,
                ].join(' ')}
              >
                {content}
              </p>
            )}
          </div>
          <div className="bg-[#e5e5e5] h-px w-full shrink-0" />
        </>
      )}
    </div>
  )
}
