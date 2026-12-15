# Badge

Small label for status, count or category.

## When to use

- Short status, category or count labels next to content ("New", "Draft", "3")

## When not to use

- Anything clickable that triggers an action: use Button
- Long text (keep to 1–3 words)
- Removable filter chips: use Toggle Group or a Button

## Options

- `variant="default"` (high emphasis), `"secondary"` (neutral), `"outline"` (subtle), `"destructive"` (errors), `"ghost"`, `"link"`
- Use asChild to render as a link when the badge navigates

## Accessibility and content

- Don't use colour as the only signal; the text must say the status
- Keep wording consistent across the product (one word per status)
