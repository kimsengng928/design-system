# Dialog

Modal window over the page.

## When to use

- Focused tasks that need the user's full attention without leaving the page: short forms, details, settings

## When not to use

- Confirming destructive actions: use Alert Dialog
- Long or complex flows: use a page
- Mobile-first bottom panels: use Drawer
- Side panels: use Sheet

## Options

- DialogHeader (DialogTitle, DialogDescription), content, DialogFooter
- showCloseButton to hide the X when needed

## Accessibility and content

- Every dialog needs a DialogTitle (can be visually hidden)
- Focus is trapped inside; Escape closes
- Don't open a dialog from another dialog
