import type { Meta, StoryObj } from '@storybook/react'
import { CheckboxOption } from './CheckboxOption'

const meta = {
  title: 'Components/CheckboxOption',
  component: CheckboxOption,
  parameters: {
    layout: 'centered',
    docs: { page: null },
  },
  argTypes: {
    selected: {
      control: 'boolean',
      description: 'Whether the checkbox is checked',
    },
    intermediate: {
      control: 'boolean',
      description: 'Indeterminate state — shown as a dash',
    },
    destructive: {
      control: 'boolean',
      description: 'Use the destructive (error) colour palette',
    },
    disabled: {
      control: 'boolean',
      description: 'Disabled — prevents interaction',
    },
    readOnly: {
      control: 'boolean',
      description: 'Read-only — shows a muted checked state, non-interactive',
    },
    state: {
      control: 'select',
      options: ['Standard', 'Hovered', 'Pressed', 'Focused'],
      description: 'Explicit interaction state override (for documentation)',
    },
    label: {
      control: 'text',
      description: 'Label text',
    },
    onChange: { action: 'changed' },
  },
  args: {
    selected: false,
    intermediate: false,
    destructive: false,
    disabled: false,
    readOnly: false,
    state: 'Standard',
    label: 'Checkbox label',
  },
} satisfies Meta<typeof CheckboxOption>

export default meta
type Story = StoryObj<typeof meta>

// ─── Default ──────────────────────────────────────────────────────────────────

export const Default: Story = {}

// ─── Selection states ─────────────────────────────────────────────────────────

export const Unselected: Story = { args: { selected: false } }
export const Selected: Story = { args: { selected: true } }
export const Indeterminate: Story = { args: { selected: false, intermediate: true } }

// ─── Destructive variants ─────────────────────────────────────────────────────

export const DestructiveUnselected: Story = { args: { destructive: true, selected: false } }
export const DestructiveSelected: Story = { args: { destructive: true, selected: true } }
export const DestructiveIndeterminate: Story = { args: { destructive: true, intermediate: true } }

// ─── Disabled variants ───────────────────────────────────────────────────────

export const DisabledUnselected: Story = { args: { disabled: true, selected: false } }
export const DisabledSelected: Story = { args: { disabled: true, selected: true } }
export const DisabledIndeterminate: Story = { args: { disabled: true, intermediate: true } }

// ─── Read-only variants ───────────────────────────────────────────────────────

export const ReadOnlyUnselected: Story = { args: { readOnly: true, selected: false } }
export const ReadOnlySelected: Story = { args: { readOnly: true, selected: true } }
export const ReadOnlyIndeterminate: Story = { args: { readOnly: true, intermediate: true } }

// ─── Interaction states (normal) ─────────────────────────────────────────────

export const StateHovered: Story = { args: { state: 'Hovered' } }
export const StatePressed: Story = { args: { state: 'Pressed' } }
export const StateFocused: Story = { args: { state: 'Focused' } }

export const StateHoveredSelected: Story = { args: { state: 'Hovered', selected: true } }
export const StatePressedSelected: Story = { args: { state: 'Pressed', selected: true } }
export const StateFocusedSelected: Story = { args: { state: 'Focused', selected: true } }

// ─── Interaction states (destructive) ────────────────────────────────────────

export const DestructiveHovered: Story = { args: { destructive: true, state: 'Hovered' } }
export const DestructiveFocused: Story = { args: { destructive: true, state: 'Focused' } }
export const DestructiveFocusedSelected: Story = {
  args: { destructive: true, state: 'Focused', selected: true },
}

// ─── Overview: all selection states ──────────────────────────────────────────

export const AllSelectionStates: Story = {
  render: (args) => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
      <CheckboxOption {...args} selected={false} intermediate={false} label="Unselected" />
      <CheckboxOption {...args} selected={true} intermediate={false} label="Selected" />
      <CheckboxOption {...args} selected={false} intermediate={true} label="Indeterminate" />
    </div>
  ),
  args: { state: 'Standard', destructive: false, disabled: false, readOnly: false },
}

// ─── Overview: destructive + normal side by side ──────────────────────────────

export const NormalVsDestructive: Story = {
  render: (args) => (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px 40px' }}>
      {[false, true].map((destructive) => (
        <div key={String(destructive)} style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11, color: '#9ca3af', marginBottom: 8 }}>
            {destructive ? 'Destructive' : 'Normal'}
          </span>
          <CheckboxOption {...args} destructive={destructive} selected={false} label="Unselected" />
          <CheckboxOption {...args} destructive={destructive} selected={true} label="Selected" />
          <CheckboxOption {...args} destructive={destructive} intermediate label="Indeterminate" />
        </div>
      ))}
    </div>
  ),
  args: { state: 'Standard', disabled: false, readOnly: false },
}

// ─── Overview: all modifier states ───────────────────────────────────────────

export const AllModifiers: Story = {
  render: (args) => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
      <CheckboxOption {...args} selected={true} label="Default selected" />
      <CheckboxOption {...args} selected={true} state="Hovered" label="Hovered" />
      <CheckboxOption {...args} selected={true} state="Pressed" label="Pressed" />
      <CheckboxOption {...args} selected={true} state="Focused" label="Focused" />
      <CheckboxOption {...args} selected={true} disabled label="Disabled" />
      <CheckboxOption {...args} selected={true} readOnly label="Read-only" />
    </div>
  ),
  args: { destructive: false, intermediate: false },
}

// ─── Group usage example ──────────────────────────────────────────────────────

export const CheckboxGroup: Story = {
  render: () => (
    <fieldset style={{ border: 'none', padding: 0, margin: 0 }}>
      <legend
        style={{
          fontFamily: "'Poppins', sans-serif",
          fontWeight: 700,
          fontSize: 14,
          color: '#333333',
          marginBottom: 8,
        }}
      >
        Notification preferences
      </legend>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
        <CheckboxOption label="Email" selected />
        <CheckboxOption label="Push notifications" selected={false} />
        <CheckboxOption label="SMS" selected={false} />
        <CheckboxOption label="In-app" selected disabled />
      </div>
    </fieldset>
  ),
}
