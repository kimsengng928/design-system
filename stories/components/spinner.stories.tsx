// Stories for this component, with usage code inline so that Storybook's docs and MCP server show it to people and agents.
import type { Meta, StoryObj } from "@storybook/react-vite"
import { ArrowUpIcon, LoaderIcon } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty"
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput, InputGroupTextarea } from "@/components/ui/input-group"
import { Item, ItemActions, ItemContent, ItemDescription, ItemFooter, ItemMedia, ItemTitle } from "@/components/ui/item"
import { Progress } from "@/components/ui/progress"
import { Spinner } from "@/components/ui/spinner"
import { cn } from "@/lib/utils"

function Spinner2({ className, ...props }: React.ComponentProps<"svg">) {
  return (
    <LoaderIcon
      role="status"
      aria-label="Loading"
      className={cn("size-4 animate-spin", className)}
      {...props}
    />
  )
}

const meta = {
  title: "Components/Spinner",
  component: Spinner,
  parameters: {
    docs: { description: { component: "Animated loading indicator." } },
  },
} satisfies Meta<typeof Spinner>

export default meta
type Story = StoryObj<typeof meta>

export const Basic: Story = {
  tags: ["!dev"],
  render: function SpinnerBasic() {
    return (
      <div className="flex flex-col items-center justify-center gap-8">
        <Spinner />
      </div>
    )
  },
}

export const Sizes: Story = {
  tags: ["!dev"],
  render: function SpinnerSize() {
    return (
      <div className="flex items-center gap-6">
        <Spinner className="size-3" />
        <Spinner className="size-4" />
        <Spinner className="size-6" />
        <Spinner className="size-8" />
      </div>
    )
  },
}

export const Colours: Story = {
  tags: ["!dev"],
  render: function SpinnerColor() {
    return (
      <div className="flex items-center gap-6">
        <Spinner className="size-6 text-foreground" />
        <Spinner className="size-6 text-muted-foreground" />
        <Spinner className="size-6 text-primary" />
        <Spinner className="size-6 text-destructive" />
      </div>
    )
  },
}

export const InButton: Story = {
  tags: ["!dev"],
  render: function SpinnerButton() {
    return (
      <div className="flex flex-col items-center gap-4">
        <Button disabled size="sm">
          <Spinner />
          Loading...
        </Button>
        <Button variant="outline" disabled size="sm">
          <Spinner />
          Please wait
        </Button>
        <Button variant="secondary" disabled size="sm">
          <Spinner />
          Processing
        </Button>
      </div>
    )
  },
}

export const InBadge: Story = {
  tags: ["!dev"],
  render: function SpinnerBadge() {
    return (
      <div className="flex items-center gap-4">
        <Badge>
          <Spinner />
          Syncing
        </Badge>
        <Badge variant="secondary">
          <Spinner />
          Updating
        </Badge>
        <Badge variant="outline">
          <Spinner />
          Processing
        </Badge>
      </div>
    )
  },
}

export const InInputGroup: Story = {
  tags: ["!dev"],
  render: function SpinnerInputGroup() {
    return (
      <div className="flex w-full max-w-md flex-col gap-4">
        <InputGroup>
          <InputGroupInput placeholder="Send a message..." disabled />
          <InputGroupAddon align="inline-end">
            <Spinner />
          </InputGroupAddon>
        </InputGroup>
        <InputGroup>
          <InputGroupTextarea placeholder="Send a message..." disabled />
          <InputGroupAddon align="block-end">
            <Spinner /> Validating...
            <InputGroupButton className="ml-auto" variant="default">
              <ArrowUpIcon />
              <span className="sr-only">Send</span>
            </InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
      </div>
    )
  },
}

export const InEmptyState: Story = {
  tags: ["!dev"],
  render: function SpinnerEmpty() {
    return (
      <Empty className="w-full">
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <Spinner />
          </EmptyMedia>
          <EmptyTitle>Processing your request</EmptyTitle>
          <EmptyDescription>
            Please wait while we process your request. Do not refresh the page.
          </EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <Button variant="outline" size="sm">
            Cancel
          </Button>
        </EmptyContent>
      </Empty>
    )
  },
}

export const InItem: Story = {
  tags: ["!dev"],
  render: function SpinnerItem() {
    return (
      <div className="flex w-full max-w-md flex-col gap-4">
        <Item variant="outline">
          <ItemMedia variant="icon">
            <Spinner />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>Downloading...</ItemTitle>
            <ItemDescription>129 MB / 1000 MB</ItemDescription>
          </ItemContent>
          <ItemActions className="hidden sm:flex">
            <Button variant="outline" size="sm">
              Cancel
            </Button>
          </ItemActions>
          <ItemFooter>
            <Progress aria-label="Upload progress" value={75} />
          </ItemFooter>
        </Item>
      </div>
    )
  },
}

export const ProcessingPaymentItem: Story = {
  tags: ["!dev"],
  render: function SpinnerDemo() {
    return (
      <div className="flex w-full max-w-xs flex-col gap-4">
        <Item variant="muted">
          <ItemMedia>
            <Spinner />
          </ItemMedia>
          <ItemContent>
            <ItemTitle className="line-clamp-1">Processing payment...</ItemTitle>
          </ItemContent>
          <ItemContent className="flex-none justify-end">
            <span className="text-sm tabular-nums">$100.00</span>
          </ItemContent>
        </Item>
      </div>
    )
  },
}

export const CustomIconSpinner: Story = {
  tags: ["!dev", "!manifest"],
  render: function SpinnerCustom() {
    return (
      <div className="flex items-center gap-4">
        <Spinner2 />
      </div>
    )
  },
}
