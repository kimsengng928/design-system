// hand-written
import * as React from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"
import { icons, SearchIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

const meta = {
  // Token tables, not a component: keep them out of the component list agents read.
  tags: ["!manifest"],
  title: "Foundations/Icons",
  parameters: { layout: "fullscreen" },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

const ALL = Object.entries(icons).sort(([a], [b]) => a.localeCompare(b))

function IconBrowser() {
  const [query, setQuery] = React.useState("")
  const [copied, setCopied] = React.useState<string | null>(null)
  const q = query.trim().toLowerCase().replace(/\s+/g, "")
  const shown = q ? ALL.filter(([name]) => name.toLowerCase().includes(q)) : ALL
  return (
    <div className="grid gap-4 p-6">
      <div className="flex items-center gap-3">
        <div className="relative w-full max-w-sm">
          <SearchIcon className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            className="pl-8"
            placeholder={`Search ${ALL.length} icons…`}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search icons"
          />
        </div>
        <span className="text-sm text-muted-foreground">
          {copied ? `Copied ${copied}` : `${shown.length} icons · click an icon to copy its name`}
        </span>
      </div>
      <div className="grid grid-cols-[repeat(auto-fill,minmax(7.5rem,1fr))] gap-2">
        {shown.map(([name, Icon]) => (
          <button
            key={name}
            type="button"
            onClick={() => {
              navigator.clipboard?.writeText(`${name}Icon`)
              setCopied(`${name}Icon`)
            }}
            className="flex flex-col items-center gap-2 rounded-lg border p-3 text-foreground hover:bg-accent hover:text-accent-foreground focus-visible:ring-focus focus-visible:ring-ring/50 focus-visible:outline-none"
          >
            <Icon className="size-6" />
            <span className="w-full truncate text-center text-[11px] text-muted-foreground">{name}</span>
          </button>
        ))}
      </div>
    </div>
  )
}

export const AllIcons: Story = { tags: ["!dev"], name: "All Lucide icons", render: () => <IconBrowser /> }

export const Sizes: Story = {
  tags: ["!dev"],
  name: "Sizes",
  render: () => {
    const Icon = icons.Bell
    return (
      <div className="flex items-end gap-8 p-6">
        {[
          ["size-4", "16px · inline, controls"],
          ["size-5", "20px · navigation"],
          ["size-6", "24px · emphasis"],
          ["size-10", "40px · empty states"],
        ].map(([cls, note]) => (
          <div key={cls} className="grid justify-items-center gap-2">
            <Icon className={cls} />
            <code className="text-xs">{cls}</code>
            <span className="text-[11px] text-muted-foreground">{note}</span>
          </div>
        ))}
      </div>
    )
  },
}

export const Colours: Story = {
  tags: ["!dev"],
  name: "Colour with semantic tokens",
  render: () => {
    const { CircleCheck, Info, TriangleAlert } = icons
    return (
      <div className="flex items-center gap-6 p-6">
        <Info className="size-5 text-foreground" />
        <Info className="size-5 text-muted-foreground" />
        <CircleCheck className="size-5 text-primary" />
        <TriangleAlert className="size-5 text-destructive" />
      </div>
    )
  },
}

export const InComponents: Story = {
  tags: ["!dev"],
  name: "In components",
  render: () => {
    const { Plus, Trash2, Settings } = icons
    return (
      <div className="flex items-center gap-3 p-6">
        <Button><Plus /> New project</Button>
        <Button variant="destructive"><Trash2 /> Delete</Button>
        <Button variant="outline" size="icon" aria-label="Settings"><Settings /></Button>
      </div>
    )
  },
}
