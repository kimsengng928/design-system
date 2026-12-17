# Spacing

Every padding, margin, gap and size comes from the spacing scale in `tokens/primitive.tokens.json`. Each step is a multiple of **2px**, and the step name is the Tailwind class suffix: `gap-2` is 8px, `p-4` is 16px, `gap-0.5` is 2px.

## How to use

- Use the class for the step: `p-4`, `gap-2`, `mt-6`, `size-8`.
- Small steps go up by 2px (`0.5` to `3.5`: 2, 4, 6, 8, 10, 12, 14px), then by 4px or more.
- Common choices: `gap-1`/`gap-1.5` (4–6px) inside a control, between icon and label; `gap-2` (8px) between related items; `gap-4` (16px) between fields in a form; `gap-6` (24px) between sections inside a card; `gap-8` and up between page sections.
- Inside components, keep the spacing the component already has.

## When not to use

- Never use arbitrary values such as `p-[13px]`, `gap-[7px]` or `mt-[1.1rem]`, or inline `style={{ margin: ... }}`. If no step fits, use the nearest one, or ask for a new step.
