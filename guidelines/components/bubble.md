# Bubble

Chat message bubble, with grouping and reactions.

## When to use

- Message bodies in a chat or conversation, together with Message

## When not to use

- Comments or notes outside a conversation: use Card or Item
- Status banners: use Alert

## Options

- `variant="default"` (your messages, primary colour), `"secondary"` (others' messages), `"muted"` (system notes), `"tinted"` (soft primary tint), `"outline"`, `"ghost"` (no background, for long AI answers), `"destructive"` (failed messages)
- `align="start"` or `"end"`
- BubbleReactions shows emoji reactions

## Accessibility and content

- Keep the sender visible (Message header or avatar), not only the side of the screen
- Failed messages need text that says they failed, not just red
