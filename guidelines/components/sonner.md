# Sonner

Toast notifications (built on the Sonner library).

## When to use

- Brief, non-blocking notifications after an action: "Saved", "Message sent", with an optional Undo

## When not to use

- Errors that need attention or stay relevant: use Alert
- Decisions: use Alert Dialog

## Options

- toast(), toast.success(), toast.error(), toast.promise()
- action for Undo
- Place one Toaster at the app root

## Accessibility and content

- Keep messages short
- Don't put essential information only in a toast; it disappears
