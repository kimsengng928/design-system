// hand-written
import type { Meta, StoryObj } from "@storybook/react-vite"

import { TokenTable } from "@/stories/lib/token-table"

const meta = { title: "Foundations/Z-index", tags: ["autodocs", "!manifest"], parameters: { layout: "padded" } } satisfies Meta
export default meta
type Story = StoryObj<typeof meta>

const USE: Record<string, string> = {
  "0": "Base content",
  "10": "Raised content inside a component (sticky headers, handles)",
  "20": "Sidebar, sticky bars",
  "50": "Overlays: dialogs, sheets, drawers, popovers, menus, tooltips",
}

export const Scale: Story = {
  tags: ["!dev"],
  name: "Z-index",
  render: () => <TokenTable group="z-index" cls={(k) => `z-${k}`} preview={(k) => <span className="text-sm text-muted-foreground">{USE[k] ?? ""}</span>} />,
}
