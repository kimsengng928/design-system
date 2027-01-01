// Stories for this component, with usage code inline so that Storybook's docs and MCP server show it to people and agents.
import type { Meta, StoryObj } from "@storybook/react-vite"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

const meta = {
  title: "Components/Textarea",
  component: Textarea,
  tags: ["autodocs"],
  parameters: {
    docs: { description: { component: "Multi-line text field." } },
  },
} satisfies Meta<typeof Textarea>

export default meta
type Story = StoryObj<typeof meta>

export const Example: Story = {
  name: "Example",
  tags: ["!dev"],
  render: function TextareaDemo() {
    return <Textarea placeholder="Type your message here." />
  },
}

export const Disabled: Story = {
  name: "Disabled",
  tags: ["!dev"],
  render: function TextareaDisabled() {
    return <Textarea placeholder="Type your message here." disabled />
  },
}

export const WithButton: Story = {
  name: "With Button",
  tags: ["!dev"],
  render: function TextareaWithButton() {
    return (
      <div className="grid w-full gap-2">
        <Textarea placeholder="Type your message here." />
        <Button>Send message</Button>
      </div>
    )
  },
}

export const WithLabel: Story = {
  name: "With Label",
  tags: ["!dev"],
  render: function TextareaWithLabel() {
    return (
      <div className="grid w-full gap-3">
        <Label htmlFor="message">Your message</Label>
        <Textarea placeholder="Type your message here." id="message" />
      </div>
    )
  },
}

export const WithText: Story = {
  name: "With Text",
  tags: ["!dev"],
  render: function TextareaWithText() {
    return (
      <div className="grid w-full gap-3">
        <Label htmlFor="message-2">Your Message</Label>
        <Textarea placeholder="Type your message here." id="message-2" />
        <p className="text-sm text-muted-foreground">
          Your message will be copied to the support team.
        </p>
      </div>
    )
  },
}
