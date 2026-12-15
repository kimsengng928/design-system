# Field

Form field layout: label, control, description and error message.

## When to use

- Laying out any form control with its label, description and error message

## When not to use

- Not needed for standalone buttons

## Options

- `orientation="vertical"`, `"horizontal"` or `"responsive"`
- FieldSet and FieldLegend to group related fields
- FieldError shows validation messages
- FieldSeparator between groups

## Accessibility and content

- Every control has a FieldLabel
- Errors say how to fix the problem
- Mark the field invalid (aria-invalid) when it has an error
