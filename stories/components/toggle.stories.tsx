// Stories for this component, with usage code inline so that Storybook's docs and MCP server show it to people and agents.
import type { Meta, StoryObj } from "@storybook/react-vite"
import { BookmarkIcon, Italic, Underline } from "lucide-react"
import { Toggle } from "@/components/ui/toggle"

const meta = {
  title: "Components/Toggle",
  component: Toggle,
  tags: ["autodocs"],
  parameters: {
    docs: { description: { component: "Button that switches between on and off." } },
  },
} satisfies Meta<typeof Toggle>

export default meta
type Story = StoryObj<typeof meta>

export const Example: Story = {
  name: "Example",
  tags: ["!dev"],
  render: function ToggleDemo() {
    return (
      <Toggle
        aria-label="Toggle bookmark"
        size="sm"
        variant="outline"
        className="data-[state=on]:bg-transparent data-[state=on]:*:[svg]:fill-blue-500 data-[state=on]:*:[svg]:stroke-blue-500"
      >
        <BookmarkIcon />
        Bookmark
      </Toggle>
    )
  },
}

export const Disabled: Story = {
  name: "Disabled",
  tags: ["!dev"],
  render: function ToggleDisabled() {
    return (
      <Toggle aria-label="Toggle italic" disabled>
        <Underline className="h-4 w-4" />
      </Toggle>
    )
  },
}

export const Lg: Story = {
  name: "Lg",
  tags: ["!dev"],
  render: function ToggleLg() {
    return (
      <Toggle size="lg" aria-label="Toggle italic">
        <Italic />
      </Toggle>
    )
  },
}

export const Outline: Story = {
  name: "Outline",
  tags: ["!dev"],
  render: function ToggleOutline() {
    return (
      <Toggle variant="outline" aria-label="Toggle italic">
        <Italic />
      </Toggle>
    )
  },
}

export const Sm: Story = {
  name: "Sm",
  tags: ["!dev"],
  render: function ToggleSm() {
    return (
      <Toggle size="sm" aria-label="Toggle italic">
        <Italic />
      </Toggle>
    )
  },
}

export const WithText: Story = {
  name: "With Text",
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
