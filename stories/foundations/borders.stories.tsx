// hand-written
import type { Meta, StoryObj } from "@storybook/react-vite"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { TokenTable } from "@/stories/lib/token-table"

const meta = { tags: ["!manifest"], title: "Foundations/Borders", parameters: { layout: "padded" } } satisfies Meta
export default meta
type Story = StoryObj<typeof meta>

export const Semantic: Story = {
  tags: ["!dev"],
  name: "Default border and focus ring",
  render: () => (
    <div className="grid gap-6">
      <div className="flex items-center gap-4">
        <div className="h-10 w-24 rounded-md border" />
        <span className="text-sm text-muted-foreground"><code>border</code> uses <code>--border-width</code> (1px)</span>
      </div>
      <div className="flex items-center gap-4">
        <Button variant="outline" className="border-ring ring-focus ring-ring/50">Focused</Button>
        <Input aria-label="Focused input" className="w-48 border-ring ring-focus ring-ring/50" defaultValue="Focused" />
        <span className="text-sm text-muted-foreground"><code>ring-focus</code> uses <code>--focus-ring-width</code> (2px)</span>
      </div>
    </div>
  ),
}
export const Border: Story = {
  tags: ["!dev"],
  name: "Border width",
  render: () => <TokenTable group="border-width" cls={(k) => `border-${k}`} preview={(k) => <div className={`h-8 w-24 rounded-md border-${k}`} />} />,
}
export const Ring: Story = {
  tags: ["!dev"],
  name: "Ring width",
  render: () => <TokenTable group="ring-width" cls={(k) => `ring-${k}`} preview={(k) => <div className={`m-2 h-8 w-24 rounded-md ring-ring/50 ring-${k}`} />} />,
}
export const Outline: Story = {
  tags: ["!dev"],
  name: "Outline width",
  render: () => <TokenTable group="outline-width" cls={(k) => `outline-${k}`} preview={(k) => <div className={`m-2 h-8 w-24 rounded-md outline-ring outline-${k}`} />} />,
}
