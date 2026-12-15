# Alert Dialog

Modal that interrupts the user to confirm an important action.

## When to use

- Confirming a destructive or irreversible action (delete, discard, sign out of all devices)
- Any decision the user must make before continuing

## When not to use

- General information or forms: use Dialog
- Non-blocking feedback: use Sonner (toast) or Alert

## Options

- `size="default"` or `"sm"` (compact, for short confirmations)
- Use AlertDialogAction for the confirming button; give destructive actions `variant="destructive"`

## Accessibility and content

- Title states the action as a question ("Delete this project?")
- Description explains the consequence
- Name buttons with the verb ("Delete", "Cancel"), never "Yes" / "No"
- Focus starts on Cancel; Escape closes
