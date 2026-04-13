import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { Accordion } from './Accordion'

const meta = {
  title: 'Components/Accordion',
  component: Accordion,
  parameters: {
    layout: 'padded',
    docs: { page: null },
  },
  argTypes: {
    size: {
      control: 'radio',
      options: ['Large', 'Small'],
      description: 'Large = 16 px title · Small = 14 px title',
    },
    state: {
      control: 'select',
      options: ['default', 'hover', 'focused', 'disabled', 'pressed'],
      description: 'Visual state override — for docs/demos',
    },
    expanded: {
      control: 'boolean',
      description: 'Controlled open state. Omit to let the component self-manage.',
    },
    title: { control: 'text' },
    description: { control: 'text' },
    showDescription: { control: 'boolean', description: 'Show the supporting description line' },
    showIcon: { control: 'boolean', description: 'Show the leading icon' },
    content: { control: 'text', description: 'Panel text (used when no children)' },
    onToggle: { action: 'toggled' },
  },
  args: {
    size: 'Large',
    state: 'default',
    title: 'Accordion title',
    description: 'Supporting description text',
    showDescription: false,
    showIcon: true,
    content:
      'Content goes here. Add your description, links, or any other elements inside the accordion panel.',
  },
} satisfies Meta<typeof Accordion>

export default meta
type Story = StoryObj<typeof meta>

// ─── Interactive default ──────────────────────────────────────────────────────

/** Click the header to toggle open / closed. */
export const Default: Story = {
  render: (args) => {
    const [open, setOpen] = useState(false)
    return (
      <div className="w-[320px]">
        <Accordion {...args} expanded={open} onToggle={() => setOpen((o) => !o)} />
      </div>
    )
  },
}

// ─── Size variants ────────────────────────────────────────────────────────────

export const LargeExpanded: Story = {
  name: 'Large / Expanded',
  args: { size: 'Large', expanded: true },
  render: (args) => (
    <div className="w-[320px]">
      <Accordion {...args} />
    </div>
  ),
}

export const LargeCollapsed: Story = {
  name: 'Large / Collapsed',
  args: { size: 'Large', expanded: false },
  render: (args) => (
    <div className="w-[320px]">
      <Accordion {...args} />
    </div>
  ),
}

export const SmallExpanded: Story = {
  name: 'Small / Expanded',
  args: { size: 'Small', expanded: true },
  render: (args) => (
    <div className="w-[320px]">
      <Accordion {...args} />
    </div>
  ),
}

export const SmallCollapsed: Story = {
  name: 'Small / Collapsed',
  args: { size: 'Small', expanded: false },
  render: (args) => (
    <div className="w-[320px]">
      <Accordion {...args} />
    </div>
  ),
}

// ─── With description ─────────────────────────────────────────────────────────

export const WithDescription: Story = {
  name: 'With Description',
  args: { showDescription: true, expanded: false },
  render: (args) => (
    <div className="w-[320px]">
      <Accordion {...args} />
    </div>
  ),
}

export const WithDescriptionExpanded: Story = {
  name: 'With Description / Expanded',
  args: { showDescription: true, expanded: true },
  render: (args) => (
    <div className="w-[320px]">
      <Accordion {...args} />
    </div>
  ),
}

// ─── Optional elements ────────────────────────────────────────────────────────

export const NoIcon: Story = {
  name: 'No Icon',
  args: { showIcon: false },
  render: (args) => (
    <div className="w-[320px]">
      <Accordion {...args} />
    </div>
  ),
}

// ─── State variants ───────────────────────────────────────────────────────────

export const HoverState: Story = {
  name: 'State / Hover',
  args: { state: 'hover', expanded: false },
  render: (args) => (
    <div className="w-[320px]">
      <Accordion {...args} />
    </div>
  ),
}

export const FocusedState: Story = {
  name: 'State / Focused',
  args: { state: 'focused', expanded: false },
  render: (args) => (
    <div className="w-[320px]">
      <Accordion {...args} />
    </div>
  ),
}

export const PressedState: Story = {
  name: 'State / Pressed',
  args: { state: 'pressed', expanded: false },
  render: (args) => (
    <div className="w-[320px]">
      <Accordion {...args} />
    </div>
  ),
}

export const DisabledCollapsed: Story = {
  name: 'Disabled / Collapsed',
  args: { state: 'disabled', expanded: false },
  render: (args) => (
    <div className="w-[320px]">
      <Accordion {...args} />
    </div>
  ),
}

export const DisabledExpanded: Story = {
  name: 'Disabled / Expanded',
  args: { state: 'disabled', expanded: true },
  render: (args) => (
    <div className="w-[320px]">
      <Accordion {...args} />
    </div>
  ),
}

// ─── Overview ─────────────────────────────────────────────────────────────────

export const AllSizes: Story = {
  name: 'All Sizes',
  render: (args) => (
    <div className="flex gap-[32px] items-start">
      <div className="w-[320px] flex flex-col gap-[24px]">
        <p className="text-[11px] font-bold uppercase tracking-widest text-[#9ca3af] font-['Roboto',sans-serif]">Large</p>
        <Accordion {...args} size="Large" expanded={false} />
        <Accordion {...args} size="Large" expanded={true} />
      </div>
      <div className="w-[320px] flex flex-col gap-[24px]">
        <p className="text-[11px] font-bold uppercase tracking-widest text-[#9ca3af] font-['Roboto',sans-serif]">Small</p>
        <Accordion {...args} size="Small" expanded={false} />
        <Accordion {...args} size="Small" expanded={true} />
      </div>
    </div>
  ),
}

export const AllStates: Story = {
  name: 'All States',
  render: (args) => (
    <div className="w-[320px] flex flex-col gap-[4px]">
      {(['default', 'hover', 'focused', 'pressed', 'disabled'] as const).map((state) => (
        <div key={state}>
          <p className="text-[10px] font-bold uppercase tracking-wider text-[#9ca3af] font-['Roboto',sans-serif] mb-[4px]">{state}</p>
          <Accordion {...args} state={state} expanded={false} />
        </div>
      ))}
    </div>
  ),
}

/** Interactive accordion group — only one panel open at a time. */
export const Group: Story = {
  render: (args) => {
    const items = [
      { id: 0, title: 'What is a design system?', content: 'A design system is a collection of reusable components, guided by clear standards, that can be assembled to build any number of applications.' },
      { id: 1, title: 'Why use Tailwind CSS?', content: 'Tailwind provides utility-first CSS that maps directly to design tokens, enabling pixel-perfect implementation without writing custom stylesheets.' },
      { id: 2, title: 'How does the accordion work?', content: 'The accordion hides or reveals content panels on demand, keeping interfaces compact while still surfacing key information on request.' },
    ]
    const [openId, setOpenId] = useState<number | null>(null)
    return (
      <div className="w-[320px] flex flex-col gap-[4px]">
        {items.map(({ id, title, content }) => (
          <Accordion
            key={id}
            {...args}
            title={title}
            content={content}
            expanded={openId === id}
            onToggle={() => setOpenId(openId === id ? null : id)}
          />
        ))}
      </div>
    )
  },
}
