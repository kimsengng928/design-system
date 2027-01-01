// Stories for this component, with usage code inline so that Storybook's docs and MCP server show it to people and agents.
import type { Meta, StoryObj } from "@storybook/react-vite"
import * as React from "react"
import { Progress } from "@/components/ui/progress"

const meta = {
  title: "Components/Progress",
  component: Progress,
  parameters: {
    docs: { description: { component: "Bar showing completion of a task." } },
  },
} satisfies Meta<typeof Progress>

export default meta
type Story = StoryObj<typeof meta>

export const Determinate: Story = {
  tags: ["!dev"],
  render: function ProgressDemo() {
    const [progress, setProgress] = React.useState(13)

    React.useEffect(() => {
      const timer = setTimeout(() => setProgress(66), 500)
      return () => clearTimeout(timer)
    }, [])

    return <Progress aria-label="Upload progress" value={progress} className="w-3/5" />
  },
}
