// Stories for this component, with usage code inline so that Storybook's docs and MCP server show it to people and agents.
import type { Meta, StoryObj } from "@storybook/react-vite"
import { ArrowUpIcon, ArrowUpRightIcon, CircleFadingArrowUpIcon, GitBranchIcon } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"

const meta = {
  title: "Components/Button",
  component: Button,
  tags: ["autodocs"],
  parameters: {
    docs: { description: { component: "Triggers an action. Variants: default, destructive, outline, secondary, ghost, link." } },
  },
} satisfies Meta<typeof Button>

export default meta
type Story = StoryObj<typeof meta>

export const Example: Story = {
  name: "Example",
  tags: ["!dev"],
  render: function ButtonDemo() {
    return (
      <div className="flex flex-wrap items-center gap-2 md:flex-row">
        <Button variant="outline">Button</Button>
        <Button variant="outline" size="icon" aria-label="Submit">
          <ArrowUpIcon />
        </Button>
      </div>
    )
  },
}

export const AsChild: Story = {
  name: "As Child",
  tags: ["!dev"],
  render: function ButtonAsChild() {
    return (
      <Button asChild>
        <Link href="/login">Login</Link>
      </Button>
    )
  },
}

export const Default: Story = {
  name: "Default",
  tags: ["!dev"],
  render: function ButtonDefault() {
    return <Button>Button</Button>
  },
}

export const Destructive: Story = {
  name: "Destructive",
  tags: ["!dev"],
  render: function ButtonDestructive() {
    return <Button variant="destructive">Destructive</Button>
  },
}

export const Ghost: Story = {
  name: "Ghost",
  tags: ["!dev"],
  render: function ButtonGhost() {
    return <Button variant="ghost">Ghost</Button>
  },
}

export const Icon: Story = {
  name: "Icon",
  tags: ["!dev"],
  render: function ButtonIcon() {
    return (
      <Button variant="outline" size="icon">
        <CircleFadingArrowUpIcon />
      </Button>
    )
  },
}

export const LinkStory: Story = {
  name: "Link",
  tags: ["!dev"],
  render: function ButtonLink() {
    return <Button variant="link">Link</Button>
  },
}

export const Loading: Story = {
  name: "Loading",
  tags: ["!dev"],
  render: function ButtonLoading() {
    return (
      <Button size="sm" variant="outline" disabled>
        <Spinner />
        Submit
      </Button>
    )
  },
}

export const Outline: Story = {
  name: "Outline",
  tags: ["!dev"],
  render: function ButtonOutline() {
    return <Button variant="outline">Outline</Button>
  },
}

export const Rounded: Story = {
  name: "Rounded",
  tags: ["!dev"],
  render: function ButtonRounded() {
    return (
      <div className="flex flex-col gap-8">
        <Button variant="outline" size="icon" className="rounded-full">
          <ArrowUpIcon />
        </Button>
      </div>
    )
  },
}

export const Secondary: Story = {
  name: "Secondary",
  tags: ["!dev"],
  render: function ButtonSecondary() {
    return <Button variant="secondary">Secondary</Button>
  },
}

export const Size: Story = {
  name: "Size",
  tags: ["!dev"],
  render: function ButtonSize() {
    return (
      <div className="flex flex-col items-start gap-8 sm:flex-row">
        <div className="flex items-start gap-2">
          <Button size="sm" variant="outline">
            Small
          </Button>
          <Button size="icon-sm" aria-label="Submit" variant="outline">
            <ArrowUpRightIcon />
          </Button>
        </div>
        <div className="flex items-start gap-2">
          <Button variant="outline">Default</Button>
          <Button size="icon" aria-label="Submit" variant="outline">
            <ArrowUpRightIcon />
          </Button>
        </div>
        <div className="flex items-start gap-2">
          <Button variant="outline" size="lg">
            Large
          </Button>
          <Button size="icon-lg" aria-label="Submit" variant="outline">
            <ArrowUpRightIcon />
          </Button>
        </div>
      </div>
    )
  },
}

export const WithIcon: Story = {
  name: "With Icon",
  tags: ["!dev"],
  render: function ButtonWithIcon() {
    return (
      <Button variant="outline" size="sm">
        <GitBranchIcon /> New Branch
      </Button>
    )
  },
}
