import * as React from "react"
import type { Preview } from "@storybook/react-vite"
import { Description, DocsContainer, Markdown, Stories, Title, useOf, type DocsContainerProps } from "@storybook/addon-docs/blocks"
import { GLOBALS_UPDATED } from "storybook/internal/core-events"
import { themes } from "storybook/theming"
import { withThemeByClassName } from "@storybook/addon-themes"

import { Toaster } from "../components/ui/sonner"
import { TooltipProvider } from "../components/ui/tooltip"

import "../stories/storybook.css"

// Docs pages have their own (white) background, so switch the docs theme with the toolbar too.
function ThemedDocsContainer(props: React.PropsWithChildren<DocsContainerProps>) {
  const context = props.context as unknown as {
    channel: { on: (e: string, f: (a: { globals: Record<string, unknown> }) => void) => void; off: (e: string, f: unknown) => void }
    store?: { userGlobals?: { globals?: Record<string, unknown> } }
  }
  const [theme, setTheme] = React.useState(context.store?.userGlobals?.globals?.theme ?? "Light")
  React.useEffect(() => {
    const onChange = ({ globals }: { globals: Record<string, unknown> }) => setTheme(globals.theme ?? "Light")
    context.channel.on(GLOBALS_UPDATED, onChange)
    return () => context.channel.off(GLOBALS_UPDATED, onChange)
  }, [context.channel])
  return <DocsContainer {...props} theme={theme === "Dark" ? themes.dark : themes.light} />
}

// Usage guidelines live in guidelines/components/<name>.md (also read by AI agents).
// Each component's docs page shows its file under the title.
const GUIDELINES = import.meta.glob("../guidelines/*/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>

function Usage() {
  const { preparedMeta } = useOf("meta")
  const [section, name = ""] = preparedMeta.title.split("/")
  const slug = name.toLowerCase().replace(/\s+/g, "-")
  const folder = { Components: "components", Foundations: "foundations" }[section]
  const md = folder ? GUIDELINES[`../guidelines/${folder}/${slug}.md`] : undefined
  if (!md) return <Description />
  // Drop the file's own H1; the page already shows the title.
  return <Markdown>{md.replace(/^# .*\n+/, "")}</Markdown>
}

// After a new version is published, an open tab may ask for files that no longer exist.
// Reload once to pick up the new version instead of showing an error.
if (typeof window !== "undefined") {
  const retry = () => {
    if (!sessionStorage.getItem("ds-reloaded")) {
      sessionStorage.setItem("ds-reloaded", "1")
      window.location.reload()
    }
  }
  window.addEventListener("vite:preloadError", retry)
  window.addEventListener("unhandledrejection", (e) => {
    if (String(e.reason?.message ?? e.reason).includes("dynamically imported module")) retry()
  })
  window.addEventListener("load", () => setTimeout(() => sessionStorage.removeItem("ds-reloaded"), 5000))
}

const preview: Preview = {
  parameters: {
    layout: "centered",
    controls: { expanded: true },
    backgrounds: { disable: true },
    docs: {
      container: ThemedDocsContainer,
      // One page per component: title, description, then every variant in turn.
      page: () => (
        <>
          <Title />
          <Usage />
          <Stories title="Examples" includePrimary />
        </>
      ),
    },
    options: {
      storySort: {
        order: ["Introduction", "Foundations", ["Colors", "Typography", "Spacing", "Radius", "Borders", "Shadows", "Opacity", "Z-index", "Motion", "Breakpoints", "Icons"], "Components", "Patterns"],
      },
    },
  },
  decorators: [
    // App-level providers that shadcn expects at the root of an app.
    // Centered stories also get a fixed-width frame: without it, examples that use
    // w-full (Accordion, Tabs, forms) shrink to fit their content and change width
    // as they open and close.
    (Story, context) => (
      <TooltipProvider>
        {context.parameters.layout === "fullscreen" ? (
          <Story />
        ) : (
          <div className="mx-auto flex w-full max-w-2xl justify-center">
            <Story />
          </div>
        )}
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
