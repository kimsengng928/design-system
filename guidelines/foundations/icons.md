# Icons

The design system uses **[Lucide](https://lucide.dev)** (`lucide-react`), the icon set shadcn/ui is built with. It is the only icon set allowed. Other icon libraries are blocked by the lint rule in `eslint/design-system.js`.

## How to use

- Import icons by name with the `Icon` suffix: `import { SearchIcon } from "lucide-react"`.
- Icons take the text colour (`currentColor`), so colour them with semantic tokens: `text-muted-foreground`, `text-destructive`. Never use primitive or raw colours.
- Inside components (Button, Badge, menus, inputs) icons are sized automatically to `size-4` (16px). Don't set a size there unless the design calls for it.
- On their own, use `size-4` (16px) for inline text and controls, `size-5` (20px) for navigation, and `size-6` (24px) or larger for empty states and illustrations.
- Keep the default stroke width (2).

## When not to use

- Don't add icons from another library, an SVG file or an emoji. If no Lucide icon fits, raise a new icon request instead.
- Don't use an icon on its own where a word is clearer.
- Brand logos (GitHub, Google and so on) aren't part of Lucide. Use the brand's official logo file, not an icon library.

## Accessibility and content

- Decorative icons next to text should be hidden from screen readers with `aria-hidden="true"`; the text already says what it means.
- Icon-only buttons need an `aria-label` (and usually a Tooltip) that says what the button does.
- Use the same icon for the same meaning everywhere (for example, always `TrashIcon` for delete).
