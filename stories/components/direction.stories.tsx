// hand-written (shadcn has no example for this component)
import type { Meta, StoryObj } from "@storybook/react-vite"

import { Button } from "@/components/ui/button"
import { DirectionProvider } from "@/components/ui/direction"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

const meta = {
  title: "Components/Direction",
  component: DirectionProvider,
  parameters: {
    docs: { description: { component: "Provider that sets left-to-right or right-to-left layout for the components inside it. It has no visual styling of its own." } },
  },
} satisfies Meta<typeof DirectionProvider>

export default meta
// These stories use render functions only, so args are not typed.
type Story = StoryObj

function Form() {
  return (
    <div className="grid w-72 gap-3">
      <Label htmlFor="name">الاسم</Label>
      <Input id="name" placeholder="اكتب اسمك" />
      <div className="flex gap-2">
        <Button>إرسال</Button>
        <Button variant="outline">إلغاء</Button>
      </div>
    </div>
  )
}

export const RightToLeft: Story = {
  tags: ["!dev"],
  name: "Right to left",
  render: () => (
    <DirectionProvider dir="rtl">
      <div dir="rtl">
        <Form />
      </div>
    </DirectionProvider>
  ),
}
