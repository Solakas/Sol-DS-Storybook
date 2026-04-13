# Component Code Patterns

Conventions for `.tsx` component files in this project.
Follow these exactly when generating new components.

---

## File structure

```tsx
// 1. React / external imports (type-only first)
import type { HTMLAttributes } from 'react'

// 2. Internal imports (icons, sub-components, utilities)
// import { SomeIcon } from '../icons/SomeIcon'

// 3. Props interface
export interface ComponentNameProps extends HTMLAttributes<HTMLDivElement> {
  // required props first, then optional
  title: string
  body: string
  type?: 'Default' | 'Success' | 'Warning' | 'Error' | 'Info'
  className?: string
}

// 4. Component function — JSDoc block above
/**
 * ComponentName — one-sentence description of what it does.
 */
export function ComponentName({
  title,
  body,
  type = 'Default',
  className,
  ...props
}: ComponentNameProps) {
  // 5. Variant maps (objects, not switch/if chains)
  const typeStyles: Record<NonNullable<ComponentNameProps['type']>, string> = {
    Default: 'bg-[var(--color/grayscale/800)] text-[var(--color/surface/default)]',
    Success: 'bg-[var(--color/interaction/success-light)] text-[var(--color/interaction/success-dark)]',
    Warning: 'bg-[var(--color/interaction/warning-light)] text-[var(--color/interaction/warning-dark)]',
    Error:   'bg-[var(--color/interaction/error-light)] text-[var(--color/interaction/error-dark)]',
    Info:    'bg-[var(--color/interaction/info-light)] text-[var(--color/interaction/info-dark)]',
  }

  // 6. Return JSX
  return (
    <div
      className={`rounded-[var(--radius/md)] p-[var(--spacing/16)] ${typeStyles[type ?? 'Default']} ${className ?? ''}`}
      {...props}
    >
      <p className="text-sm font-bold leading-normal">{title}</p>
      <p className="text-sm leading-normal opacity-80">{body}</p>
    </div>
  )
}
```

---

## Interface conventions

| Rule | Example |
|---|---|
| Extend the correct HTML element type | `extends HTMLAttributes<HTMLDivElement>` |
| Required props have no `?` | `title: string` |
| Optional props default in destructuring | `type = 'Default'` |
| Always include `className?: string` | Allows consumer-side overrides |
| Use union types for enum props | `type?: 'Success' \| 'Error' \| 'Info'` |
| ReactNode for content slots | `iconSource?: React.ReactNode \| null` |

---

## Tailwind conventions

- Use `bg-[var(--token)]` for design-token-mapped colours — do NOT hardcode hex values
- Use `rounded-[var(--radius/md)]` for radii from the token system
- Use `p-[var(--spacing/16)]` / `gap-[var(--spacing/12)]` for token-mapped spacing
- Standard text size is `text-sm` (14px) with `leading-normal` (1.5)
- Font weight: `font-bold` for titles / labels, no class (regular) for body
- Disabled state: `disabled:pointer-events-none disabled:opacity-50`
- Focus ring: `focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2`

---

## Design token reference paths

Tokens follow the pattern `--category/subcategory/name`. Common ones:

```
Colours
  --color/surface/default        (white)
  --color/grayscale/800          (#212121)
  --color/interaction/success-light / success-dark
  --color/interaction/warning-light / warning-dark
  --color/interaction/error-light   / error-dark
  --color/interaction/info-light    / info-dark

Spacing
  --spacing/4   --spacing/8   --spacing/12   --spacing/16

Radii
  --radius/sm   --radius/md   --radius/lg   --radius/full
```

---

## Accessibility patterns

| Pattern | Code |
|---|---|
| Alert role (assertive, for errors) | `role="alert"` |
| Status role (polite, for info/success) | `role="status"` |
| Decorative icon | `aria-hidden="true"` |
| Interactive icon button | `aria-label="Dismiss alert"` |
| Visually hidden text | `<span className="sr-only">text</span>` |
| Minimum touch target (44×44) | `min-h-[44px] min-w-[44px]` |

---

## What NOT to do

- Do not hardcode hex colours — always use `var(--token/path)` via `bg-[var(--...)]`
- Do not use `useState` / `useEffect` for presentational logic that belongs in props
- Do not add error handling for impossible states (e.g., `if (!title) return null`)
- Do not create helper utilities for one-off calculations
- Do not add comments to self-evident code
