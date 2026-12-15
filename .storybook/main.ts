import { fileURLToPath } from "node:url"
import type { StorybookConfig } from "@storybook/react-vite"
import tailwindcss from "@tailwindcss/vite"

const root = fileURLToPath(new URL("..", import.meta.url))

const config: StorybookConfig = {
  stories: ["../stories/**/*.mdx", "../stories/**/*.stories.@(ts|tsx)"],
  addons: ["@storybook/addon-docs", "@storybook/addon-themes"],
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
}

export default config
