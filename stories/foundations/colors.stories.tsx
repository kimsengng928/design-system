// hand-written
import type { Meta, StoryObj } from "@storybook/react-vite"

import primitive from "@/tokens/primitive.tokens.json"
import dark from "@/tokens/semantic.dark.tokens.json"
import light from "@/tokens/semantic.light.tokens.json"

type Token = { $value: string; $description?: string }
const entries = (group: Record<string, unknown>) =>
  Object.entries(group).filter(([k]) => !k.startsWith("$")) as [string, Token][]
const ref = (v: string) => v.replace(/^\{color\.|\}$/g, "")

const meta = {
  title: "Foundations/Colors",
  tags: ["autodocs", "!manifest"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "Semantic tokens are what components use. Each one points to a primitive, a different one in light and dark. Switch the theme in the toolbar to see the swatches change.",
      },
    },
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

function Swatch({ cssVar, className = "size-12" }: { cssVar: string; className?: string }) {
  return <div className={`${className} shrink-0 rounded-md border`} style={{ background: `var(${cssVar})` }} />
}

export const Semantic: Story = {
  tags: ["!dev"],
  name: "Semantic tokens",
  render: () => (
    <div className="grid max-w-4xl gap-1">
      <div className="grid grid-cols-[3rem_1fr_9rem_9rem] gap-4 px-2 pb-2 text-xs font-medium text-muted-foreground">
        <span />
        <span>Token and purpose</span>
        <span>Light → primitive</span>
        <span>Dark → primitive</span>
      </div>
      {entries(light.color).map(([name, t]) => (
        <div key={name} className="grid grid-cols-[3rem_1fr_9rem_9rem] items-center gap-4 rounded-lg p-2 hover:bg-muted">
          <Swatch cssVar={`--${name}`} />
          <div className="min-w-0">
            <code className="text-sm font-medium">--{name}</code>
            <p className="text-xs text-muted-foreground">{t.$description}</p>
          </div>
          <code className="text-xs">{ref(t.$value)}</code>
          <code className="text-xs">{ref((dark.color as unknown as Record<string, Token>)[name].$value)}</code>
        </div>
      ))}
    </div>
  ),
}

export const Primitive: Story = {
  tags: ["!dev"],
  name: "Primitive colours",
  render: () => (
    <div className="grid gap-3">
      <p className="max-w-2xl text-sm text-muted-foreground">
        Raw values. Components never use these directly. Semantic tokens point to them.
      </p>
      {entries(primitive.color)
        .filter(([, v]) => !("$value" in v))
        .map(([family, ramp]) => (
          <div key={family} className="flex items-center gap-3">
            <code className="w-20 text-xs">{family}</code>
            <div className="flex gap-1">
              {entries(ramp as unknown as Record<string, unknown>).map(([step]) => (
                <div key={step} className="grid justify-items-center gap-1">
                  <Swatch cssVar={`--color-${family}-${step}`} className="h-10 w-14" />
                  <span className="text-[10px] text-muted-foreground">{step}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
    </div>
  ),
}
