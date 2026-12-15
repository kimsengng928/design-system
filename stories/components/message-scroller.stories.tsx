// hand-written (shadcn has no example for this component yet)
import type { Meta, StoryObj } from "@storybook/react-vite"

import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from "@/components/ui/message-scroller"
import { ChatMessage, SAMPLE } from "@/stories/lib/chat-sample"

const meta = {
  title: "Components/Message Scroller",
  tags: ["autodocs"],
  parameters: {
    docs: { description: { component: "Scroll container for a chat thread. It keeps the latest message in view and shows a button to jump back down." } },
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

const LONG = Array.from({ length: 4 }).flatMap(() => SAMPLE)

export const Overview: Story = {
  tags: ["!dev"],
  name: "Overview",
  render: () => (
    <div className="h-[420px] w-[560px] max-w-full rounded-xl border">
      <MessageScrollerProvider>
        <MessageScroller className="h-full">
          <MessageScrollerViewport className="p-4">
            <MessageScrollerContent>
              {LONG.map((m, i) => (
                <MessageScrollerItem key={i}>
                  <ChatMessage {...m} />
                </MessageScrollerItem>
              ))}
            </MessageScrollerContent>
          </MessageScrollerViewport>
          <MessageScrollerButton />
        </MessageScroller>
      </MessageScrollerProvider>
    </div>
  ),
}
