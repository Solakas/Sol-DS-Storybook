export type AlertType = 'Default' | 'Success' | 'Warning' | 'Error' | 'Info'
export type AlertPosition = 'Fixed' | 'Inline'

export interface AlertProps {
  /** Visual style and semantic meaning of the alert */
  type?: AlertType
  /** Fixed spans full width; Inline is 393px (mobile card) */
  position?: AlertPosition
  title?: string
  body?: string
  /** Show the leading icon */
  icon?: boolean
  /** Show the CTA button row */
  showCtAs?: boolean
  /** Show CTA 1 within the CTA row */
  cta1?: boolean
  /** Show CTA 2 within the CTA row */
  cta2?: boolean
  cta1Label?: string
  cta2Label?: string
  onClose?: () => void
  onCta1Click?: () => void
  onCta2Click?: () => void
}

// ─── Design tokens (mapped directly from Figma variables) ───────────────────

const bg: Record<AlertType, string> = {
  Default: 'bg-[#212121]',
  Success: 'bg-[#dcfce7]',
  Warning: 'bg-[#fef3c7]',
  Error:   'bg-[#fee2e2]',
  Info:    'bg-[#e0f2fe]',
}

const textColor: Record<AlertType, string> = {
  Default: 'text-white',
  Success: 'text-[#166534]',
  Warning: 'text-[#92400e]',
  Error:   'text-[#991b1b]',
  Info:    'text-[#075985]',
}

// ─── SVG Icons ───────────────────────────────────────────────────────────────

function BellIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M10 2a6 6 0 0 0-6 6v3.586l-.707.707A1 1 0 0 0 4 14h12a1 1 0 0 0 .707-1.707L16 11.586V8a6 6 0 0 0-6-6zm0 16a3 3 0 0 1-3-3h6a3 3 0 0 1-3 3z" />
    </svg>
  )
}

function CloseIcon() {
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
        d="M12 4L4 12M4 4l8 8"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  )
}

// ─── Component ────────────────────────────────────────────────────────────────

export function Alert({
  type = 'Default',
  position = 'Fixed',
  title = 'Toast message title',
  body = 'This is a short description of the toast message.',
  icon = true,
  showCtAs = true,
  cta1 = true,
  cta2 = true,
  cta1Label = 'CTA 1',
  cta2Label = 'CTA 2',
  onClose,
  onCta1Click,
  onCta2Click,
}: AlertProps) {
  const widthClass = position === 'Inline' ? 'w-[393px]' : 'w-full'
  const text = textColor[type]

  return (
    <div
      role="alert"
      aria-live="polite"
      className={[
        'flex items-start gap-[12px] p-[16px] rounded-[8px] overflow-hidden',
        bg[type],
        widthClass,
      ].join(' ')}
    >
      {/* Leading icon */}
      {icon && (
        <span className={['shrink-0 mt-[1px]', text].join(' ')} aria-hidden="true">
          <BellIcon />
        </span>
      )}

      {/* Content */}
      <div className="flex flex-col gap-[4px] flex-1 min-w-0">
        <p
          className={[
            'text-[14px] leading-[1.5] font-bold not-italic',
            "font-['Poppins',sans-serif]",
            text,
          ].join(' ')}
        >
          {title}
        </p>

        <p
          className={[
            'text-[14px] leading-[1.5] font-normal not-italic opacity-80',
            "font-['Poppins',sans-serif]",
            text,
          ].join(' ')}
        >
          {body}
        </p>

        {showCtAs && (cta1 || cta2) && (
          <div className="flex gap-[12px] items-center pt-[8px]">
            {cta1 && (
              <button
                type="button"
                onClick={onCta1Click}
                className={[
                  'min-h-[24px] min-w-[24px] text-[14px] leading-[20px] font-bold underline decoration-solid whitespace-nowrap',
                  "font-['Roboto',sans-serif]",
                  text,
                  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2',
                ].join(' ')}
              >
                {cta1Label}
              </button>
            )}
            {cta2 && (
              <button
                type="button"
                onClick={onCta2Click}
                className={[
                  'min-h-[24px] min-w-[24px] text-[14px] leading-[20px] font-bold underline decoration-solid whitespace-nowrap',
                  "font-['Roboto',sans-serif]",
                  text,
                  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2',
                ].join(' ')}
              >
                {cta2Label}
              </button>
            )}
          </div>
        )}
      </div>

      {/* Close button — 44×44px touch target (WCAG 2.5.5 AAA) */}
      <div className="shrink-0 flex items-center justify-center min-h-[44px] min-w-[44px]">
        <button
          type="button"
          onClick={onClose}
          aria-label="Dismiss alert"
          className={[
            'flex items-center justify-center w-[32px] h-[32px] rounded-full p-[8px]',
            text,
            'hover:bg-black/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2',
            type === 'Default' ? 'focus-visible:outline-white' : 'focus-visible:outline-current',
          ].join(' ')}
        >
          <CloseIcon />
        </button>
      </div>
    </div>
  )
}
