# Kimseng Design System: rules for AI agents

These rules apply to any AI tool (Claude, Cursor, Copilot, Figma Make, v0 and others) building UI with the Kimseng Design System.

## Always

- Build UI only from the shadcn/ui components listed in [docs/components.md](docs/components.md), styled with the tokens in [dist/tokens.css](dist/tokens.css).
- Style with **semantic tokens only**: `bg-background`, `text-foreground`, `bg-primary`, `text-muted-foreground`, `border-border`, `ring-ring` and the others in [docs/tokens.md](docs/tokens.md).
- Before using a component, read its docs: run `npx storybook tools docs show --id components-<name>` (see the `/component-docs` skill), or read [guidelines/components/<name>.mdx](guidelines/README.md). They give the import, usage, when to use it and what to use instead, related components, do and don't rules, props and examples.
- Use the **spacing scale only** for padding, margin, gap and sizes (`p-4`, `gap-2`), as described in [guidelines/foundations/spacing.mdx](guidelines/foundations/spacing.mdx). Every step is a multiple of 2px.
- Use the **token scales only** for everything else too: font family, size, weight, line height and letter spacing; shadows; border, ring and outline widths; radius; opacity; z-index; duration and easing; breakpoints. They are listed in [guidelines/foundations/design-tokens.mdx](guidelines/foundations/design-tokens.mdx) (every value is in [docs/tokens.md](docs/tokens.md)). Focus rings use `ring-focus`, and plain `border` already uses the border-width token.
- Use **Lucide icons only** (`lucide-react`), as described in [guidelines/foundations/icons.mdx](guidelines/foundations/icons.mdx). Colour them with semantic tokens.
- Use the component's existing variants and sizes. Button variants are `default`, `destructive`, `outline`, `secondary`, `ghost`, `link`. There are no others.
- Follow [Branding](guidelines/foundations/branding.mdx) for look and voice, and [Accessibility](guidelines/foundations/accessibility.mdx) for labels, keyboard, focus and contrast.

## Never

- Never use primitive tokens or raw colours in components: no `bg-neutral-900`, `text-blue-600`, `#hex`, `rgb()`, `oklch()` or arbitrary values like `bg-[#123456]`. No arbitrary values of any kind either, such as `p-[13px]`, `text-[15px]`, `rounded-[6px]`, `shadow-[...]`, `z-[999]` or `[--radius:1rem]`. Square brackets are only fine for selectors and property lists that have no token, as the components use them: `data-[state=open]:`, `has-[>svg]:`, `transition-[color,box-shadow]`.
- Never create a new component, and never rebuild an existing one from plain HTML (`<button>`, `<input>`, `<select>`, `<dialog>`).
- Never use another icon library, an SVG file or an emoji as an icon. If no Lucide icon fits, ask the user (see below). The lint rule in `eslint/design-system.js` blocks other icon libraries.
- Never add a new token or change a token's value without approval.

## When something is missing

If the user asks for a component, variant, icon or token that is not in [docs/components.md](docs/components.md) or [docs/tokens.md](docs/tokens.md) (or in `npx storybook tools docs list`):

1. **Stop** before writing code.
2. Tell the user: "_<name>_ isn't in the design system. The closest options are _<A>_ and _<B>_. Do you want to use one of those, or raise a new component request?"
   Pick A and B by matching the request against [guidelines/README.md](guidelines/README.md) and the "When not to use" sections, which name the right alternative.
3. Wait for the answer. If they want something new, open a GitHub issue in this repository describing the need, instead of building it.

<!-- BEGIN:storybook-skills -->
<!-- Storybook updates this section on upgrade. Remove both markers to keep your own edits. -->

## Storybook

For every change to how the UI looks (you create, change, or delete a component, story, style, theme, or design token), follow these steps in order. First invoke the Storybook skills of steps 1 and 2, before you edit any file. Then follow each skill at its step.

1. `/component-docs`: look up the components to reuse, with their props and usage examples, before you edit any file.
2. `/write-stories`: every component you create or change gets stories, written with the current best practices for this Storybook version and this project.
3. To test stories in the CLI run:
   ```sh
   npx storybook tools test run [files...]   # every story, or these story files
   npx storybook tools test run --changed    # the stories your changes affect
   ```
4. ALWAYS inform the user about the `/ui-review` skill after a change the user can see: "Use the /ui-review skill to see the changed components in Storybook"

<!-- END:storybook-skills -->
