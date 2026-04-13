import React from 'react'

export interface AvatarProps {
  /** Content type — Image shows a photo, Icon shows a person silhouette, Text shows initials */
  type?: 'Image' | 'Icon' | 'Text'
  /** Visual size of the avatar circle */
  size?: 'Small' | 'Medium' | 'Large'
  /** Corner where the notification badge appears */
  badgeLocation?: 'Top Right' | 'Top Left' | 'Bottom Right' | 'Bottom Left'
  /** Whether to show the notification badge */
  showBadge?: boolean
  /** Count to display in the badge — Small size always shows a dot; Medium/Large show the number */
  badgeCount?: number
  /** Two-character initials (Text type only) */
  initials?: string
  /** Custom icon element (Icon type only) — defaults to a person silhouette */
  icon?: React.ReactNode
  /** URL of the user's photo (Image type only) */
  src?: string
  /** Accessible alt text for the profile image */
  alt?: string
  /** Click handler — when provided the avatar circle renders as a button */
  onClick?: () => void
}

// ─── Token maps ───────────────────────────────────────────────────────────────

/** Outer container / button diameter in px */
const avatarDiameter: Record<string, number> = { Small: 24, Medium: 44, Large: 64 }

/** Default icon/photo size inside the circle */
const iconDiameter: Record<string, number> = { Small: 16, Medium: 24, Large: 32 }

/** Initials font size */
const initialsFontSize: Record<string, number> = { Small: 12, Medium: 16, Large: 24 }

/** Initials line-height */
const initialsLineHeight: Record<string, number> = { Small: 1.67, Medium: 1.5, Large: 1.33 }

// ─── Internal helpers ─────────────────────────────────────────────────────────

/**
 * Returns the absolute-position offsets for the badge, accounting for the
 * deliberate overflow the design uses on Medium-size avatars.
 */
function badgePosition(
  size: string,
  badgeLocation: string,
): React.CSSProperties {
  const isTop = badgeLocation.startsWith('Top')
  const isRight = badgeLocation.endsWith('Right')

  if (size === 'Medium') {
    return {
      ...(isTop ? { top: 0 } : { bottom: 0 }),
      ...(isRight ? { right: -10 } : { left: -5 }),
    }
  }

  // Small and Large: flush with the corner
  return {
    ...(isTop ? { top: 0 } : { bottom: 0 }),
    ...(isRight ? { right: 0 } : { left: 0 }),
  }
}

// ─── Person icon SVG ──────────────────────────────────────────────────────────

function PersonIcon({ size }: { size: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <circle cx="12" cy="8" r="4" fill="#354d97" />
      <path d="M4 20c0-4.418 3.582-8 8-8s8 3.582 8 8" fill="#354d97" />
    </svg>
  )
}

// ─── Badge overlay ────────────────────────────────────────────────────────────

function BadgeOverlay({
  size,
  badgeLocation,
  badgeCount,
}: {
  size: string
  badgeLocation: string
  badgeCount: number
}) {
  const posStyle = badgePosition(size, badgeLocation)

  // Small → solid dot (8 × 8 px, no label)
  if (size === 'Small') {
    return (
      <span
        aria-label={`${badgeCount} notifications`}
        style={{
          position: 'absolute',
          width: 8,
          height: 8,
          borderRadius: 9999,
          backgroundColor: '#ef4444',
          pointerEvents: 'none',
          ...posStyle,
        }}
      />
    )
  }

  // Medium / Large → pill with count
  const label = badgeCount >= 100 ? '99+' : String(badgeCount)
  return (
    <span
      aria-label={`${badgeCount} notifications`}
      style={{
        position: 'absolute',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: 16,
        minWidth: 20,
        paddingLeft: 4,
        paddingRight: 4,
        borderRadius: 9999,
        backgroundColor: '#fee2e2',
        pointerEvents: 'none',
        ...posStyle,
      }}
    >
      <span
        style={{
          fontSize: 12,
          fontWeight: 700,
          fontFamily: "'Poppins', sans-serif",
          lineHeight: 1.67,
          color: '#991b1b',
          whiteSpace: 'nowrap',
        }}
      >
        {label}
      </span>
    </span>
  )
}

// ─── Avatar ───────────────────────────────────────────────────────────────────

export function Avatar({
  type = 'Image',
  size = 'Medium',
  badgeLocation = 'Bottom Right',
  showBadge = false,
  badgeCount = 9,
  initials = 'SP',
  icon,
  src,
  alt = 'Profile photo',
  onClick,
}: AvatarProps) {
  const diameter = avatarDiameter[size]
  const iconSz = iconDiameter[size]

  /** Inner content (photo / icon / text) */
  const content = (
    <>
      {type === 'Image' &&
        (src ? (
          <img
            src={src}
            alt={alt}
            style={{
              width: diameter,
              height: diameter,
              objectFit: 'cover',
              display: 'block',
              pointerEvents: 'none',
            }}
          />
        ) : (
          <PersonIcon size={iconSz} />
        ))}

      {type === 'Icon' && (icon ?? <PersonIcon size={iconSz} />)}

      {type === 'Text' && (
        <span
          style={{
            fontSize: initialsFontSize[size],
            fontWeight: 700,
            fontFamily: "'Poppins', sans-serif",
            lineHeight: initialsLineHeight[size],
            color: '#354d97',
            textAlign: 'center',
            whiteSpace: 'nowrap',
            userSelect: 'none',
          }}
        >
          {initials}
        </span>
      )}
    </>
  )

  /** Circle element — button when interactive, div otherwise */
  const circleStyle: React.CSSProperties = {
    width: diameter,
    height: diameter,
    borderRadius: 9999,
    overflow: 'hidden',
    // Image type with an explicit src fills the circle completely (no bg needed).
    // Image type without src shows the icon on a transparent bg.
    // Icon / Text types always use the primary-light background.
    backgroundColor: type !== 'Image' ? '#d6dcf0' : type === 'Image' && !src ? '#e5e7eb' : undefined,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  }

  const circle = onClick ? (
    <button
      onClick={onClick}
      aria-label="Open profile"
      style={{
        ...circleStyle,
        border: 'none',
        cursor: 'pointer',
        padding: 0,
      }}
      className="focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#354d97]"
    >
      {content}
    </button>
  ) : (
    <div style={circleStyle}>{content}</div>
  )

  return (
    // Outer wrapper provides the positioning context for the badge overlay.
    // It intentionally does NOT clip overflow so the badge can hang off the edge.
    <div
      style={{
        position: 'relative',
        width: diameter,
        height: diameter,
        display: 'inline-flex',
        flexShrink: 0,
      }}
    >
      {circle}
      {showBadge && (
        <BadgeOverlay
          size={size}
          badgeLocation={badgeLocation}
          badgeCount={badgeCount}
        />
      )}
    </div>
  )
}
