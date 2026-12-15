import type { Preview } from "@storybook/react-vite"
import { withThemeByClassName } from "@storybook/addon-themes"

import { Toaster } from "../components/ui/sonner"
import { TooltipProvider } from "../components/ui/tooltip"

import "../stories/storybook.css"

const preview: Preview = {
  parameters: {
    layout: "centered",
    controls: { expanded: true },
    backgrounds: { disable: true },
    options: {
      storySort: {
        order: ["Introduction", "Foundations", ["Colors", "Radius", "Typography"], "Components", "Patterns"],
      },
    },
  },
  decorators: [
    // App-level providers that shadcn expects at the root of an app.
    (Story) => (
      <TooltipProvider>
        <Story />
        <Toaster />
      </TooltipProvider>
    ),
    // Light / dark switch in the toolbar. Dark mode adds the .dark class, which swaps the semantic tokens.
    withThemeByClassName({
      themes: { Light: "", Dark: "dark" },
      defaultTheme: "Light",
      parentSelector: "html",
    }),
  ],
}

export default preview
