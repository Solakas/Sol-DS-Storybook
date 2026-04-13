import type { Meta, StoryObj } from '@storybook/react'
import { Badge } from './Badge'

const meta = {
  title: 'Components/Badge',
  component: Badge,
  parameters: {
    layout: 'centered',
    docs: { page: null },
  },
  argTypes: {
    type: {
      control: 'select',
      options: ['Number', 'Dot', 'Icon'],
      description: 'Visual type of the badge',
    },
    color: {
      control: 'select',
      options: ['Primary', 'Neutral', 'Error', 'Warning', 'Success', 'Info'],
      description: 'Colour variant',
    },
    size: {
      control: 'select',
      options: ['Small', 'Medium', 'Large'],
      description: 'Size tier',
    },
    label: {
      control: 'text',
      description: 'Label text (Number type only)',
    },
  },
  args: {
    type: 'Number',
    color: 'Primary',
    size: 'Medium',
    label: '9',
  },
} satisfies Meta<typeof Badge>

export default meta
type Story = StoryObj<typeof meta>

// ─── Default ──────────────────────────────────────────────────────────────────

export const Default: Story = {}

// ─── Number variants ─────────────────────────────────────────────────────────

export const NumberPrimary: Story = { args: { type: 'Number', color: 'Primary', label: '9' } }
export const NumberNeutral: Story = { args: { type: 'Number', color: 'Neutral', label: '9' } }
export const NumberError: Story = { args: { type: 'Number', color: 'Error', label: '9' } }
export const NumberWarning: Story = { args: { type: 'Number', color: 'Warning', label: '9' } }
export const NumberSuccess: Story = { args: { type: 'Number', color: 'Success', label: '9' } }
export const NumberInfo: Story = { args: { type: 'Number', color: 'Info', label: '9' } }

// ─── Dot variants ─────────────────────────────────────────────────────────────

export const DotPrimary: Story = { args: { type: 'Dot', color: 'Primary' } }
export const DotNeutral: Story = { args: { type: 'Dot', color: 'Neutral' } }
export const DotError: Story = { args: { type: 'Dot', color: 'Error' } }
export const DotWarning: Story = { args: { type: 'Dot', color: 'Warning' } }
export const DotSuccess: Story = { args: { type: 'Dot', color: 'Success' } }
export const DotInfo: Story = { args: { type: 'Dot', color: 'Info' } }

// ─── Icon variants ────────────────────────────────────────────────────────────

export const IconPrimary: Story = { args: { type: 'Icon', color: 'Primary' } }
export const IconNeutral: Story = { args: { type: 'Icon', color: 'Neutral' } }
export const IconError: Story = { args: { type: 'Icon', color: 'Error' } }
export const IconWarning: Story = { args: { type: 'Icon', color: 'Warning' } }
export const IconSuccess: Story = { args: { type: 'Icon', color: 'Success' } }
export const IconInfo: Story = { args: { type: 'Icon', color: 'Info' } }

// ─── Sizes ────────────────────────────────────────────────────────────────────

export const NumberSmall: Story = { args: { type: 'Number', size: 'Small', label: '9' } }
export const NumberMedium: Story = { args: { type: 'Number', size: 'Medium', label: '9' } }
export const NumberLarge: Story = { args: { type: 'Number', size: 'Large', label: '9' } }

export const DotSmall: Story = { args: { type: 'Dot', size: 'Small' } }
export const DotMedium: Story = { args: { type: 'Dot', size: 'Medium' } }
export const DotLarge: Story = { args: { type: 'Dot', size: 'Large' } }

export const IconSmall: Story = { args: { type: 'Icon', size: 'Small' } }
export const IconMedium: Story = { args: { type: 'Icon', size: 'Medium' } }
export const IconLarge: Story = { args: { type: 'Icon', size: 'Large' } }

// ─── Overview ─────────────────────────────────────────────────────────────────

export const AllNumberColors: Story = {
  render: (args) => (
    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
      {(['Primary', 'Neutral', 'Error', 'Warning', 'Success', 'Info'] as const).map((color) => (
        <Badge key={color} {...args} type="Number" color={color} label="9" />
      ))}
    </div>
  ),
  args: { size: 'Medium' },
}

export const AllDotColors: Story = {
  render: (args) => (
    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
      {(['Primary', 'Neutral', 'Error', 'Warning', 'Success', 'Info'] as const).map((color) => (
        <Badge key={color} {...args} type="Dot" color={color} />
      ))}
    </div>
  ),
  args: { size: 'Medium' },
}

export const AllIconColors: Story = {
  render: (args) => (
    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
      {(['Primary', 'Neutral', 'Error', 'Warning', 'Success', 'Info'] as const).map((color) => (
        <Badge key={color} {...args} type="Icon" color={color} />
      ))}
    </div>
  ),
  args: { size: 'Medium' },
}

export const AllTypes: Story = {
  render: (args) => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      {(['Small', 'Medium', 'Large'] as const).map((size) => (
        <div key={size} style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
          <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11, color: '#9ca3af', width: 52 }}>{size}</span>
          <Badge {...args} type="Number" size={size} label="9" />
          <Badge {...args} type="Dot" size={size} />
          <Badge {...args} type="Icon" size={size} />
        </div>
      ))}
    </div>
  ),
  args: { color: 'Primary' },
}

export const LongLabel: Story = {
  args: { type: 'Number', color: 'Error', size: 'Medium', label: '99+' },
}
