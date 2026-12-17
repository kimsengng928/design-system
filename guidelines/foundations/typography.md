# Typography

Font family, size, weight, line height and letter spacing all come from tokens (Tailwind's defaults, as shadcn uses them). Headings use `font-heading`, which points to the body font until a brand font is set.

## How to use

- Body text: `text-sm` (14px) in app UI, `text-base` (16px) for longer reading.
- Labels, helper and meta text: `text-xs` or `text-sm` with `text-muted-foreground`.
- Weights: `font-normal` for body, `font-medium` for labels, buttons and titles, `font-semibold` for headings. Avoid `font-bold` and heavier in UI.
- Headings: `font-heading` with `text-lg` to `text-4xl` and `tracking-tight` for large sizes.
- To change the brand font, change `font.sans` (or point `font-heading` to another family) in the token files.

## When not to use

- Never use arbitrary sizes or weights such as `text-[15px]` or `font-[550]`, and never set `font-family` inline.
