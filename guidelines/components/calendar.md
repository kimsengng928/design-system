# Calendar

Date picker grid for choosing a date or range.

## When to use

- Picking a date or a date range, usually inside a Popover as a date picker

## When not to use

- Typing a known date such as a birthday: use Input with a date format
- Showing events over time: a calendar view needs a different component

## Options

- `mode="single"`, `"multiple"` or `"range"`
- `captionLayout="dropdown"` for quick month/year jumps
- disabled to block dates (past dates, weekends)

## Accessibility and content

- Supports arrow-key navigation
- Always show the chosen date as text next to the trigger
