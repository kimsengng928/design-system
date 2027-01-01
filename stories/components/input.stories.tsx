// Stories for this component, with usage code inline so that Storybook's docs and MCP server show it to people and agents.
import type { Meta, StoryObj } from "@storybook/react-vite"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

const meta = {
  title: "Components/Input",
  component: Input,
  parameters: {
    docs: { description: { component: "Single-line text field." } },
  },
} satisfies Meta<typeof Input>

export default meta
type Story = StoryObj<typeof meta>

export const Email: Story = {
  tags: ["!dev"],
  render: function InputDemo() {
    return <Input type="email" placeholder="Email" />
  },
}

export const WithLabel: Story = {
  tags: ["!dev"],
  render: function InputWithLabel() {
    return (
      <div className="grid w-full max-w-sm items-center gap-3">
        <Label htmlFor="email">Email</Label>
        <Input type="email" id="email" placeholder="Email" />
      </div>
    )
  },
}

export const Disabled: Story = {
  tags: ["!dev"],
  render: function InputDisabled() {
    return <Input disabled type="email" placeholder="Email" />
  },
}

export const FileUpload: Story = {
  tags: ["!dev"],
  render: function InputFile() {
    return (
      <div className="grid w-full max-w-sm items-center gap-3">
        <Label htmlFor="picture">Picture</Label>
        <Input id="picture" type="file" />
      </div>
    )
  },
}

export const WithButton: Story = {
  tags: ["!dev"],
  render: function InputWithButton() {
    return (
      <div className="flex w-full max-w-sm items-center gap-2">
        <Input type="email" placeholder="Email" />
        <Button type="submit" variant="outline">
          Subscribe
        </Button>
      </div>
    )
  },
}

export const WithHelperText: Story = {
  tags: ["!dev"],
  render: function InputWithText() {
    return (
      <div className="grid w-full max-w-sm items-center gap-3">
        <Label htmlFor="email-2">Email</Label>
        <Input type="email" id="email-2" placeholder="Email" />
        <p className="text-sm text-muted-foreground">Enter your email address.</p>
      </div>
    )
  },
}
