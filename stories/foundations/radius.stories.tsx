// hand-written
import type { Meta, StoryObj } from "@storybook/react-vite"

const meta = {
  title: "Foundations/Radius",
  tags: ["autodocs"],
  parameters: {
    docs: { description: { component: "Corner radius. Every size is calculated from the single --radius token (0.625rem), so changing it rescales all corners. rounded-full (pills, circles) and rounded-none are fixed shapes." } },
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

const SIZES = [
  ["rounded-xs", "--radius × 0.2"],
  ["rounded-sm", "--radius × 0.6"],
  ["rounded-md", "--radius × 0.8"],
  ["rounded-lg", "--radius"],
  ["rounded-xl", "--radius × 1.4"],
  ["rounded-2xl", "--radius × 1.8"],
  ["rounded-3xl", "--radius × 2.2"],
  ["rounded-4xl", "--radius × 2.6"],
  ["rounded-full", "pill / circle"],
]

export const Scale: Story = {
  tags: ["!dev"],
  name: "Scale",
  render: () => (
    <div className="flex flex-wrap gap-6">
      {SIZES.map(([cls, note]) => (
        <div key={cls} className="grid justify-items-center gap-2">
          <div className={`size-20 border bg-muted ${cls}`} />
          <code className="text-xs">{cls}</code>
          <span className="text-[10px] text-muted-foreground">{note}</span>
        </div>
      ))}
    </div>
  ),
}
