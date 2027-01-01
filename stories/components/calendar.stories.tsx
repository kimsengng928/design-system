// Stories for this component, with usage code inline so that Storybook's docs and MCP server show it to people and agents.
import type { Meta, StoryObj } from "@storybook/react-vite"
import * as React from "react"
import { Calendar, CalendarDayButton } from "@/components/ui/calendar"

const meta = {
  title: "Components/Calendar",
  component: Calendar,
  subcomponents: { CalendarDayButton },
  tags: ["autodocs"],
  parameters: {
    docs: { description: { component: "Date picker grid for choosing a date or range." } },
  },
} satisfies Meta<typeof Calendar>

export default meta
type Story = StoryObj<typeof meta>

export const Example: Story = {
  name: "Example",
  tags: ["!dev"],
  render: function CalendarDemo() {
    const [date, setDate] = React.useState<Date | undefined>(new Date())

    return (
      <Calendar
        mode="single"
        selected={date}
        onSelect={setDate}
        className="rounded-md border shadow-sm"
        captionLayout="dropdown"
      />
    )
  },
}
