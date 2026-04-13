---
name: storybook-story
description: Generate a complete Storybook component story from a Figma URL or component documentation. Produces three co-located files — a typed React/TypeScript component (.tsx), a CSF 3.0 stories file (.stories.tsx), and a rich MDX documentation page (.mdx) — all styled with Tailwind CSS arbitrary values mapped directly from Figma design tokens. Use this skill whenever the user shares a Figma link and asks to "add to Storybook", "create a story", "build the component", or "scaffold" a UI component. Also trigger when the user pastes component specs, a Figma node URL, or says things like "implement this in Storybook" or "generate the story for X".
---

# Storybook Story Generator

You produce **3 files** for every component, co-located in `src/components/<ComponentName>/`:

1. `<Component>.tsx` — the React component
2. `<Component>.stories.tsx` — CSF 3.0 Storybook stories
3. `<Component>.mdx` — rich documentation page

Work through the phases below in order.

---

## Phase 0 — Project config (check once, fix if missing)

Before writing any component code, verify the project is wired correctly. These are one-time setup items — check each and apply the fix only if it's missing.

| Check | Required value | Fix |
|---|---|---|
| `tailwind.config.js` `content` array | must include `./src/**/*.{ts,tsx,mdx}` | add `mdx` to the extension list |
| `.storybook/main.ts` `stories` array | `'../src/**/*.mdx'` must appear **before** `*.stories.*` | prepend the MDX glob |
| `src/index.css` | `@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;700&family=Roboto:wght@700&display=swap');` before `@tailwind` directives | add the import |
| `vite.config.ts` | PostCSS configured **inline** via `css.postcss.plugins: [tailwindcss({ config: './tailwind.config.js' }), autoprefixer()]` | add the `css` block — do NOT rely on a separate `postcss.config.js`, Storybook's Vite instance ignores it |

---

## Phase 1 — Fetch design tokens

Call **both** Figma tools simultaneously (not sequentially):

```
get_design_context(nodeId, fileKey)   — layout, structure, reference code
get_variable_defs(nodeId, fileKey)    — exact hex colours and spacing values
```

From the results, extract and record:
- Every background/text colour → exact hex (e.g. `#dcfce7`, `#166534`)
- Every spacing/padding/gap/radius value → exact px (e.g. `16`, `8`, `12`)
- Typography: font family, weight, size, line-height for each text role
- Component variants/props (type, position, state, boolean toggles)
- Component description / usage notes from Figma

**Token rule:** always use Tailwind arbitrary values — `bg-[#dcfce7]`, `p-[16px]`, `gap-[12px]`, `rounded-[8px]`. Never approximate with Tailwind scale values like `p-4` when the Figma token is an explicit number.

---

## Phase 2 — Write `<Component>.tsx`

### Structure
- Named export: `export function ComponentName({ ... }: ComponentNameProps)`
- Export a named TypeScript interface `ComponentNameProps` with JSDoc comments on every prop
- For each visual variant (type, state, position) build a lookup map from prop value → Tailwind class string — this keeps the JSX clean

### Styling rules
- Tailwind arbitrary values only: `bg-[#212121]`, `text-[#166534]`, `w-[393px]`
- Font families as arbitrary values: `font-['Poppins',sans-serif]`, `font-['Roboto',sans-serif]`
- Extend `tailwind.config.js` `theme.extend` for `fontFamily` tokens and any colour/spacing set used in more than one component

### Icons
- **Always use inline SVG** — never `<img src="...">` for icons. Figma asset URLs expire after 7 days.
- Add `aria-hidden="true" focusable="false"` to every decorative SVG

### Accessibility (WCAG AA minimum)
- Interactive containers (alerts, toasts, live regions): `role="alert"` + `aria-live="polite"`
- Close/dismiss buttons: `aria-label="Dismiss <component name>"`
- Icon-only buttons: wrap in a `min-h-[44px] min-w-[44px]` touch target div (WCAG 2.5.5 AAA); inner visual element can be smaller (e.g. 32×32px)
- CTA/action buttons: `min-h-[24px] min-w-[24px]` (WCAG 2.5.3 AA)
- All interactive elements: `focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2`
- Decorative icons/images: `aria-hidden="true"`

---

## Phase 3 — Write `<Component>.stories.tsx`

```ts
import type { Meta, StoryObj } from '@storybook/react'
import { ComponentName } from './ComponentName'

const meta = {
  title: 'Components/ComponentName',
  component: ComponentName,
  // NO tags: ['autodocs'] — the MDX file owns the Docs tab
  parameters: {
    layout: 'padded',
    docs: { page: null },   // suppress auto-docs; MDX takes over
  },
  argTypes: {
    // one entry per prop
    // use control: 'select' for enums, 'boolean' for flags, 'text' for strings
    // wire all callback props: onClose: { action: 'closed' }
  },
  args: {
    // defaults matching the component's own default props
  },
} satisfies Meta<typeof ComponentName>

export default meta
type Story = StoryObj<typeof meta>
```

Required stories:
- One story per type variant (Default, Success, Warning, Error, Info, etc.)
- One story per position/layout variant (Fixed, Inline, etc.)
- Optional-element combos: NoIcon, NoCtAs, SingleCta, etc.
- At least one overview `render` story showing all types stacked:
  ```ts
  export const AllTypes: Story = {
    render: (args) => (
      <div className="flex flex-col gap-[12px] w-full">
        {(['TypeA', 'TypeB'] as const).map((type) => (
          <ComponentName key={type} {...args} type={type} />
        ))}
      </div>
    ),
  }
  ```

---

## Phase 4 — Write `<Component>.mdx`

This is the most important file. Its section order is **fixed** — the Playground must come first so controls are visible without scrolling.

### Imports and meta
```mdx
import { Meta, Canvas, Controls, Unstyled } from '@storybook/blocks'
import * as ComponentStories from './Component.stories'
import { ComponentName } from './ComponentName'

<Meta of={ComponentStories} />
```

### Section order (do not change)

Wrap everything in `<Unstyled>` except the `<Canvas>` and `<Controls>` blocks (those must be outside `<Unstyled>` to render correctly).

#### 1. Header
```jsx
<div className="border-b border-[#e5e7eb] pb-[24px] mb-[32px]">
  <span className="text-[11px] font-bold uppercase tracking-widest text-[#9ca3af] font-['Roboto',sans-serif]">Component</span>
  <h1 className="text-[32px] font-bold leading-tight text-[#111827] font-['Poppins',sans-serif] mb-[8px]">ComponentName</h1>
  <p className="text-[16px] text-[#6b7280] leading-[1.6] max-w-[640px] font-['Poppins',sans-serif]">
    One or two sentence description. What it does and when it appears.
  </p>
</div>
```

#### 2. Playground intro (inside `<Unstyled>`)
```jsx
<div className="mb-[48px]">
  <h2 className="text-[20px] font-bold text-[#111827] font-['Poppins',sans-serif] mb-[4px]">Playground</h2>
  <p className="text-[14px] text-[#6b7280] font-['Poppins',sans-serif] mb-[16px]">
    Use the controls below to explore every prop. Changes update the preview in real time.
  </p>
</div>
```

Then **close** `</Unstyled>` and render:
```mdx
<Canvas of={ComponentStories.Default} sourceState="hidden" />
<Controls of={ComponentStories.Default} />
```
Then **reopen** `<Unstyled>` for all remaining sections.

#### 3. Overview
3-column grid of property summary cards:
```jsx
<div className="grid grid-cols-3 gap-[12px]">
  {[
    { label: 'Variants', value: 'List each variant' },
    { label: 'Positions', value: 'Fixed · Inline' },
    // ... one cell per meaningful prop group
  ].map(({ label, value }) => (
    <div key={label} className="bg-[#f9fafb] rounded-[8px] p-[16px] border border-[#e5e7eb]">
      <p className="text-[11px] font-bold uppercase tracking-widest text-[#9ca3af] font-['Roboto',sans-serif] mb-[4px]">{label}</p>
      <p className="text-[13px] text-[#374151] font-['Poppins',sans-serif] leading-[1.5]">{value}</p>
    </div>
  ))}
</div>
```

#### 4. When to Use
2-column grid:
- Left: per-variant guide — each variant as a coloured badge (using its exact background/text tokens) + a sentence explaining the use case
- Right: per-position/context guide — two bordered cards explaining when to use each position

#### 5. Do's and Don'ts
3 pairs in a `flex flex-col gap-[32px]` container. Each pair is a `grid grid-cols-2 gap-[16px]`:

```jsx
{/* Do */}
<div>
  <div className="flex items-center gap-[6px] mb-[10px]">
    <span className="w-[18px] h-[18px] rounded-full bg-[#166534] text-white text-[11px] font-bold flex items-center justify-center font-['Roboto',sans-serif]">✓</span>
    <span className="text-[13px] font-bold text-[#166534] font-['Poppins',sans-serif]">Do — short rule</span>
  </div>
  <ComponentName {/* correct usage props */} />
  <p className="text-[12px] text-[#6b7280] font-['Poppins',sans-serif] mt-[8px] leading-[1.5]">
    Explanation of why this is correct.
  </p>
</div>

{/* Don't */}
<div>
  <div className="flex items-center gap-[6px] mb-[10px]">
    <span className="w-[18px] h-[18px] rounded-full bg-[#991b1b] text-white text-[11px] font-bold flex items-center justify-center font-['Roboto',sans-serif]">✕</span>
    <span className="text-[13px] font-bold text-[#991b1b] font-['Poppins',sans-serif]">Don't — short rule</span>
  </div>
  <ComponentName {/* incorrect usage props */} />
  <p className="text-[12px] text-[#6b7280] font-['Poppins',sans-serif] mt-[8px] leading-[1.5]">
    Explanation of why this is wrong.
  </p>
</div>
```

Choose Do/Don't pairs that highlight the most common misuse patterns specific to this component's variants and content guidelines.

#### 6. Anatomy

Use a **Material Design 3–style SVG diagram** that embeds the **real React component** via `<foreignObject>` and annotates it with short leader lines. Never draw SVG shape placeholders — the actual component must render so the reader can connect the label to what they see in the product.

---

**What to annotate (critical rule):**
- ✅ Annotate only **visible, interactive, or content elements**: icons, text labels, action buttons, toggle controls, dividers
- ❌ Never annotate structural wrappers: Container, Header Button, CTA Row, Panel — these are invisible to the user and add noise

Aim for **4–5 callouts** per diagram. Fewer is better.

---

**SVG structure:**

```jsx
<div className="bg-[#f8fafc] rounded-[12px] p-[32px] mb-[32px] flex justify-center">
  <svg viewBox="0 0 <W> <H>" xmlns="http://www.w3.org/2000/svg"
       className="w-full" style={{maxWidth:'<W>px',display:'block',overflow:'visible'}}>

    {/* Real component via foreignObject */}
    <foreignObject x={LEFT} y={TOP} width={COMP_W} height={COMP_H}>
      <div xmlns="http://www.w3.org/1999/xhtml">
        <ComponentName prop="value" ... />
      </div>
    </foreignObject>

    {/* Leader lines + dots */}
    <line x1="..." y1="..." x2="..." y2="..." stroke="#94a3b8" strokeWidth="1"/>
    <circle cx="..." cy="..." r="3" fill="#64748b"/>

    {/* Callout circles */}
    <circle cx="..." cy="..." r="11" fill="white" stroke="#94a3b8" strokeWidth="1.5"/>
    <text x="..." y="..." textAnchor="middle"
          style={{fontSize:'10px',fontWeight:'bold',fill:'#334155',fontFamily:'Roboto, sans-serif'}}>1</text>

  </svg>
</div>
```

`LEFT` and `TOP` must leave enough room for callout circles that sit outside the component boundaries.

---

**Callout placement strategy (keep lines SHORT — 10–24 px):**

The key rule: **place the callout circle directly above or beside the element it labels**, so the leader line is nearly zero length. The reader's eye should immediately see which element the number belongs to.

| Situation | Placement |
|---|---|
| Element near the top of the component (icon, title, chevron) | Circle **directly above** the element: `cy = componentTop − 18`. Line drops straight down. |
| Element on the far right (close button, trailing icon) | Circle **directly above** that element, same x. Line drops straight down. |
| Element in the middle or bottom of the component | Circle **directly below** the element: `cy = componentBottom + 18`. Line goes straight up. |
| Wide element spanning full width (body text, divider) | Circle on the **right**, `cx = componentRight + 22`. Short horizontal line. |

Multiple circles on the same row (all `cy=22` above the component) are fine — space them at least 22 px apart horizontally so they don't overlap.

**Never** stack multiple circles on one side at different y-values pointing to different elements. This pattern produced the confusing "3, 4, 5 all on the right" issue.

---

**Leader lines + anchor dots:**
- Lines: `stroke="#94a3b8"` `strokeWidth="1"` — straight vertical or horizontal, 10–24 px
- Anchor dot: `<circle r="3" fill="#64748b"/>` placed at the element's top edge (for above-callouts) or bottom edge (for below-callouts) or right edge (for side-callouts)

---

**ViewBox sizing:**
- Width: `componentRight + 40` if right-side callouts needed, otherwise `componentRight + 20`
- Height: `componentBottom + 35` if below-callouts needed, otherwise `componentTop + 20` of clear space above

---

**Spec list (below SVG) — matches callout numbers exactly:**
```jsx
{[
  { n: '1', name: 'Leading Icon', specs: ['...', '...'] },
  // one entry per callout — 4–5 items total
].map(({ n, name, specs }) => (
  <div key={n} className="flex gap-[14px] py-[12px] border-b border-[#e5e7eb] last:border-0">
    <span className="shrink-0 w-[22px] h-[22px] rounded-full bg-white border-[1.5px] border-[#94a3b8] text-[#334155] text-[10px] font-bold flex items-center justify-center mt-[1px] font-['Roboto',sans-serif]">{n}</span>
    <div>
      <p className="text-[13px] font-bold text-[#111827] font-['Poppins',sans-serif] mb-[2px]">{name}</p>
      <ul className="list-none m-0 p-0 flex flex-col gap-[2px]">
        {specs.map((s, i) => (
          <li key={i} className="text-[12px] text-[#6b7280] font-['Poppins',sans-serif] leading-[1.5]">— {s}</li>
        ))}
      </ul>
    </div>
  </div>
))}
```
Spec list badges: plain gray/white circles — no colours — matching the SVG style.

#### 7. Accessibility Guidelines
2-column grid of 6 cards. Each card is `border border-[#e5e7eb] rounded-[8px] p-[16px] flex gap-[12px]`:

```jsx
{[
  {
    icon: '🔊',
    title: 'Screen reader announcement',
    body: 'Explain how role/aria-live works for this component.',
    badge: 'WCAG 4.1.3',
  },
  {
    icon: '🎯',
    title: 'Touch target size',
    body: 'Explain the touch target implementation.',
    badge: 'WCAG 2.5.5 AAA',
  },
  {
    icon: '🎨',
    title: 'Colour independence',
    body: 'Explain what non-colour signals reinforce meaning.',
    badge: 'WCAG 1.4.1',
  },
  {
    icon: '🔲',
    title: 'Focus management',
    body: 'Explain focus-visible implementation.',
    badge: 'WCAG 2.4.7',
  },
  {
    icon: '📐',
    title: 'Colour contrast',
    body: 'State the contrast ratios for each variant.',
    badge: 'WCAG 1.4.3 AA',
  },
  {
    icon: '🏷️',
    title: 'Button / label naming',
    body: 'Explain aria-label usage for icon-only controls.',
    badge: 'WCAG 4.1.2',
  },
].map(({ icon, title, body, badge }) => (
  <div key={title} className="border border-[#e5e7eb] rounded-[8px] p-[16px] flex gap-[12px]">
    <span className="text-[20px] shrink-0 mt-[1px]">{icon}</span>
    <div>
      <div className="flex items-center gap-[8px] mb-[4px] flex-wrap">
        <p className="text-[13px] font-bold text-[#111827] font-['Poppins',sans-serif]">{title}</p>
        <span className="text-[10px] font-bold text-[#075985] bg-[#e0f2fe] px-[6px] py-[1px] rounded-[4px] font-['Roboto',sans-serif]">{badge}</span>
      </div>
      <p className="text-[12px] text-[#6b7280] font-['Poppins',sans-serif] leading-[1.6]">{body}</p>
    </div>
  </div>
))}
```

Fill in each card's body text with component-specific details drawn from the actual implementation.

---

## Documentation UI colour palette

Use these values consistently for all documentation chrome (headings, captions, borders, cards). They are separate from the component's own design tokens.

| Role | Value |
|---|---|
| Page headings | `text-[#111827]` |
| Body / captions | `text-[#6b7280]` |
| Dividers / borders | `border-[#e5e7eb]` |
| Card backgrounds | `bg-[#f9fafb]` |
| Metadata labels | `text-[#9ca3af]` (uppercase, tracking-widest) |
| WCAG badge bg | `bg-[#e0f2fe]` |
| WCAG badge text | `text-[#075985]` |

---

## Quality checklist before finishing

- [ ] All colour tokens are exact hex values from `get_variable_defs`, not approximated Tailwind scale
- [ ] All spacing tokens are exact px values, not approximated Tailwind scale  
- [ ] No Figma asset image URLs used anywhere (all icons are inline SVG)
- [ ] `tags: ['autodocs']` is absent from stories meta
- [ ] `parameters.docs.page: null` is present in stories meta
- [ ] MDX `<Canvas>` and `<Controls>` are outside `<Unstyled>` blocks
- [ ] Anatomy uses `<foreignObject>` to render the **real component** — no SVG shape placeholders
- [ ] Anatomy has 4–5 callouts max, labelling only visible elements (icons, text, controls) — not structural wrappers
- [ ] Every callout circle is positioned directly above/beside its element so the leader line is ≤ 24 px
- [ ] No multiple callout circles stacked vertically on the same side pointing to different elements
- [ ] Anatomy spec list has the same number of items as SVG callouts, badges are plain gray/white circles
- [ ] All interactive elements have `focus-visible` outlines
- [ ] Close/icon-only buttons have 44×44px touch target wrappers
- [ ] `aria-hidden="true"` on all decorative SVGs
