import type { Meta, StoryObj } from '@storybook/react'
import { Alert } from './Alert'

const meta = {
  title: 'Components/Alert',
  component: Alert,
  parameters: {
    layout: 'padded',
    docs: {
      // Docs page is provided by Alert.mdx
      page: null,
    },
  },
  argTypes: {
    type: {
      control: 'select',
      options: ['Default', 'Success', 'Warning', 'Error', 'Info'],
      description: 'Visual style and semantic meaning',
    },
    position: {
      control: 'radio',
      options: ['Fixed', 'Inline'],
      description: 'Fixed = full-width banner; Inline = 393px card',
    },
    title: { control: 'text' },
    body: { control: 'text' },
    icon: { control: 'boolean', description: 'Show the leading bell icon' },
    showCtAs: { control: 'boolean', description: 'Show the CTA button row' },
    cta1: { control: 'boolean' },
    cta2: { control: 'boolean' },
    cta1Label: { control: 'text' },
    cta2Label: { control: 'text' },
    onClose: { action: 'closed' },
    onCta1Click: { action: 'cta1 clicked' },
    onCta2Click: { action: 'cta2 clicked' },
  },
  args: {
    title: 'Toast message title',
    body: 'This is a short description of the toast message.',
    icon: true,
    showCtAs: true,
    cta1: true,
    cta2: true,
    cta1Label: 'CTA 1',
    cta2Label: 'CTA 2',
  },
} satisfies Meta<typeof Alert>

export default meta
type Story = StoryObj<typeof meta>

// ─── Type variants ────────────────────────────────────────────────────────────

export const Default: Story = {
  args: { type: 'Default', position: 'Fixed' },
}

export const Success: Story = {
  args: { type: 'Success', position: 'Fixed' },
}

export const Warning: Story = {
  args: { type: 'Warning', position: 'Fixed' },
}

export const Error: Story = {
  args: { type: 'Error', position: 'Fixed' },
}

export const Info: Story = {
  args: { type: 'Info', position: 'Fixed' },
}

// ─── Position variants ────────────────────────────────────────────────────────

export const InlineDefault: Story = {
  name: 'Inline / Default',
  args: { type: 'Default', position: 'Inline' },
}

export const InlineSuccess: Story = {
  name: 'Inline / Success',
  args: { type: 'Success', position: 'Inline' },
}

export const InlineWarning: Story = {
  name: 'Inline / Warning',
  args: { type: 'Warning', position: 'Inline' },
}

export const InlineError: Story = {
  name: 'Inline / Error',
  args: { type: 'Error', position: 'Inline' },
}

export const InlineInfo: Story = {
  name: 'Inline / Info',
  args: { type: 'Info', position: 'Inline' },
}

// ─── Optional elements ────────────────────────────────────────────────────────

export const NoIcon: Story = {
  args: { type: 'Info', position: 'Fixed', icon: false },
}

export const NoCtAs: Story = {
  args: { type: 'Success', position: 'Fixed', showCtAs: false },
}

export const SingleCta: Story = {
  name: 'Single CTA',
  args: { type: 'Warning', position: 'Fixed', cta1: true, cta2: false },
}

// ─── All types overview ───────────────────────────────────────────────────────

export const AllTypes: Story = {
  name: 'All Types (Fixed)',
  render: (args) => (
    <div className="flex flex-col gap-[12px] w-full">
      {(['Default', 'Success', 'Warning', 'Error', 'Info'] as const).map((type) => (
        <Alert key={type} {...args} type={type} position="Fixed" />
      ))}
    </div>
  ),
}

export const AllTypesInline: Story = {
  name: 'All Types (Inline)',
  render: (args) => (
    <div className="flex flex-col gap-[12px]">
      {(['Default', 'Success', 'Warning', 'Error', 'Info'] as const).map((type) => (
        <Alert key={type} {...args} type={type} position="Inline" />
      ))}
    </div>
  ),
}
