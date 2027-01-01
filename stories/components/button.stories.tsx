// Stories for this component, with usage code inline so that Storybook's docs and MCP server show it to people and agents.
import type { Meta, StoryObj } from "@storybook/react-vite"
import { ArrowUpIcon, ArrowUpRightIcon, CircleFadingArrowUpIcon, GitBranchIcon } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"

const meta = {
  title: "Components/Button",
  component: Button,
  parameters: {
    docs: { description: { component: "Triggers an action. Variants: default, destructive, outline, secondary, ghost, link." } },
  },
} satisfies Meta<typeof Button>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  tags: ["!dev"],
  render: function ButtonDefault() {
    return <Button>Button</Button>
  },
}

export const Secondary: Story = {
  tags: ["!dev"],
  render: function ButtonSecondary() {
    return <Button variant="secondary">Secondary</Button>
  },
}

export const Outline: Story = {
  tags: ["!dev"],
  render: function ButtonOutline() {
    return <Button variant="outline">Outline</Button>
  },
}

export const Destructive: Story = {
  tags: ["!dev"],
  render: function ButtonDestructive() {
    return <Button variant="destructive">Destructive</Button>
  },
}

export const Ghost: Story = {
  tags: ["!dev"],
  render: function ButtonGhost() {
    return <Button variant="ghost">Ghost</Button>
  },
}

export const LinkVariant: Story = {
  name: "Link variant",
  tags: ["!dev"],
  render: function ButtonLink() {
    return <Button variant="link">Link</Button>
  },
}

export const IconOnly: Story = {
  tags: ["!dev"],
  render: function ButtonIcon() {
    return (
      <Button aria-label="Upgrade" variant="outline" size="icon">
        <CircleFadingArrowUpIcon />
      </Button>
    )
  },
}

export const WithIcon: Story = {
  tags: ["!dev"],
  render: function ButtonWithIcon() {
    return (
      <Button variant="outline" size="sm">
        <GitBranchIcon /> New Branch
      </Button>
    )
  },
}

export const LoadingWithSpinner: Story = {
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

export const Sizes: Story = {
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

export const RoundIconOnly: Story = {
  tags: ["!dev"],
  render: function ButtonRounded() {
    return (
      <div className="flex flex-col gap-8">
        <Button aria-label="Scroll to top" variant="outline" size="icon" className="rounded-full">
          <ArrowUpIcon />
        </Button>
      </div>
    )
  },
}

export const AsChildLink: Story = {
  name: "As child (link)",
  tags: ["!dev"],
  render: function ButtonAsChild() {
    return (
      <Button asChild>
        <Link href="/login">Login</Link>
      </Button>
    )
  },
}

export const OutlineTextAndIcon: Story = {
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
