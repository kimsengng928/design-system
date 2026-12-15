# Design system (built on shadcn/ui)

One source of truth for colours, radius and components, so every app, and every AI tool that builds apps, uses the same design system.

It uses **shadcn/ui** as its foundation and adds two token layers on top:

```
Primitive tokens          Semantic tokens                Components
(raw values)        →     (purpose)                →     (shadcn/ui)
color.neutral.900         --primary                       Button: bg-primary
color.red.600             --destructive                   Alert: text-destructive
color.alpha.white-10      --border (dark)                 Card: border, bg-card
```

- **Primitive tokens** hold raw values and have no meaning. The colour ramps are the Tailwind CSS v4 palette that shadcn's own themes are made from.
- **Semantic tokens** describe a purpose (`primary`, `muted-foreground`, `border`). They have the same names as shadcn's CSS variables, so every shadcn component works with them unchanged. Each one points to a primitive, with a different primitive in light and dark mode.
- **Components** use semantic tokens only. [docs/components.md](docs/components.md) lists every shadcn component and the tokens it uses.

The default values reproduce shadcn's **Neutral** theme exactly (checked token by token against shadcn's source, light and dark).

## What's in the repo

| Path | What it is |
|---|---|
| `tokens/primitive.tokens.json` | Primitive tokens in the W3C Design Tokens (DTCG) format |
| `tokens/semantic.light.tokens.json` | Semantic tokens for light mode, each referencing a primitive |
| `tokens/semantic.dark.tokens.json` | Semantic tokens for dark mode |
| `dist/tokens.css` | Generated CSS for apps: primitives, semantic tokens and the Tailwind v4 mapping. Replaces the colour block of shadcn's `globals.css` |
| `docs/tokens.md` | Every semantic token, its purpose, and the primitive it points to in light and dark |
| `docs/components.md` | All 61 shadcn components, what each is for, and the semantic tokens it uses |
| `docs/component-token-map.json` | The same component map as data, for tools and AI agents |
| `AGENTS.md` | Rules for AI agents: use only these components and tokens, and ask before inventing anything |
| `scripts/` | Build and mapping scripts (Node 20+, no dependencies) |

## Use it in an app

1. Set up shadcn/ui in the app as usual (`npx shadcn@latest init`), then add components (`npx shadcn@latest add button card ...`).
2. Replace the `:root`, `.dark` and `@theme inline` blocks in the app's `globals.css` with the contents of `dist/tokens.css`.
3. Copy `AGENTS.md` into the app (or reference it from the app's own `AGENTS.md` / `CLAUDE.md`), so AI tools follow the same rules.

## Change the theme

Edit which primitive a semantic token points to, for example make `primary` your brand colour:

```json
// tokens/semantic.light.tokens.json
"primary": { "$value": "{color.blue.600}" }
```

Then rebuild:

```
npm run tokens
```

To add your own brand ramp, add it to `tokens/primitive.tokens.json` (for example `color.brand.50` to `color.brand.950`) and point semantic tokens at it.

## Refresh the component map

When shadcn adds or changes components, re-run the scan against a checkout of shadcn/ui (or your app's `components/ui` folder):

```
node scripts/map-components.mjs path/to/shadcn-ui/apps/v4/registry/new-york-v4/ui "shadcn-ui/ui (commit abc123)"
```

## Is this the standard way?

Mostly yes, with one addition:

- **Primitive → semantic → component** is the common way to structure tokens in design systems, and the token files use the W3C DTCG format, which Figma variables, Tokens Studio and Style Dictionary can read.
- **shadcn on its own has only the semantic layer.** Its themes put raw colour values straight into `--primary`, `--border` and so on. Pointing those at Tailwind's colour scale (primitives) is a common extension, not something shadcn does by default. It changes nothing visually, but makes theming and Figma alignment easier.
- **Light and dark as two files** is a common convention, because DTCG has no standard way to express modes yet.
- **Gaps:** a few shadcn components hardcode colours (modal backdrops use `bg-black/50`, destructive buttons use `text-white`). They're listed in [docs/components.md](docs/components.md#gaps-colours-that-skip-the-tokens), with suggested tokens to add.
