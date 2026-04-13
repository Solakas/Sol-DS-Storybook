import type { Meta, StoryObj } from '@storybook/react'
import { Avatar } from './Avatar'

// Simple SVG data-URI used as a placeholder photo — no network dependency
const PLACEHOLDER_SRC =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' fill='%231f2937'/%3E%3Ccircle cx='32' cy='24' r='12' fill='%239ca3af'/%3E%3Cpath d='M12 64c0-11.046 8.954-20 20-20s20 8.954 20 20' fill='%239ca3af'/%3E%3C/svg%3E"

const meta = {
  title: 'Components/Avatar',
  component: Avatar,
  parameters: {
    layout: 'centered',
    docs: { page: null },
  },
  argTypes: {
    type: {
      control: 'select',
      options: ['Image', 'Icon', 'Text'],
      description: 'Content type of the avatar',
    },
    size: {
      control: 'select',
      options: ['Small', 'Medium', 'Large'],
      description: 'Visual size',
    },
    badgeLocation: {
      control: 'select',
      options: ['Top Right', 'Top Left', 'Bottom Right', 'Bottom Left'],
      description: 'Corner where the notification badge appears',
    },
    showBadge: {
      control: 'boolean',
      description: 'Whether to show the notification badge',
    },
    badgeCount: {
      control: 'number',
      description: 'Notification count (Small shows a dot, Medium/Large show the number)',
    },
    initials: {
      control: 'text',
      description: 'Two-character initials (Text type only)',
    },
    src: {
      control: 'text',
      description: 'Photo URL (Image type only)',
    },
    alt: {
      control: 'text',
      description: 'Accessible alt text for the photo',
    },
    onClick: { action: 'clicked' },
  },
  args: {
    type: 'Image',
    size: 'Medium',
    badgeLocation: 'Bottom Right',
    showBadge: true,
    badgeCount: 9,
    initials: 'SP',
    src: PLACEHOLDER_SRC,
    alt: 'Profile photo',
  },
} satisfies Meta<typeof Avatar>

export default meta
type Story = StoryObj<typeof meta>

// ─── Default ──────────────────────────────────────────────────────────────────

export const Default: Story = {}

// ─── Types ───────────────────────────────────────────────────────────────────

export const TypeImage: Story = {
  args: { type: 'Image', size: 'Large', src: PLACEHOLDER_SRC, showBadge: true },
}

export const TypeIcon: Story = {
  args: { type: 'Icon', size: 'Large', showBadge: true },
}

export const TypeText: Story = {
  args: { type: 'Text', size: 'Large', initials: 'SP', showBadge: true },
}

// ─── Sizes ───────────────────────────────────────────────────────────────────

export const SizeSmall: Story = {
  args: { size: 'Small', showBadge: true },
  parameters: { docs: { description: { story: 'Small (24 px) — badge renders as a solid dot (no number).' } } },
}

export const SizeMedium: Story = {
  args: { size: 'Medium', showBadge: true },
}

export const SizeLarge: Story = {
  args: { size: 'Large', showBadge: true },
}

// ─── Badge locations ──────────────────────────────────────────────────────────

export const BadgeBottomRight: Story = {
  args: { size: 'Large', showBadge: true, badgeLocation: 'Bottom Right' },
}

export const BadgeBottomLeft: Story = {
  args: { size: 'Large', showBadge: true, badgeLocation: 'Bottom Left' },
}

export const BadgeTopRight: Story = {
  args: { size: 'Large', showBadge: true, badgeLocation: 'Top Right' },
}

export const BadgeTopLeft: Story = {
  args: { size: 'Large', showBadge: true, badgeLocation: 'Top Left' },
}

// ─── No badge ─────────────────────────────────────────────────────────────────

export const NoBadge: Story = {
  args: { showBadge: false },
}

// ─── Clickable ────────────────────────────────────────────────────────────────

export const Clickable: Story = {
  args: { size: 'Large', showBadge: true, onClick: () => {} },
  parameters: {
    docs: {
      description: { story: 'Pass an onClick handler to render the circle as a <button> with a focus-visible outline.' },
    },
  },
}

// ─── High count ───────────────────────────────────────────────────────────────

export const HighBadgeCount: Story = {
  args: { size: 'Large', showBadge: true, badgeCount: 100 },
  parameters: {
    docs: { description: { story: 'Counts ≥ 100 are capped and displayed as "99+".' } },
  },
}

// ─── Overview: all types ──────────────────────────────────────────────────────

export const AllTypes: Story = {
  render: (args) => (
    <div style={{ display: 'flex', gap: 24, alignItems: 'center' }}>
      {(['Image', 'Icon', 'Text'] as const).map((type) => (
        <div key={type} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
          <Avatar
            {...args}
            type={type}
            size="Large"
            showBadge
            src={type === 'Image' ? PLACEHOLDER_SRC : undefined}
          />
          <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11, color: '#9ca3af' }}>{type}</span>
        </div>
      ))}
    </div>
  ),
  args: { badgeLocation: 'Bottom Right', badgeCount: 9, initials: 'SP' },
}

// ─── Overview: all sizes ──────────────────────────────────────────────────────

export const AllSizes: Story = {
  render: (args) => (
    <div style={{ display: 'flex', gap: 24, alignItems: 'center' }}>
      {(['Small', 'Medium', 'Large'] as const).map((size) => (
        <div key={size} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
          <Avatar
            {...args}
            size={size}
            showBadge
            badgeLocation="Bottom Right"
          />
          <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11, color: '#9ca3af' }}>{size}</span>
        </div>
      ))}
    </div>
  ),
  args: { type: 'Icon', badgeCount: 9 },
}

// ─── Overview: all badge locations ───────────────────────────────────────────

export const AllBadgeLocations: Story = {
  render: (args) => (
    <div style={{ display: 'flex', gap: 32, alignItems: 'center' }}>
      {(['Top Left', 'Top Right', 'Bottom Left', 'Bottom Right'] as const).map((loc) => (
        <div key={loc} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
          <Avatar
            {...args}
            size="Large"
            showBadge
            badgeLocation={loc}
          />
          <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11, color: '#9ca3af', textAlign: 'center' }}>{loc}</span>
        </div>
      ))}
    </div>
  ),
  args: { type: 'Icon', badgeCount: 9 },
}
