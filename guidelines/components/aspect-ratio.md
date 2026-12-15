# Aspect Ratio

Keeps content (image, video) at a fixed width-to-height ratio.

## When to use

- Images, videos, maps or embeds that must keep a fixed shape while resizing

## When not to use

- Text content (it will overflow)
- Layouts where height should follow content

## Options

- `ratio={16 / 9}`, {4 / 3}, {1} and so on
- Put an image with object-cover inside to crop rather than stretch

## Accessibility and content

- Always give images meaningful alt text, or `alt=""` if decorative
