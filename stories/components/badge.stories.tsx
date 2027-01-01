// Stories for this component, with usage code inline so that Storybook's docs and MCP server show it to people and agents.
import type { Meta, StoryObj } from "@storybook/react-vite"
import { AlertCircleIcon, BadgeCheckIcon, CheckIcon } from "lucide-react"
import { Badge } from "@/components/ui/badge"

const meta = {
  title: "Components/Badge",
  component: Badge,
  tags: ["autodocs"],
  parameters: {
    docs: { description: { component: "Small label for status, count or category." } },
  },
} satisfies Meta<typeof Badge>

export default meta
type Story = StoryObj<typeof meta>

export const Example: Story = {
  name: "Example",
  tags: ["!dev"],
  render: function BadgeDemo() {
    return (
      <div className="flex flex-col items-center gap-2">
        <div className="flex w-full flex-wrap gap-2">
          <Badge>Badge</Badge>
          <Badge variant="secondary">Secondary</Badge>
          <Badge variant="destructive">Destructive</Badge>
          <Badge variant="outline">Outline</Badge>
        </div>
        <div className="flex w-full flex-wrap gap-2">
          <Badge
            variant="secondary"
            className="bg-blue-500 text-white dark:bg-blue-600"
          >
            <BadgeCheckIcon />
            Verified
          </Badge>
          <Badge className="h-5 min-w-5 rounded-full px-1 font-mono tabular-nums">
            8
          </Badge>
          <Badge
            className="h-5 min-w-5 rounded-full px-1 font-mono tabular-nums"
            variant="destructive"
          >
            99
          </Badge>
          <Badge
            className="h-5 min-w-5 rounded-full px-1 font-mono tabular-nums"
            variant="outline"
          >
            20+
          </Badge>
        </div>
      </div>
    )
  },
}

export const Destructive: Story = {
  name: "Destructive",
  tags: ["!dev"],
  render: function BadgeDestructive() {
    return <Badge variant="destructive">Destructive</Badge>
  },
}

export const Outline: Story = {
  name: "Outline",
  tags: ["!dev"],
  render: function BadgeOutline() {
    return <Badge variant="outline">Outline</Badge>
  },
}

export const Secondary: Story = {
  name: "Secondary",
  tags: ["!dev"],
  render: function BadgeSecondary() {
    return <Badge variant="secondary">Secondary</Badge>
  },
}
