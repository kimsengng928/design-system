# Button

Triggers an action. Variants: default, destructive, outline, secondary, ghost, link.

## When to use

- Triggering an action: submit, save, open a dialog, start a flow

## When not to use

- Navigating to another page: use a link (or Button asChild with an `<a>`)
- Switching a setting on or off: use Switch or Toggle

## Options

- `variant="default"` for the main action (one per area)
- `"secondary"` for other actions
- `"outline"` for low-emphasis actions next to the main one
- `"ghost"` for toolbar and icon buttons
- `"destructive"` for delete or irreversible actions
- `"link"` for inline text actions
- `size="xs"`, `"sm"`, `"default"`, `"lg"`, or `"icon"`, `"icon-xs"`, `"icon-sm"`, `"icon-lg"` for icon-only buttons

## Accessibility and content

- Start labels with a verb ("Save changes")
- Icon-only buttons need an aria-label
- Use disabled sparingly; explain why an action isn't available
