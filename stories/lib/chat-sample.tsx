// hand-written: a small sample conversation used by the Message and Message Scroller stories.
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Bubble, BubbleContent } from "@/components/ui/bubble"
import {
  Message,
  MessageAvatar,
  MessageContent,
  MessageFooter,
  MessageGroup,
  MessageHeader,
} from "@/components/ui/message"

export const SAMPLE = [
  { from: "user", name: "You", text: "Can you summarise the design system tokens for me?" },
  { from: "assistant", name: "Assistant", text: "There are two layers. Primitive tokens hold raw colours, and semantic tokens like primary and border point to them." },
  { from: "user", name: "You", text: "Which components use the destructive colour?" },
  { from: "assistant", name: "Assistant", text: "Alert, Badge, Button and the form controls for error states, among others." },
] as const

export function ChatMessage({ from, name, text, time = "10:42" }: { from: "user" | "assistant"; name: string; text: string; time?: string }) {
  const mine = from === "user"
  return (
    <Message align={mine ? "end" : "start"}>
      <MessageAvatar>
        <Avatar>
          <AvatarFallback>{mine ? "KS" : "AI"}</AvatarFallback>
        </Avatar>
      </MessageAvatar>
      <MessageContent>
        <MessageHeader>{name}</MessageHeader>
        <Bubble variant={mine ? "default" : "secondary"}>
          <BubbleContent>{text}</BubbleContent>
        </Bubble>
        <MessageFooter>{time}</MessageFooter>
      </MessageContent>
    </Message>
  )
}

export function SampleConversation() {
  return (
    <MessageGroup>
      {SAMPLE.map((m, i) => (
        <ChatMessage key={i} {...m} />
      ))}
    </MessageGroup>
  )
}
