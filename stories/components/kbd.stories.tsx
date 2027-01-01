// Stories for this component, with usage code inline so that Storybook's docs and MCP server show it to people and agents.
import type { Meta, StoryObj } from "@storybook/react-vite"
import { SearchIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ButtonGroup } from "@/components/ui/button-group"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"
import { Kbd, KbdGroup } from "@/components/ui/kbd"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"

const meta = {
  title: "Components/Kbd",
  component: Kbd,
  subcomponents: { KbdGroup },
  tags: ["autodocs"],
  parameters: {
    docs: { description: { component: "Displays a keyboard key or shortcut." } },
  },
} satisfies Meta<typeof Kbd>

export default meta
type Story = StoryObj<typeof meta>

export const Example: Story = {
  name: "Example",
  tags: ["!dev"],
  render: function KbdDemo() {
    return (
      <div className="flex flex-col items-center gap-4">
        <KbdGroup>
          <Kbd>⌘</Kbd>
          <Kbd>⇧</Kbd>
          <Kbd>⌥</Kbd>
          <Kbd>⌃</Kbd>
        </KbdGroup>
        <KbdGroup>
          <Kbd>Ctrl</Kbd>
          <span>+</span>
          <Kbd>B</Kbd>
        </KbdGroup>
      </div>
    )
  },
}

export const ButtonStory: Story = {
  name: "Button",
  tags: ["!dev"],
  render: function KbdButton() {
    return (
      <div className="flex flex-wrap items-center gap-4">
        <Button variant="outline" size="sm" className="pr-2">
          Accept <Kbd>⏎</Kbd>
        </Button>
        <Button variant="outline" size="sm" className="pr-2">
          Cancel <Kbd>Esc</Kbd>
        </Button>
      </div>
    )
  },
}

export const Group: Story = {
  name: "Group",
  tags: ["!dev"],
  render: function KbdGroupExample() {
    return (
      <div className="flex flex-col items-center gap-4">
        <p className="text-sm text-muted-foreground">
          Use{" "}
          <KbdGroup>
            <Kbd>Ctrl + B</Kbd>
            <Kbd>Ctrl + K</Kbd>
          </KbdGroup>{" "}
          to open the command palette
        </p>
      </div>
    )
  },
}

export const InputGroupStory: Story = {
  name: "Input Group",
  tags: ["!dev"],
  render: function KbdInputGroup() {
    return (
      <div className="flex w-full max-w-xs flex-col gap-6">
        <InputGroup>
          <InputGroupInput placeholder="Search..." />
          <InputGroupAddon>
            <SearchIcon />
          </InputGroupAddon>
          <InputGroupAddon align="inline-end">
            <Kbd>⌘</Kbd>
            <Kbd>K</Kbd>
          </InputGroupAddon>
        </InputGroup>
      </div>
    )
  },
}

export const TooltipStory: Story = {
  name: "Tooltip",
  tags: ["!dev"],
  render: function KbdTooltip() {
    return (
      <div className="flex flex-wrap gap-4">
        <ButtonGroup>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button size="sm" variant="outline">
                Save
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              Save Changes <Kbd>S</Kbd>
            </TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button size="sm" variant="outline">
                Print
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              Print Document{" "}
              <KbdGroup>
                <Kbd>Ctrl</Kbd>
                <Kbd>P</Kbd>
              </KbdGroup>
            </TooltipContent>
          </Tooltip>
        </ButtonGroup>
      </div>
    )
  },
}
