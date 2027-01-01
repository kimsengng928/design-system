# Kimseng Design System

Built on shadcn/ui.

One source of truth for colours, radius and components, so every app, and every AI tool that builds apps, uses the same design system.

It uses **shadcn/ui** as its foundation and adds two token layers on top:

```
Primitive tokens          Semantic tokens                Components
(raw values)        →     (purpose)                →     (shadcn/ui)
color.neutral.900         --primary                       Button: bg-primary
color.red.600             --destructive                   Alert: text-destructive
color.alpha.white-10      --border (dark)                 Card: border, bg-card
```

- **Primitive tokens** hold raw values and have no meaning: colour ramps (the Tailwind CSS v4 palette that shadcn's themes are made from), the spacing scale (multiples of 2px, named like Tailwind's `gap-2`, `p-4`), and the corner radius scale (Tailwind's `rounded-xs` to `rounded-4xl`).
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
| `docs/components.md` | All 61 components, what each is for, and the semantic tokens it uses |
| `docs/component-token-map.json` | The same component map as data, for tools and AI agents |
| `guidelines/` | Usage guidelines, one file per component: when to use it, when to use something else, options, accessibility. Shown on each Storybook page and read by AI agents |
| `components/ui/` | The design system's own copy of all 61 shadcn components, changed so every colour comes from a token (see below) |
| `stories/`, `.storybook/` | Storybook: one page per component with all its variants, plus Foundations (colours, radius, typography) |
| `eslint/design-system.js` | Shared lint rules for apps. Blocks icon libraries other than Lucide |
| `AGENTS.md` | Rules for AI agents: use only these components and tokens, and ask before inventing anything |
| `scripts/` | Build and mapping scripts (Node 20+, no dependencies) |

## Storybook

Storybook shows every component and its variants, plus the colour tokens and radius scale, with a light/dark switch in the toolbar.

- **Online:** published to GitHub Pages by `.github/workflows/storybook.yml` on every push to `main`.
- **On your computer:** `npm install`, then `npm run storybook` and open http://localhost:6006.

Most stories started as shadcn/ui's own examples. Each story holds its example code inline, so Storybook's docs and MCP server show agents real usage code. Story files are maintained by hand; `npm run import-examples -- <path to a shadcn-ui checkout>` only adds story files for components that have none yet.

## Use it in an app

1. Set up shadcn/ui in the app as usual (`npx shadcn@latest init`), then add components (`npx shadcn@latest add button card ...`).
2. Replace the added files in the app's `components/ui/` with the versions from this repo's `components/ui/`, so the token fixes below are included.
3. Use only Lucide icons (`lucide-react`), and add the shared lint rules to the app's `eslint.config.js`: `import designSystem from "@kimsengng928/design-system/eslint"` then `export default [...designSystem]`.
4. Replace the `:root`, `.dark` and `@theme inline` blocks in the app's `globals.css` with the contents of `dist/tokens.css`.
5. Copy `AGENTS.md` into the app (or reference it from the app's own `AGENTS.md` / `CLAUDE.md`), so AI tools follow the same rules.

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

After changing a component in `components/ui/`, re-run the scan:

```
node scripts/map-components.mjs components/ui "components/ui in this repo"
```

## Is this the standard way?

Mostly yes, with one addition:

- **Primitive → semantic → component** is the common way to structure tokens in design systems, and the token files use the W3C DTCG format, which Figma variables, Tokens Studio and Style Dictionary can read.
- **shadcn on its own has only the semantic layer.** Its themes put raw colour values straight into `--primary`, `--border` and so on. Pointing those at Tailwind's colour scale (primitives) is a common extension, not something shadcn does by default. It changes nothing visually, but makes theming and Figma alignment easier.
- **Light and dark as two files** is a common convention, because DTCG has no standard way to express modes yet.
- **Gaps:** out of the box, a few shadcn components hardcode colours. This repo's copies link them to tokens instead:

| Component | shadcn original | Now uses | Points to |
|---|---|---|---|
| Dialog, Alert Dialog, Drawer, Sheet backdrop | `bg-black/50` | `bg-overlay` (new token) | `color.alpha.black-50` |
| Button and Badge, destructive variant | `text-white` | `text-destructive-foreground` (new token) | `color.white` |
| Slider thumb | `bg-white` | `bg-background` (existing token) | `color.white` in light, `color.neutral.950` in dark |

Chat bubbles calculate a lighter tint from `--primary`. That already follows the theme, so it is left as it is.
