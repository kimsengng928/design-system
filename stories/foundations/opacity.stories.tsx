// hand-written
import type { Meta, StoryObj } from "@storybook/react-vite"

import { TokenTable } from "@/stories/lib/token-table"

const meta = { title: "Foundations/Opacity", tags: ["autodocs", "!manifest"], parameters: { layout: "padded" } } satisfies Meta
export default meta
type Story = StoryObj<typeof meta>

export const Scale: Story = {
  tags: ["!dev"],
  name: "Opacity",
  render: () => <TokenTable group="opacity" cls={(k) => `opacity-${k}`} preview={(k) => <div className={`h-6 w-24 rounded-sm bg-primary opacity-${k}`} />} />,
}
