// hand-written: type tokens, followed by shadcn's typography examples.
import type { Meta, StoryObj } from "@storybook/react-vite"

import Demo from "@/stories/lib/typography-demo"
import { TokenTable } from "@/stories/lib/token-table"

const meta = {
  // Token tables, not a component: keep them out of the component list agents read.
  tags: ["!manifest"],
  title: "Foundations/Typography",
  parameters: { layout: "padded" },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

const SAMPLE = "The quick brown fox jumps over the lazy dog"

export const Families: Story = {
  tags: ["!dev"],
  name: "Font family",
  render: () => (
    <TokenTable group="font" cls={(k) => `font-${k}`} preview={(k) => <span className={`font-${k} text-lg`}>{SAMPLE}</span>} />
  ),
}

export const Sizes: Story = {
  tags: ["!dev"],
  name: "Font size",
  render: () => (
    <TokenTable group="text" cls={(k) => `text-${k}`} preview={(k) => <span className={`text-${k} block truncate`}>{SAMPLE}</span>} />
  ),
}

export const Weights: Story = {
  tags: ["!dev"],
  name: "Font weight",
  render: () => (
    <TokenTable group="font-weight" cls={(k) => `font-${k}`} preview={(k) => <span className={`font-${k} text-lg`}>{SAMPLE}</span>} />
  ),
}

export const LineHeights: Story = {
  tags: ["!dev"],
  name: "Line height",
  render: () => (
    <TokenTable
      group="leading"
      cls={(k) => `leading-${k}`}
      preview={(k) => <p className={`leading-${k} max-w-md text-sm`}>{SAMPLE}. {SAMPLE}.</p>}
    />
  ),
}

export const LetterSpacing: Story = {
  tags: ["!dev"],
  name: "Letter spacing",
  render: () => (
    <TokenTable group="tracking" cls={(k) => `tracking-${k}`} preview={(k) => <span className={`tracking-${k}`}>{SAMPLE}</span>} />
  ),
}

export const InUse: Story = { tags: ["!dev"], name: "In use (shadcn example)", render: () => <Demo /> }
