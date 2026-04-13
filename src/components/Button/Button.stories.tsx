import type { Meta, StoryObj } from '@storybook/react'
import { Button } from './Button'

const meta = {
  title: 'Components/Button',
  component: Button,
  parameters: {
    layout: 'centered',
    docs: { page: null },
  },
  argTypes: {
    variant: {
      control: 'select',
      options: ['primary', 'outline', 'ghost', 'tonal'],
      description: 'Visual style of the button',
    },
    size: {
      control: 'select',
      options: ['small', 'medium', 'large'],
      description: 'Size tier',
    },
    destructive: {
      control: 'boolean',
      description: 'Switch to the destructive (error) colour palette',
    },
    disabled: {
      control: 'boolean',
      description: 'Disable interaction',
    },
    label: {
      control: 'text',
      description: 'Button label text',
    },
    showLeftIcon: {
      control: 'boolean',
      description: 'Show the leading icon',
    },
    showRightIcon: {
      control: 'boolean',
      description: 'Show the trailing icon',
    },
    fullWidth: {
      control: 'boolean',
      description: 'Stretch to fill the container',
    },
    onClick: { action: 'clicked' },
  },
  args: {
    variant: 'primary',
    size: 'medium',
    destructive: false,
    disabled: false,
    label: 'Button',
    showLeftIcon: true,
    showRightIcon: true,
    fullWidth: false,
  },
} satisfies Meta<typeof Button>

export default meta
type Story = StoryObj<typeof meta>

// ─── Default ──────────────────────────────────────────────────────────────────

export const Default: Story = {}

// ─── Variants ────────────────────────────────────────────────────────────────

export const Primary: Story = { args: { variant: 'primary' } }
export const Outline: Story = { args: { variant: 'outline' } }
export const Ghost: Story = { args: { variant: 'ghost' } }
export const Tonal: Story = { args: { variant: 'tonal' } }

// ─── Destructive variants ─────────────────────────────────────────────────────

export const PrimaryDestructive: Story = {
  args: { variant: 'primary', destructive: true },
}
export const OutlineDestructive: Story = {
  args: { variant: 'outline', destructive: true },
}
export const GhostDestructive: Story = {
  args: { variant: 'ghost', destructive: true },
}
export const TonalDestructive: Story = {
  args: { variant: 'tonal', destructive: true },
}

// ─── Sizes ───────────────────────────────────────────────────────────────────

export const Small: Story = { args: { size: 'small' } }
export const Medium: Story = { args: { size: 'medium' } }
export const Large: Story = { args: { size: 'large' } }

// ─── Disabled ────────────────────────────────────────────────────────────────

export const Disabled: Story = { args: { disabled: true } }
export const DisabledDestructive: Story = {
  args: { disabled: true, destructive: true },
}

// ─── Icon combinations ────────────────────────────────────────────────────────

export const LabelOnly: Story = {
  args: { showLeftIcon: false, showRightIcon: false },
}
export const LeftIconOnly: Story = {
  args: { showLeftIcon: true, showRightIcon: false },
}
export const RightIconOnly: Story = {
  args: { showLeftIcon: false, showRightIcon: true },
}
export const BothIcons: Story = {
  args: { showLeftIcon: true, showRightIcon: true },
}

// ─── Full width ───────────────────────────────────────────────────────────────

export const FullWidth: Story = {
  args: { fullWidth: true },
  parameters: { layout: 'padded' },
  decorators: [
    (Story) => (
      <div style={{ width: 360 }}>
        <Story />
      </div>
    ),
  ],
}

// ─── Overview: all variants ───────────────────────────────────────────────────

export const AllVariants: Story = {
  render: (args) => (
    <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
      {(['primary', 'outline', 'ghost', 'tonal'] as const).map((variant) => (
        <Button key={variant} {...args} variant={variant} />
      ))}
    </div>
  ),
  args: { size: 'medium', showLeftIcon: true, showRightIcon: true },
}

// ─── Overview: all destructive variants ──────────────────────────────────────

export const AllDestructive: Story = {
  render: (args) => (
    <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
      {(['primary', 'outline', 'ghost', 'tonal'] as const).map((variant) => (
        <Button key={variant} {...args} variant={variant} destructive />
      ))}
    </div>
  ),
  args: { size: 'medium', showLeftIcon: true, showRightIcon: true },
}

// ─── Overview: all sizes ──────────────────────────────────────────────────────

export const AllSizes: Story = {
  render: (args) => (
    <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
      {(['small', 'medium', 'large'] as const).map((size) => (
        <Button key={size} {...args} size={size} label={size.charAt(0).toUpperCase() + size.slice(1)} />
      ))}
    </div>
  ),
  args: { variant: 'primary', showLeftIcon: true, showRightIcon: true },
}

// ─── Overview: disabled states ────────────────────────────────────────────────

export const AllDisabled: Story = {
  render: (args) => (
    <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
      {(['primary', 'outline', 'ghost', 'tonal'] as const).map((variant) => (
        <Button key={variant} {...args} variant={variant} disabled />
      ))}
    </div>
  ),
  args: { size: 'medium', showLeftIcon: true, showRightIcon: true },
}
