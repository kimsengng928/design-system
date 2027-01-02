// Stories for this component, with usage code inline so that Storybook's docs and MCP server show it to people and agents.
import type { Meta, StoryObj } from "@storybook/react-vite"
import { Skeleton } from "@/components/ui/skeleton"

const meta = {
  title: "Components/Skeleton",
  component: Skeleton,
  parameters: {
    docs: { description: { component: "Placeholder shape shown while content loads." } },
  },
} satisfies Meta<typeof Skeleton>

export default meta
type Story = StoryObj<typeof meta>

export const AvatarAndText: Story = {
  tags: ["!dev"],
  render: function SkeletonDemo() {
    return (
      <div className="flex items-center space-x-4">
        <Skeleton className="h-12 w-12 rounded-full" />
        <div className="space-y-2">
          <Skeleton className="h-4 w-64" />
          <Skeleton className="h-4 w-48" />
        </div>
      </div>
    )
  },
}

export const CardPlaceholder: Story = {
  tags: ["!dev"],
  render: function SkeletonCard() {
    return (
      <div className="flex flex-col space-y-3">
        <Skeleton className="h-32 w-64 rounded-xl" />
        <div className="space-y-2">
          <Skeleton className="h-4 w-64" />
          <Skeleton className="h-4 w-48" />
        </div>
      </div>
    )
  },
}
