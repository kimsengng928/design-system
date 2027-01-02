// hand-written (shadcn has no example for this component yet)
import type { Meta, StoryObj } from "@storybook/react-vite"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Bubble, BubbleContent } from "@/components/ui/bubble"
import { Message, MessageAvatar, MessageContent, MessageHeader } from "@/components/ui/message"
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from "@/components/ui/message-scroller"

const meta = {
  title: "Components/Message Scroller",
  component: MessageScroller,
  subcomponents: { MessageScrollerProvider, MessageScrollerViewport, MessageScrollerContent, MessageScrollerItem, MessageScrollerButton },
  parameters: {
    docs: { description: { component: "Scroll container for a chat thread. It keeps the latest message in view and shows a button to jump back down." } },
  },
} satisfies Meta<typeof MessageScroller>

export default meta
type Story = StoryObj<typeof meta>

const messages = Array.from({ length: 16 }, (_, i) => ({
  id: i,
  mine: i % 2 === 0,
  text: i % 2 === 0 ? `Question ${i / 2 + 1}: which token should I use for helper text?` : "Use text-muted-foreground for descriptions, placeholders and helper text.",
}))

export const ChatThread: Story = {
  tags: ["!dev"],
  name: "Chat thread",
  render: function MessageScrollerChatThread() {
    return (
      <div className="h-96 w-full max-w-xl rounded-xl border">
        <MessageScrollerProvider>
          <MessageScroller className="h-full">
            <MessageScrollerViewport className="p-4">
              <MessageScrollerContent>
                {messages.map((m) => (
                  <MessageScrollerItem key={m.id}>
                    <Message align={m.mine ? "end" : "start"}>
                      <MessageAvatar>
                        <Avatar>
                          <AvatarFallback>{m.mine ? "KS" : "AI"}</AvatarFallback>
                        </Avatar>
                      </MessageAvatar>
                      <MessageContent>
                        <MessageHeader>{m.mine ? "You" : "Assistant"}</MessageHeader>
                        <Bubble variant={m.mine ? "default" : "secondary"}>
                          <BubbleContent>{m.text}</BubbleContent>
                        </Bubble>
                      </MessageContent>
                    </Message>
                  </MessageScrollerItem>
                ))}
              </MessageScrollerContent>
            </MessageScrollerViewport>
            <MessageScrollerButton />
          </MessageScroller>
        </MessageScrollerProvider>
      </div>
    )
  },
}
