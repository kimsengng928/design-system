# Accordion

Stacked headings that expand to show or hide content.

## When to use

- FAQs, settings groups or long pages where people only need one or two sections at a time
- Progressive disclosure of secondary detail under clear headings

## When not to use

- Content most people need to read: show it openly instead
- Switching between views of the same data: use Tabs
- A single show/hide section: use Collapsible

## Options

- `type="single"` opens one item at a time; add collapsible to allow closing it
- `type="multiple"` lets several items stay open
- defaultValue sets which items start open

## Accessibility and content

- Write headings as short, scannable labels
- Triggers are buttons, so they work with keyboard (Enter/Space) and screen readers out of the box
- Don't put interactive controls inside the trigger
