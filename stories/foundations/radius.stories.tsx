// hand-written
import type { Meta, StoryObj } from "@storybook/react-vite"

import { TokenTable } from "@/stories/lib/token-table"

const meta = {
  title: "Foundations/Radius",
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "Corner radius scale (Tailwind's defaults). Every component uses these classes. The semantic --radius token points to rounded-lg for the few places that read the variable directly.",
      },
    },
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const Scale: Story = {
  tags: ["!dev"],
  name: "Scale",
  render: () => (
    <TokenTable group="radius" cls={(k) => `rounded-${k}`} preview={(k) => <div className={`h-12 w-20 border bg-muted rounded-${k}`} />} />
  ),
}
