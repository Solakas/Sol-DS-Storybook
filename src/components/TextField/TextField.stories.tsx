import type { Meta, StoryObj } from '@storybook/react'
import { TextField } from './TextField'

const meta = {
  title: 'Components/TextField',
  component: TextField,
  parameters: {
    layout: 'padded',
    docs: { page: null },
  },
  argTypes: {
    label: { control: 'text' },
    placeholder: { control: 'text' },
    value: { control: 'text' },
    helperText: { control: 'text' },
    prefix: { control: 'text' },
    suffix: { control: 'text' },
    size: {
      control: 'select',
      options: ['large', 'small'],
    },
    state: {
      control: 'select',
      options: ['default', 'hover', 'focused'],
    },
    disabled: { control: 'boolean' },
    readOnly: { control: 'boolean' },
    destructive: { control: 'boolean' },
    showLeadingIcon: { control: 'boolean' },
    showTrailingIcon: { control: 'boolean' },
    showHelperText: { control: 'boolean' },
    showPrefix: { control: 'boolean' },
    showSuffix: { control: 'boolean' },
  },
  args: {
    label: 'Label',
    placeholder: 'Placeholder',
    size: 'large',
    state: 'default',
    disabled: false,
    readOnly: false,
    destructive: false,
    showLeadingIcon: true,
    showTrailingIcon: true,
    showHelperText: true,
    helperText: 'Feedback message',
    showPrefix: false,
    showSuffix: false,
    prefix: 'Prefix',
    suffix: 'Suffix',
  },
} satisfies Meta<typeof TextField>

export default meta
type Story = StoryObj<typeof meta>

// ── Single state stories ───────────────────────────────────────────────────────

export const Default: Story = {}

export const Hover: Story = {
  args: { state: 'hover' },
}

export const Focused: Story = {
  args: { state: 'focused' },
}

export const Filled: Story = {
  args: { value: 'User input text' },
}

export const FilledFocused: Story = {
  name: 'Filled + Focused',
  args: { value: 'User input text', state: 'focused' },
}

export const FilledHover: Story = {
  name: 'Filled + Hover',
  args: { value: 'User input text', state: 'hover' },
}

// ── Disabled ──────────────────────────────────────────────────────────────────

export const Disabled: Story = {
  args: { disabled: true },
}

export const DisabledFilled: Story = {
  name: 'Disabled + Filled',
  args: { disabled: true, value: 'Locked value' },
}

// ── Read-only ─────────────────────────────────────────────────────────────────

export const ReadOnly: Story = {
  args: { readOnly: true },
}

export const ReadOnlyFilled: Story = {
  name: 'Read-only + Filled',
  args: { readOnly: true, value: 'Displayed value' },
}

export const ReadOnlyFocused: Story = {
  name: 'Read-only + Focused',
  args: { readOnly: true, value: 'Displayed value', state: 'focused' },
}

// ── Destructive ───────────────────────────────────────────────────────────────

export const Destructive: Story = {
  args: {
    destructive: true,
    helperText: 'This field is required',
  },
}

export const DestructiveHover: Story = {
  name: 'Destructive + Hover',
  args: {
    destructive: true,
    state: 'hover',
    helperText: 'This field is required',
  },
}

export const DestructiveFocused: Story = {
  name: 'Destructive + Focused',
  args: {
    destructive: true,
    state: 'focused',
    helperText: 'This field is required',
  },
}

export const DestructiveFilled: Story = {
  name: 'Destructive + Filled',
  args: {
    destructive: true,
    value: 'invalid@',
    helperText: 'Enter a valid email address',
  },
}

// ── Sizes ─────────────────────────────────────────────────────────────────────

export const SizeLarge: Story = {
  name: 'Size — Large',
  args: { size: 'large', value: 'User input' },
}

export const SizeSmall: Story = {
  name: 'Size — Small',
  args: { size: 'small', value: 'User input' },
}

// ── Optional elements ─────────────────────────────────────────────────────────

export const NoIcons: Story = {
  name: 'No Icons',
  args: { showLeadingIcon: false, showTrailingIcon: false },
}

export const LeadingIconOnly: Story = {
  name: 'Leading Icon Only',
  args: { showTrailingIcon: false },
}

export const TrailingIconOnly: Story = {
  name: 'Trailing Icon Only',
  args: { showLeadingIcon: false },
}

export const NoHelperText: Story = {
  name: 'No Helper Text',
  args: { showHelperText: false },
}

export const WithPrefix: Story = {
  name: 'With Prefix',
  args: { showPrefix: true, prefix: '$', showLeadingIcon: false, value: '99.99' },
}

export const WithSuffix: Story = {
  name: 'With Suffix',
  args: { showSuffix: true, suffix: 'kg', showTrailingIcon: false, value: '75' },
}

export const WithPrefixAndSuffix: Story = {
  name: 'With Prefix & Suffix',
  args: {
    showPrefix: true,
    prefix: '£',
    showSuffix: true,
    suffix: '.00',
    showLeadingIcon: false,
    showTrailingIcon: false,
    value: '1,250',
  },
}

// ── Overview stories ──────────────────────────────────────────────────────────

export const AllInteractionStates: Story = {
  name: 'All Interaction States',
  render: (args) => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24, maxWidth: 320 }}>
      {(['default', 'hover', 'focused'] as const).map((s) => (
        <div key={s}>
          <p style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11, fontWeight: 700, color: '#9ca3af', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 6 }}>
            {s}
          </p>
          <TextField {...args} state={s} />
        </div>
      ))}
    </div>
  ),
}

export const AllModifiers: Story = {
  name: 'All Modifiers',
  render: (args) => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24, maxWidth: 320 }}>
      {[
        { label: 'Default', props: {} },
        { label: 'Filled', props: { value: 'User input text' } },
        { label: 'Disabled', props: { disabled: true } },
        { label: 'Disabled + Filled', props: { disabled: true, value: 'Locked value' } },
        { label: 'Read-only', props: { readOnly: true, value: 'Read-only value' } },
        { label: 'Destructive', props: { destructive: true, helperText: 'This field has an error' } },
      ].map(({ label, props }) => (
        <div key={label}>
          <p style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11, fontWeight: 700, color: '#9ca3af', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 6 }}>
            {label}
          </p>
          <TextField {...args} {...props} />
        </div>
      ))}
    </div>
  ),
}

export const AllSizes: Story = {
  name: 'All Sizes',
  render: (args) => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24, maxWidth: 320 }}>
      {(['large', 'small'] as const).map((size) => (
        <div key={size}>
          <p style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11, fontWeight: 700, color: '#9ca3af', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 6 }}>
            {size}
          </p>
          <TextField {...args} size={size} value="User input text" />
        </div>
      ))}
    </div>
  ),
}

export const AllDestructiveStates: Story = {
  name: 'All Destructive States',
  render: (args) => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24, maxWidth: 320 }}>
      {(['default', 'hover', 'focused'] as const).map((s) => (
        <div key={s}>
          <p style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11, fontWeight: 700, color: '#9ca3af', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 6 }}>
            Destructive · {s}
          </p>
          <TextField {...args} destructive state={s} helperText="This field has an error" />
        </div>
      ))}
    </div>
  ),
}
