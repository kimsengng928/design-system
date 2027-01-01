// hand-written
import type { Meta, StoryObj } from "@storybook/react-vite"

import { TokenTable } from "@/stories/lib/token-table"

const meta = { title: "Foundations/Breakpoints", tags: ["autodocs", "!manifest"], parameters: { layout: "padded" } } satisfies Meta
export default meta
type Story = StoryObj<typeof meta>

const PX: Record<string, string> = { sm: "640px", md: "768px", lg: "1024px", xl: "1280px", "2xl": "1536px" }

export const Scale: Story = {
  tags: ["!dev"],
  name: "Breakpoints",
  render: () => (
    <TokenTable
      group="breakpoint"
      cls={(k) => `${k}:`}
      preview={(k) => <span className="text-sm text-muted-foreground">Applies from {PX[k]} wide and up</span>}
    />
  ),
}
