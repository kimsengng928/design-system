// hand-written (shadcn has no example for this component yet)
import type { Meta, StoryObj } from "@storybook/react-vite"

import { ChatMessage, SampleConversation } from "@/stories/lib/chat-sample"

const meta = {
  title: "Components/Message",
  tags: ["autodocs"],
  parameters: {
    docs: { description: { component: "Chat message layout with avatar, header, content and footer. Use with Bubble for the message body." } },
  },
  decorators: [(Story) => <div className="w-[560px] max-w-full p-6"><Story /></div>],
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const Overview: Story = { tags: ["!dev"], name: "Overview", render: () => <SampleConversation /> }

export const Incoming: Story = {
  tags: ["!dev"],
  name: "Incoming (align start)",
  render: () => <ChatMessage from="assistant" name="Assistant" text="Messages from others sit on the left." />,
}

export const Outgoing: Story = {
  tags: ["!dev"],
  name: "Outgoing (align end)",
  render: () => <ChatMessage from="user" name="You" text="Your own messages sit on the right." />,
}
