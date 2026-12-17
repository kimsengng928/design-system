# Borders

Border, ring and outline widths come from tokens. The plain `border` class (and `border-t`, `border-b`, dividers) uses the semantic `--border-width` (1px). Focus rings use `ring-focus`, which reads `--focus-ring-width` (3px).

## How to use

- Default borders: `border` with `border-border` (or `border-input` on form controls).
- Focus: `focus-visible:ring-focus focus-visible:ring-ring/50 focus-visible:border-ring`, the same pattern as every component.
- Other widths: `border-2`, `ring-2`, `outline-1` and so on, from the scale below.

## When not to use

- Never use arbitrary widths such as `border-[3px]` or `ring-[3px]`. Use `ring-focus` for focus rings.
