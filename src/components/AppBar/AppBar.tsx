import React from 'react'

export interface AppBarProps {
  /** Visual variant */
  type?: 'Main View' | 'Page View'
  /** Height tier */
  size?: 'Small' | 'Medium' | 'Large'
  /** Primary headline (Page View) */
  headline?: string
  /** Subtitle below headline (Page View) */
  subtitle?: string
  /** Show subtitle */
  showSubtitle?: boolean
  /** Badge count on avatar (0 = hidden) */
  badgeCount?: number
  onMenuClick?: () => void
  onSearchClick?: () => void
  onBackClick?: () => void
  onMoreClick?: () => void
  onAvatarClick?: () => void
}

// ─── Icons (all inline SVG, no expiring Figma URLs) ──────────────────────────

function MenuIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" focusable="false">
      <line x1="2" y1="4"  x2="14" y2="4"  stroke="#333" strokeWidth="1.5" strokeLinecap="round"/>
      <line x1="2" y1="8"  x2="14" y2="8"  stroke="#333" strokeWidth="1.5" strokeLinecap="round"/>
      <line x1="2" y1="12" x2="14" y2="12" stroke="#333" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  )
}

function SearchIcon({ large }: { large?: boolean }) {
  const s = large ? 24 : 16
  const r = large ? 6.5 : 4.5
  const cx = large ? 10.5 : 7
  const lx = large ? 15.5 : 10.5
  const le = large ? 21 : 14
  return (
    <svg width={s} height={s} viewBox={`0 0 ${s} ${s}`} fill="none" aria-hidden="true" focusable="false">
      <circle cx={cx} cy={cx} r={r} stroke="#777" strokeWidth="1.5"/>
      <line x1={lx} y1={lx} x2={le} y2={le} stroke="#777" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  )
}

function MicIcon({ large }: { large?: boolean }) {
  if (large) return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
      <rect x="8" y="2" width="8" height="11" rx="4" stroke="#777" strokeWidth="1.5"/>
      <path d="M4.5 12.5C4.5 16.642 7.858 20 12 20s7.5-3.358 7.5-7.5" stroke="#777" strokeWidth="1.5" strokeLinecap="round"/>
      <line x1="12" y1="20" x2="12" y2="23" stroke="#777" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  )
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" focusable="false">
      <rect x="5.5" y="1.5" width="5" height="7" rx="2.5" stroke="#777" strokeWidth="1.5"/>
      <path d="M3 8.5C3 11.261 5.239 13.5 8 13.5s5-2.239 5-5" stroke="#777" strokeWidth="1.5" strokeLinecap="round"/>
      <line x1="8" y1="13.5" x2="8" y2="15.5" stroke="#777" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  )
}

function BackIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" focusable="false">
      <path d="M10 3L5 8l5 5" stroke="#354d97" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  )
}

function MoreIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" focusable="false">
      <circle cx="8" cy="3.5"  r="1.5" fill="#333"/>
      <circle cx="8" cy="8"    r="1.5" fill="#333"/>
      <circle cx="8" cy="12.5" r="1.5" fill="#333"/>
    </svg>
  )
}

// ─── Icon button (32px visual / 44px touch target) ────────────────────────────

function IconBtn({ onClick, label, children }: { onClick?: () => void; label: string; children: React.ReactNode }) {
  return (
    <div style={{ flexShrink: 0, width: 44, height: 44, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <button
        onClick={onClick}
        aria-label={label}
        style={{ width: 32, height: 32, borderRadius: '50%', border: 'none', background: 'transparent', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 0 }}
        className="focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#354d97]"
      >
        {children}
      </button>
    </div>
  )
}

// ─── Search pill ──────────────────────────────────────────────────────────────
// Figma: outer div flex-1 h-[44/56]px overflow-clip; inner pill bg-#f9f9f9 rounded-full

function SearchBar({ large, onClick }: { large?: boolean; onClick?: () => void }) {
  const h = large ? 56 : 44
  const iconSize = large ? 24 : 16
  return (
    <div style={{ flex: 1, height: h, overflow: 'hidden', minWidth: 0 }}>
      <button
        onClick={onClick}
        aria-label="Open search"
        style={{
          width: '100%', height: '100%',
          display: 'flex', alignItems: 'center', gap: 8,
          padding: '0 16px', borderRadius: 9999,
          backgroundColor: '#f9f9f9', border: 'none', cursor: 'pointer',
          boxSizing: 'border-box',
        }}
        className="focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#354d97]"
      >
        <span style={{ flexShrink: 0, width: iconSize, height: iconSize, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <SearchIcon large={large} />
        </span>
        <span style={{ flex: 1, textAlign: 'left', fontSize: 16, lineHeight: 1.5, color: '#777777', fontFamily: "'Poppins', sans-serif", fontWeight: 400, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
          Search
        </span>
        <span style={{ flexShrink: 0, width: iconSize, height: iconSize, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <MicIcon large={large} />
        </span>
      </button>
    </div>
  )
}

// ─── Avatar (44×44 circle, badge at bottom-left of the 44px container) ────────

function Avatar({ badgeCount, onClick }: { badgeCount?: number; onClick?: () => void }) {
  return (
    // All layout via inline style — guarantees `position:relative` scoping regardless of Tailwind JIT
    <div style={{ position: 'relative', width: 44, height: 44, flexShrink: 0 }}>
      <button
        onClick={onClick}
        aria-label="Open account menu"
        style={{
          width: 44,
          height: 44,
          borderRadius: '50%',
          overflow: 'hidden',
          backgroundColor: '#d6dcf0',
          border: 'none',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 0,
        }}
        className="focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#354d97]"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
          <circle cx="12" cy="8" r="4" fill="#354d97"/>
          <path d="M4 20c0-4.418 3.582-8 8-8s8 3.582 8 8" fill="#354d97"/>
        </svg>
      </button>

      {/* Badge — bottom-left of the 44px circle, via inline style only */}
      {badgeCount != null && badgeCount > 0 && (
        <div
          aria-label={`${badgeCount} notifications`}
          style={{
            position: 'absolute',
            bottom: -3,
            left: -5,
            minHeight: 16,
            minWidth: 20,
            paddingLeft: 4,
            paddingRight: 4,
            borderRadius: 9999,
            backgroundColor: '#fee2e2',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            pointerEvents: 'none',
          }}
        >
          <span style={{ fontSize: 12, fontWeight: 700, color: '#991b1b', fontFamily: "'Poppins', sans-serif", lineHeight: 1, whiteSpace: 'nowrap' }}>
            {badgeCount}
          </span>
        </div>
      )}
    </div>
  )
}

// ─── Bottom border (matches Figma: absolute, 1px, full width) ─────────────────

function BottomBorder() {
  return <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 1, backgroundColor: '#e5e5e5' }} />
}

// ─── Main View variants ───────────────────────────────────────────────────────

function MainViewSmall({ onMenuClick, onSearchClick, onAvatarClick, badgeCount }: AppBarProps) {
  return (
    <div style={{ position: 'relative', width: '100%', height: 64, backgroundColor: '#fff', display: 'flex', alignItems: 'center', gap: 4, padding: '0 4px', boxSizing: 'border-box' }}>
      <IconBtn onClick={onMenuClick} label="Open menu"><MenuIcon /></IconBtn>
      <SearchBar onClick={onSearchClick} />
      <Avatar badgeCount={badgeCount} onClick={onAvatarClick} />
      <BottomBorder />
    </div>
  )
}

function MainViewMedium({ onMenuClick, onSearchClick, onAvatarClick, badgeCount }: AppBarProps) {
  return (
    <div style={{ position: 'relative', width: '100%', height: 112, backgroundColor: '#fff', display: 'flex', flexDirection: 'column', alignItems: 'flex-start', boxSizing: 'border-box' }}>
      {/* nav-row */}
      <div style={{ width: '100%', height: 56, display: 'flex', alignItems: 'center', gap: 4, padding: '0 4px', flexShrink: 0, boxSizing: 'border-box' }}>
        <IconBtn onClick={onMenuClick} label="Open menu"><MenuIcon /></IconBtn>
        <div style={{ flex: 1 }} />
        <Avatar badgeCount={badgeCount} onClick={onAvatarClick} />
      </div>
      {/* search-row */}
      <div style={{ width: '100%', height: 56, display: 'flex', alignItems: 'center', padding: '0 16px', flexShrink: 0, boxSizing: 'border-box' }}>
        <SearchBar onClick={onSearchClick} />
      </div>
      <BottomBorder />
    </div>
  )
}

function MainViewLarge({ onMenuClick, onSearchClick, onAvatarClick, badgeCount }: AppBarProps) {
  return (
    <div style={{ position: 'relative', width: '100%', height: 152, backgroundColor: '#fff', display: 'flex', flexDirection: 'column', alignItems: 'flex-start', boxSizing: 'border-box' }}>
      {/* nav-row */}
      <div style={{ width: '100%', height: 56, display: 'flex', alignItems: 'center', gap: 4, padding: '0 4px', flexShrink: 0, boxSizing: 'border-box' }}>
        <IconBtn onClick={onMenuClick} label="Open menu"><MenuIcon /></IconBtn>
        <div style={{ flex: 1 }} />
        <Avatar badgeCount={badgeCount} onClick={onAvatarClick} />
      </div>
      {/* search-row: h-96px py-20px → pill is 56px */}
      <div style={{ width: '100%', height: 96, display: 'flex', alignItems: 'center', padding: '20px 16px', flexShrink: 0, boxSizing: 'border-box' }}>
        <SearchBar large onClick={onSearchClick} />
      </div>
      <BottomBorder />
    </div>
  )
}

// ─── Page View variants ───────────────────────────────────────────────────────

function PageViewSmall({ headline, subtitle, showSubtitle, onBackClick, onMoreClick }: AppBarProps) {
  return (
    <div style={{ position: 'relative', width: '100%', height: 64, backgroundColor: '#fff', display: 'flex', alignItems: 'center', gap: 4, padding: '0 4px', boxSizing: 'border-box' }}>
      <IconBtn onClick={onBackClick} label="Go back"><BackIcon /></IconBtn>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 4, justifyContent: 'center', overflow: 'hidden', minWidth: 0 }}>
        <p style={{ fontSize: 16, fontWeight: 600, color: '#333', fontFamily: "'Poppins', sans-serif", lineHeight: 1.5, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', margin: 0 }}>
          {headline}
        </p>
        {showSubtitle && subtitle && (
          <p style={{ fontSize: 14, fontWeight: 400, color: '#777', fontFamily: "'Poppins', sans-serif", lineHeight: 1.5, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', margin: 0 }}>
            {subtitle}
          </p>
        )}
      </div>
      <IconBtn onClick={onMoreClick} label="More options"><MoreIcon /></IconBtn>
      <BottomBorder />
    </div>
  )
}

function PageViewMedium({ headline, subtitle, showSubtitle, onBackClick, onMoreClick }: AppBarProps) {
  return (
    <div style={{ position: 'relative', width: '100%', backgroundColor: '#fff', display: 'flex', flexDirection: 'column', alignItems: 'flex-start', boxSizing: 'border-box' }}>
      {/* nav-row */}
      <div style={{ width: '100%', height: 56, display: 'flex', alignItems: 'center', gap: 4, padding: '0 4px', flexShrink: 0, boxSizing: 'border-box' }}>
        <IconBtn onClick={onBackClick} label="Go back"><BackIcon /></IconBtn>
        <div style={{ flex: 1 }} />
        <IconBtn onClick={onMoreClick} label="More options"><MoreIcon /></IconBtn>
      </div>
      {/* title-area */}
      <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 4, alignItems: 'flex-start', justifyContent: 'flex-end', padding: '0 16px 8px', flexShrink: 0, boxSizing: 'border-box' }}>
        <p style={{ fontSize: 20, fontWeight: 700, color: '#333', fontFamily: "'Poppins', sans-serif", lineHeight: 1.4 }}>
          {headline}
        </p>
        {showSubtitle && subtitle && (
          <p style={{ fontSize: 14, fontWeight: 400, color: '#777', fontFamily: "'Poppins', sans-serif", lineHeight: 1.5 }}>
            {subtitle}
          </p>
        )}
      </div>
      <BottomBorder />
    </div>
  )
}

function PageViewLarge({ headline, subtitle, showSubtitle, onBackClick, onMoreClick }: AppBarProps) {
  return (
    <div style={{ position: 'relative', width: '100%', height: 152, backgroundColor: '#fff', display: 'flex', flexDirection: 'column', alignItems: 'flex-start', boxSizing: 'border-box' }}>
      {/* nav-row */}
      <div style={{ width: '100%', height: 56, display: 'flex', alignItems: 'center', gap: 4, padding: '0 4px', flexShrink: 0, boxSizing: 'border-box' }}>
        <IconBtn onClick={onBackClick} label="Go back"><BackIcon /></IconBtn>
        <div style={{ flex: 1 }} />
        <IconBtn onClick={onMoreClick} label="More options"><MoreIcon /></IconBtn>
      </div>
      {/* title-area: h-96px, justify-end, pb-16px */}
      <div style={{ width: '100%', height: 96, display: 'flex', flexDirection: 'column', gap: 4, alignItems: 'flex-start', justifyContent: 'flex-end', padding: '0 16px 16px', flexShrink: 0, boxSizing: 'border-box' }}>
        <p style={{ fontSize: 24, fontWeight: 700, color: '#333', fontFamily: "'Poppins', sans-serif", lineHeight: 1.33 }}>
          {headline}
        </p>
        {showSubtitle && subtitle && (
          <p style={{ fontSize: 16, fontWeight: 400, color: '#777', fontFamily: "'Poppins', sans-serif", lineHeight: 1.5 }}>
            {subtitle}
          </p>
        )}
      </div>
      <BottomBorder />
    </div>
  )
}

// ─── Public export ────────────────────────────────────────────────────────────

export function AppBar(props: AppBarProps) {
  const { type = 'Main View', size = 'Small' } = props
  if (type === 'Main View') {
    if (size === 'Medium') return <MainViewMedium {...props} />
    if (size === 'Large')  return <MainViewLarge  {...props} />
    return <MainViewSmall {...props} />
  }
  if (size === 'Medium') return <PageViewMedium {...props} />
  if (size === 'Large')  return <PageViewLarge  {...props} />
  return <PageViewSmall {...props} />
}
