import remarkGfm from "remark-gfm"
import { fileURLToPath } from "node:url"
import type { StorybookConfig } from "@storybook/react-vite"
import tailwindcss from "@tailwindcss/vite"

const root = fileURLToPath(new URL("..", import.meta.url))

const config: StorybookConfig = {
  stories: ["../stories/**/*.mdx", "../guidelines/**/*.mdx", "../stories/**/*.stories.@(ts|tsx)"],
  addons: [
    // remark-gfm renders Markdown tables in the MDX docs pages.
    { name: "@storybook/addon-docs", options: { mdxPluginOptions: { mdxCompileOptions: { remarkPlugins: [remarkGfm] } } } },
    "@storybook/addon-themes", "@storybook/addon-a11y", "@storybook/addon-vitest", "@storybook/addon-mcp"],
  framework: { name: "@storybook/react-vite", options: {} },
  async viteFinal(config) {
    config.plugins = [...(config.plugins ?? []), tailwindcss()]
    config.resolve ??= {}
    config.resolve.alias = [
      // Examples copied from shadcn use a few Next.js imports; these stand in for them.
      { find: "next/link", replacement: `${root}stories/lib/next-link.tsx` },
      { find: "next/image", replacement: `${root}stories/lib/next-image.tsx` },
      { find: /^@\//, replacement: root },
    ]
    return config
  },
  storySorts: [{ order: ["Introduction", "Foundations", ["Design tokens", "Colors", "Typography", "Spacing", "Radius", "Borders", "Shadows", "Opacity", "Z-index", "Motion", "Breakpoints", "Icons", "Branding", "Accessibility"], "Components", "Patterns"] }],
}

export default config
