# Alert

Inline message that calls attention to information or an error.

## When to use

- Inline, persistent messages tied to a section of the page: warnings, errors, important notes

## When not to use

- Temporary confirmations ("Saved"): use Sonner
- Messages that need a decision: use Alert Dialog
- Field-level validation: use Field's error message

## Options

- `variant="default"` for information
- `variant="destructive"` for errors and problems
- Add an icon before AlertTitle for faster scanning

## Accessibility and content

- Keep the title to one line and the description short
- Say what happened and what to do next
- Don't rely on colour alone: the title should state the type
