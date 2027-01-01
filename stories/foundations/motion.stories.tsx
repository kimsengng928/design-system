// hand-written
import * as React from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"

import { Button } from "@/components/ui/button"
import { TokenTable } from "@/stories/lib/token-table"

const meta = { title: "Foundations/Motion", tags: ["autodocs", "!manifest"], parameters: { layout: "padded" } } satisfies Meta
export default meta
type Story = StoryObj<typeof meta>

function Demo({ cls }: { cls: string }) {
  const [on, setOn] = React.useState(false)
  return (
    <div className="flex items-center gap-3">
      <Button size="xs" variant="outline" onClick={() => setOn((v) => !v)}>Play</Button>
      <div className="relative h-2 w-40 rounded-full bg-muted">
        <div className={`absolute top-0 size-2 rounded-full bg-primary transition-transform ${cls} ${on ? "translate-x-38" : ""}`} />
      </div>
    </div>
  )
}

export const Duration: Story = {
  tags: ["!dev"],
  name: "Duration",
  render: () => <TokenTable group="transition-duration" cls={(k) => `duration-${k}`} preview={(k) => <Demo cls={`duration-${k}`} />} />,
}
export const Easing: Story = {
  tags: ["!dev"],
  name: "Easing",
  render: () => <TokenTable group="ease" cls={(k) => `ease-${k}`} preview={(k) => <Demo cls={`duration-700 ease-${k}`} />} />,
}
