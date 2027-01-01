// Stories for this component, with usage code inline so that Storybook's docs and MCP server show it to people and agents.
import type { Meta, StoryObj } from "@storybook/react-vite"
import { BookmarkIcon, Italic, Underline } from "lucide-react"
import { Toggle } from "@/components/ui/toggle"

const meta = {
  title: "Components/Toggle",
  component: Toggle,
  parameters: {
    docs: { description: { component: "Button that switches between on and off." } },
  },
} satisfies Meta<typeof Toggle>

export default meta
type Story = StoryObj<typeof meta>

export const WithText: Story = {
  tags: ["!dev"],
  render: function ToggleWithText() {
    return (
      <Toggle aria-label="Toggle italic">
        <Italic />
        Italic
      </Toggle>
    )
  },
}

export const Outline: Story = {
  tags: ["!dev"],
  render: function ToggleOutline() {
    return (
      <Toggle variant="outline" aria-label="Toggle italic">
        <Italic />
      </Toggle>
    )
  },
}

export const Small: Story = {
  tags: ["!dev"],
  render: function ToggleSm() {
    return (
      <Toggle size="sm" aria-label="Toggle italic">
        <Italic />
      </Toggle>
    )
  },
}

export const Large: Story = {
  tags: ["!dev"],
  render: function ToggleLg() {
    return (
      <Toggle size="lg" aria-label="Toggle italic">
        <Italic />
      </Toggle>
    )
  },
}

export const Disabled: Story = {
  tags: ["!dev"],
  render: function ToggleDisabled() {
    return (
      <Toggle aria-label="Toggle italic" disabled>
        <Underline className="h-4 w-4" />
      </Toggle>
    )
  },
}

export const BookmarkOutline: Story = {
  tags: ["!dev"],
  render: function ToggleDemo() {
    return (
      <Toggle
        aria-label="Toggle bookmark"
        size="sm"
        variant="outline"
        className="data-[state=on]:bg-transparent data-[state=on]:*:[svg]:fill-primary data-[state=on]:*:[svg]:stroke-primary"
      >
        <BookmarkIcon />
        Bookmark
      </Toggle>
    )
  },
}
