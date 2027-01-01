// hand-written
import type { Meta, StoryObj } from "@storybook/react-vite"

import { TokenTable } from "@/stories/lib/token-table"

const meta = { title: "Foundations/Shadows", tags: ["autodocs", "!manifest"], parameters: { layout: "padded" } } satisfies Meta
export default meta
type Story = StoryObj<typeof meta>

const box = "h-10 w-24 rounded-md bg-card"

export const Shadow: Story = {
  tags: ["!dev"],
  name: "Shadow",
  render: () => <TokenTable group="shadow" cls={(k) => `shadow-${k}`} preview={(k) => <div className={`${box} shadow-${k}`} />} />,
}
export const Inset: Story = {
  tags: ["!dev"],
  name: "Inset shadow",
  render: () => <TokenTable group="inset-shadow" cls={(k) => `inset-shadow-${k}`} preview={(k) => <div className={`${box} border inset-shadow-${k}`} />} />,
}
export const Drop: Story = {
  tags: ["!dev"],
  name: "Drop shadow",
  render: () => <TokenTable group="drop-shadow" cls={(k) => `drop-shadow-${k}`} preview={(k) => <div className={`${box} drop-shadow-${k}`} />} />,
}
