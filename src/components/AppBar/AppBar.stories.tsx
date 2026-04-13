import type { Meta, StoryObj } from '@storybook/react'
import { AppBar } from './AppBar'

const meta = {
  title: 'Components/AppBar',
  component: AppBar,
  parameters: {
    layout: 'fullscreen',
    docs: { page: null },
  },
  argTypes: {
    type: {
      control: 'select',
      options: ['Main View', 'Page View'],
      description: 'Visual variant of the app bar',
    },
    size: {
      control: 'select',
      options: ['Small', 'Medium', 'Large'],
      description: 'Height tier',
    },
    headline: {
      control: 'text',
      description: 'Primary title text (Page View only)',
    },
    subtitle: {
      control: 'text',
      description: 'Secondary subtitle text (Page View only)',
    },
    showSubtitle: {
      control: 'boolean',
      description: 'Toggle subtitle visibility',
    },
    avatarSrc: {
      control: 'text',
      description: 'Avatar image URL (Main View only)',
    },
    badgeCount: {
      control: 'number',
      description: 'Notification count on avatar badge (0 hides badge)',
    },
    onMenuClick: { action: 'menu clicked' },
    onSearchClick: { action: 'search clicked' },
    onBackClick: { action: 'back clicked' },
    onMoreClick: { action: 'more clicked' },
    onAvatarClick: { action: 'avatar clicked' },
  },
  args: {
    type: 'Main View',
    size: 'Small',
    headline: 'Page title',
    subtitle: 'Subtitle text',
    showSubtitle: true,
    badgeCount: 3,
  },
} satisfies Meta<typeof AppBar>

export default meta
type Story = StoryObj<typeof meta>

// ─── Main View ───────────────────────────────────────────────────────────────

export const Default: Story = {
  args: {
    type: 'Main View',
    size: 'Small',
  },
}

export const MainViewSmall: Story = {
  args: {
    type: 'Main View',
    size: 'Small',
  },
}

export const MainViewMedium: Story = {
  args: {
    type: 'Main View',
    size: 'Medium',
  },
}

export const MainViewLarge: Story = {
  args: {
    type: 'Main View',
    size: 'Large',
  },
}

// ─── Page View ────────────────────────────────────────────────────────────────

export const PageViewSmall: Story = {
  args: {
    type: 'Page View',
    size: 'Small',
    headline: 'Page title',
    subtitle: 'Subtitle text',
    showSubtitle: true,
  },
}

export const PageViewMedium: Story = {
  args: {
    type: 'Page View',
    size: 'Medium',
    headline: 'Page title',
    subtitle: 'Subtitle text',
    showSubtitle: true,
  },
}

export const PageViewLarge: Story = {
  args: {
    type: 'Page View',
    size: 'Large',
    headline: 'Page title',
    subtitle: 'Subtitle text',
    showSubtitle: true,
  },
}

// ─── Variants ─────────────────────────────────────────────────────────────────

export const NoBadge: Story = {
  args: {
    type: 'Main View',
    size: 'Small',
    badgeCount: 0,
  },
}

export const NoSubtitle: Story = {
  args: {
    type: 'Page View',
    size: 'Medium',
    headline: 'Page title',
    showSubtitle: false,
  },
}

// ─── Overview stories ─────────────────────────────────────────────────────────

export const AllMainViews: Story = {
  render: (args) => (
    <div className="flex flex-col gap-[1px] bg-[#e5e5e5]">
      {(['Small', 'Medium', 'Large'] as const).map((size) => (
        <AppBar key={size} {...args} type="Main View" size={size} />
      ))}
    </div>
  ),
  args: {
    badgeCount: 3,
  },
}

export const AllPageViews: Story = {
  render: (args) => (
    <div className="flex flex-col gap-[1px] bg-[#e5e5e5]">
      {(['Small', 'Medium', 'Large'] as const).map((size) => (
        <AppBar key={size} {...args} type="Page View" size={size} headline="Page title" subtitle="Subtitle" showSubtitle />
      ))}
    </div>
  ),
}
