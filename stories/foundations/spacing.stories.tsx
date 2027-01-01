// hand-written
import type { Meta, StoryObj } from "@storybook/react-vite"

import primitive from "@/tokens/primitive.tokens.json"

type Token = { $value: string; $description?: string }
const STEPS = Object.entries(primitive.spacing).filter(([k]) => !k.startsWith("$") && k !== "base")
  // JSON puts whole-number keys first; sort by step value so 0.5, 1.5 ... sit in order.
  .sort(([a], [b]) => parseFloat(a.replace("-", ".")) - parseFloat(b.replace("-", "."))) as [string, Token][]

const meta = {
  // Token tables, not a component: keep them out of the component list agents read.
  tags: ["!manifest"],
  title: "Foundations/Spacing",
  parameters: { layout: "padded" },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const Scale: Story = {
  tags: ["!dev"],
  name: "Scale",
  render: () => (
    <div className="grid gap-1">
      <div className="grid grid-cols-[4rem_7rem_5rem_1fr] gap-4 px-2 pb-2 text-xs font-medium text-muted-foreground">
        <span>Step</span>
        <span>Class</span>
        <span>Pixels</span>
        <span />
      </div>
      {STEPS.map(([key, t]) => {
        const step = key.replace("-", ".")
        const cssVar = `--spacing-${step.replace(".", "\\.")}`
        return (
          <div key={key} className="grid grid-cols-[4rem_7rem_5rem_1fr] items-center gap-4 rounded-md px-2 py-1 hover:bg-muted">
            <code className="text-sm">{step}</code>
            <code className="text-xs text-muted-foreground">gap-{step}</code>
            <span className="text-xs">{t.$description}</span>
            <div className="h-4 rounded-sm bg-primary" style={{ width: `var(${cssVar})` }} />
          </div>
        )
      })}
    </div>
  ),
}
