import type { Meta, StoryObj } from '@storybook/react'
import { Card } from './Card'

const meta = {
  title: 'Components/Card',
  component: Card,
  parameters: {
    layout: 'centered',
    docs: { page: null },
  },
  argTypes: {
    type: {
      control: 'select',
      options: ['Elevated', 'Filled', 'Outlined'],
      description: 'Visual style of the card',
    },
    state: {
      control: 'select',
      options: [undefined, 'Default', 'Hovered', 'Focused', 'Pressed', 'Dragged'],
      description: 'Explicit interaction state override (for documentation)',
    },
    disabled: {
      control: 'boolean',
      description: 'Disable the card',
    },
    headlineText: {
      control: 'text',
      description: 'Headline (title) text',
    },
    subheadText: {
      control: 'text',
      description: 'Subhead (caption) text',
    },
    showSubhead: {
      control: 'boolean',
      description: 'Show the subhead below the headline',
    },
    showMedia: {
      control: 'boolean',
      description: 'Show the media placeholder',
    },
    onClick: { action: 'clicked' },
  },
  args: {
    type: 'Elevated',
    disabled: false,
    headlineText: 'Headline',
    subheadText: 'Subhead',
    showSubhead: true,
    showMedia: true,
  },
} satisfies Meta<typeof Card>

export default meta
type Story = StoryObj<typeof meta>

// ─── Default ──────────────────────────────────────────────────────────────────

export const Default: Story = {}

// ─── Types ───────────────────────────────────────────────────────────────────

export const Elevated: Story = { args: { type: 'Elevated' } }
export const Filled: Story = { args: { type: 'Filled' } }
export const Outlined: Story = { args: { type: 'Outlined' } }

// ─── Interaction states (Elevated) ───────────────────────────────────────────

export const ElevatedDefault: Story = { args: { type: 'Elevated', state: 'Default' } }
export const ElevatedHovered: Story = { args: { type: 'Elevated', state: 'Hovered' } }
export const ElevatedFocused: Story = { args: { type: 'Elevated', state: 'Focused' } }
export const ElevatedPressed: Story = { args: { type: 'Elevated', state: 'Pressed' } }
export const ElevatedDragged: Story = { args: { type: 'Elevated', state: 'Dragged' } }

// ─── Interaction states (Outlined) ───────────────────────────────────────────

export const OutlinedDefault: Story = { args: { type: 'Outlined', state: 'Default' } }
export const OutlinedHovered: Story = { args: { type: 'Outlined', state: 'Hovered' } }
export const OutlinedFocused: Story = { args: { type: 'Outlined', state: 'Focused' } }
export const OutlinedPressed: Story = { args: { type: 'Outlined', state: 'Pressed' } }

// ─── Disabled ────────────────────────────────────────────────────────────────

export const ElevatedDisabled: Story = { args: { type: 'Elevated', disabled: true } }
export const FilledDisabled: Story = { args: { type: 'Filled', disabled: true } }
export const OutlinedDisabled: Story = { args: { type: 'Outlined', disabled: true } }

// ─── Content combos ───────────────────────────────────────────────────────────

export const NoSubhead: Story = {
  args: { showSubhead: false },
}

export const NoMedia: Story = {
  args: { showMedia: false },
}

export const TextOnly: Story = {
  args: { showMedia: false, showSubhead: true },
}

// ─── Clickable ────────────────────────────────────────────────────────────────

export const Clickable: Story = {
  args: { type: 'Elevated', onClick: () => {} },
  parameters: {
    docs: {
      description: {
        story:
          'Pass an onClick handler to make the card interactive. It gains role="button", keyboard support (Enter/Space), and a focus-visible ring.',
      },
    },
  },
}

// ─── Custom content ───────────────────────────────────────────────────────────

export const CustomContent: Story = {
  args: {
    type: 'Outlined',
    children: (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12, width: '100%' }}>
        <div
          style={{
            width: '100%',
            height: 80,
            borderRadius: 8,
            background: 'linear-gradient(135deg, #354d97 0%, #d6dcf0 100%)',
          }}
        />
        <p
          style={{
            fontFamily: "'Poppins', sans-serif",
            fontWeight: 600,
            fontSize: 16,
            color: '#333333',
            margin: 0,
          }}
        >
          Custom Card
        </p>
        <p
          style={{
            fontFamily: "'Poppins', sans-serif",
            fontSize: 14,
            color: '#777777',
            margin: 0,
          }}
        >
          Slot in any content via the children prop.
        </p>
      </div>
    ),
  },
}

// ─── Overview: all types side by side ────────────────────────────────────────

export const AllTypes: Story = {
  render: (args) => (
    <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', alignItems: 'flex-start' }}>
      {(['Elevated', 'Filled', 'Outlined'] as const).map((type) => (
        <div key={type} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
          <Card {...args} type={type} />
          <span
            style={{
              fontFamily: "'Poppins', sans-serif",
              fontSize: 11,
              color: '#9ca3af',
            }}
          >
            {type}
          </span>
        </div>
      ))}
    </div>
  ),
  args: { headlineText: 'Headline', subheadText: 'Subhead', showSubhead: true, showMedia: true },
}

// ─── Overview: all states for one type ───────────────────────────────────────

export const AllStates: Story = {
  render: (args) => (
    <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', alignItems: 'flex-start' }}>
      {(['Default', 'Hovered', 'Focused', 'Pressed', 'Dragged'] as const).map((state) => (
        <div key={state} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
          <Card {...args} state={state} />
          <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11, color: '#9ca3af' }}>
            {state}
          </span>
        </div>
      ))}
    </div>
  ),
  args: { type: 'Elevated', headlineText: 'Headline', subheadText: 'Subhead', showSubhead: true, showMedia: true },
}

// ─── Overview: disabled states ────────────────────────────────────────────────

export const AllDisabled: Story = {
  render: (args) => (
    <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', alignItems: 'flex-start' }}>
      {(['Elevated', 'Filled', 'Outlined'] as const).map((type) => (
        <div key={type} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
          <Card {...args} type={type} disabled />
          <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11, color: '#9ca3af' }}>
            {type}
          </span>
        </div>
      ))}
    </div>
  ),
  args: { headlineText: 'Headline', subheadText: 'Subhead', showSubhead: true, showMedia: true },
}
