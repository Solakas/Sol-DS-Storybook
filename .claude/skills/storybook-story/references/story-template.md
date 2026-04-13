# Storybook Story Template — CSF 3.0

This is a complete worked example of a stories file for the `Alert` component.
Use it as the canonical reference when generating any `.stories.tsx` file.

---

## Full example: `Alert.stories.tsx`

```tsx
import type { Meta, StoryObj } from '@storybook/react'
import { Alert } from './Alert'

// ─── Meta ────────────────────────────────────────────────────────────────────
// One meta object per component. The `title` field sets the sidebar path.
// `tags: ['autodocs']` auto-generates the Docs page from argTypes + JSDoc.

const meta = {
  title: 'Components/Alert',
  component: Alert,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',    // 'centered' | 'fullscreen' | 'padded'
  },
  argTypes: {
    // --- Enum props → 'select' control ---
    type: {
      control: 'select',
      options: ['Default', 'Success', 'Warning', 'Error', 'Info'],
      description: 'Sets the semantic colour and default icon.',
      table: {
        defaultValue: { summary: 'Default' },
      },
    },
    position: {
      control: 'select',
      options: ['Fixed', 'Inline'],
      description: 'Controls the width of the component.',
      table: {
        defaultValue: { summary: 'Fixed' },
      },
    },
    // --- String props → 'text' control ---
    title: {
      control: 'text',
      description: 'Bold heading text.',
    },
    body: {
      control: 'text',
      description: 'Supporting description text.',
    },
    // --- Boolean props → 'boolean' control ---
    icon: {
      control: 'boolean',
      description: 'Whether to show the leading icon.',
      table: {
        defaultValue: { summary: 'true' },
      },
    },
    showCtAs: {
      control: 'boolean',
      description: 'Whether to render the CTA row.',
      table: {
        defaultValue: { summary: 'true' },
      },
    },
    cta1: {
      control: 'boolean',
      description: 'Whether to show the first CTA link.',
      table: {
        defaultValue: { summary: 'true' },
      },
    },
    cta2: {
      control: 'boolean',
      description: 'Whether to show the second CTA link.',
      table: {
        defaultValue: { summary: 'true' },
      },
    },
    // --- ReactNode / complex props → disable the control ---
    iconSource: {
      control: false,
      description: 'Override the default icon with a custom React node.',
    },
    children: {
      control: false,
      description: 'Replaces the default title/body/CTA slot entirely.',
    },
    // --- Utility props → 'text' control ---
    className: {
      control: 'text',
      description: 'Override root element class names.',
    },
  },
} satisfies Meta<typeof Alert>

export default meta
type Story = StoryObj<typeof meta>

// ─── Default ─────────────────────────────────────────────────────────────────
// Always include a Default story showing the most common usage.

export const Default: Story = {
  args: {
    type: 'Default',
    position: 'Inline',
    title: 'Toast message title',
    body: 'This is a short description of the toast message.',
    icon: true,
    showCtAs: true,
    cta1: true,
    cta2: true,
  },
}

// ─── Type variants ───────────────────────────────────────────────────────────
// One story per value of the primary variant axis.

export const Success: Story = {
  args: {
    ...Default.args,
    type: 'Success',
    title: 'Changes saved',
    body: 'Your profile has been updated successfully.',
    showCtAs: false,
  },
}

export const Warning: Story = {
  args: {
    ...Default.args,
    type: 'Warning',
    title: 'Unsaved changes',
    body: 'You have unsaved changes. Leave this page and discard them?',
  },
}

export const Error: Story = {
  args: {
    ...Default.args,
    type: 'Error',
    title: 'Upload failed',
    body: 'The file could not be uploaded. Check your connection and try again.',
  },
  parameters: {
    // Error alerts are assertive — useful for a11y testing
    a11y: {
      config: {
        rules: [{ id: 'color-contrast', enabled: true }],
      },
    },
  },
}

export const Info: Story = {
  args: {
    ...Default.args,
    type: 'Info',
    title: 'New feature available',
    body: 'You can now export reports as PDF from the dashboard.',
  },
}

// ─── Position variants ───────────────────────────────────────────────────────

export const Fixed: Story = {
  args: {
    ...Default.args,
    position: 'Fixed',
  },
  parameters: {
    layout: 'fullscreen',   // Fixed alerts span full width — needs more canvas space
  },
}

// ─── Slot / feature variants ─────────────────────────────────────────────────

export const NoIcon: Story = {
  args: {
    ...Default.args,
    icon: false,
  },
}

export const WithCTAs: Story = {
  args: {
    ...Default.args,
    type: 'Info',
    title: 'Storage almost full',
    body: 'You have used 90% of your storage quota.',
    showCtAs: true,
    cta1: true,
    cta2: true,
  },
}

export const SingleCTA: Story = {
  args: {
    ...Default.args,
    type: 'Warning',
    showCtAs: true,
    cta1: true,
    cta2: false,
  },
}

export const NoCTAs: Story = {
  args: {
    ...Default.args,
    showCtAs: false,
  },
}
```

---

## Key conventions to follow

| Rule | Detail |
|---|---|
| Format | CSF 3.0: `satisfies Meta<typeof Component>` |
| Autodocs | Always include `tags: ['autodocs']` |
| Spread defaults | Use `...Default.args` in variant stories to keep args DRY |
| Layout | `'centered'` for self-contained components; `'fullscreen'` for full-width ones |
| Control types | `'select'` for unions, `'boolean'` for booleans, `'text'` for strings, `false` for ReactNode |
| Naming | Use PascalCase for story exports; names should match the variant label in the Figma design |
| A11y params | Add `parameters.a11y.config` on stories where contrast or live-region behaviour is critical to test |
| Table meta | Use `table.defaultValue` in argTypes to document defaults in the Autodocs page |
