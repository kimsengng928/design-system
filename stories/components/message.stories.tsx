// hand-written (shadcn has no example for this component yet)
import type { Meta, StoryObj } from "@storybook/react-vite"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Bubble, BubbleContent } from "@/components/ui/bubble"
import { Message, MessageAvatar, MessageContent, MessageFooter, MessageGroup, MessageHeader } from "@/components/ui/message"

const meta = {
  title: "Components/Message",
  component: Message,
  subcomponents: { MessageGroup, MessageAvatar, MessageContent, MessageHeader, MessageFooter },
  parameters: {
    docs: { description: { component: "Chat message layout with avatar, header, content and footer. Use with Bubble for the message body." } },
  },
  decorators: [(Story) => <div className="w-full max-w-xl p-6"><Story /></div>],
} satisfies Meta<typeof Message>

export default meta
type Story = StoryObj<typeof meta>

export const Conversation: Story = {
  tags: ["!dev"],
  render: function MessageConversation() {
    return (
      <MessageGroup>
        <Message align="end">
          <MessageAvatar>
            <Avatar>
              <AvatarFallback>KS</AvatarFallback>
            </Avatar>
          </MessageAvatar>
          <MessageContent>
            <MessageHeader>You</MessageHeader>
            <Bubble variant="default">
              <BubbleContent>Can you summarise the design system tokens for me?</BubbleContent>
            </Bubble>
            <MessageFooter>10:41</MessageFooter>
          </MessageContent>
        </Message>
        <Message align="start">
          <MessageAvatar>
            <Avatar>
              <AvatarFallback>AI</AvatarFallback>
            </Avatar>
          </MessageAvatar>
          <MessageContent>
            <MessageHeader>Assistant</MessageHeader>
            <Bubble variant="secondary">
              <BubbleContent>
                There are two layers. Primitive tokens hold raw colours, and semantic tokens like primary and border point to them.
              </BubbleContent>
            </Bubble>
            <MessageFooter>10:42</MessageFooter>
          </MessageContent>
        </Message>
      </MessageGroup>
    )
  },
}

export const Incoming: Story = {
  tags: ["!dev"],
  name: "Incoming (align start)",
  render: function MessageIncoming() {
    return (
      <Message align="start">
        <MessageAvatar>
          <Avatar>
            <AvatarFallback>AI</AvatarFallback>
          </Avatar>
        </MessageAvatar>
        <MessageContent>
          <MessageHeader>Assistant</MessageHeader>
          <Bubble variant="secondary">
            <BubbleContent>Messages from others sit on the left.</BubbleContent>
          </Bubble>
          <MessageFooter>10:42</MessageFooter>
        </MessageContent>
      </Message>
    )
  },
}

export const Outgoing: Story = {
  tags: ["!dev"],
  name: "Outgoing (align end)",
  render: function MessageOutgoing() {
    return (
      <Message align="end">
        <MessageAvatar>
          <Avatar>
            <AvatarFallback>KS</AvatarFallback>
          </Avatar>
        </MessageAvatar>
        <MessageContent>
          <MessageHeader>You</MessageHeader>
          <Bubble variant="default">
            <BubbleContent>Your own messages sit on the right.</BubbleContent>
          </Bubble>
          <MessageFooter>10:42</MessageFooter>
        </MessageContent>
      </Message>
    )
  },
}
