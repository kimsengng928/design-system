# Attachment

File or media attachment card with title, description and actions (chat and messaging).

## When to use

- Showing files or media attached to a message, form or record, including upload progress

## When not to use

- General file lists in a page: use Item or Table
- Image galleries: use Carousel or a grid of Aspect Ratio images

## Options

- `variant="icon"` (file type icon) or `"image"` (thumbnail)
- `size="default"`, `"sm"`, `"xs"`
- `orientation="horizontal"` or `"vertical"`
- `state="idle"`, `"uploading"`, `"processing"`, `"error"`, `"done"` drives the status display

## Accessibility and content

- Show the file name and size in AttachmentTitle / AttachmentDescription
- Give icon-only actions (remove, download) an aria-label
