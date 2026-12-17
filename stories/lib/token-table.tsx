// hand-written: renders a group of primitive tokens as a table with a live preview.
import * as React from "react"

import primitive from "@/tokens/primitive.tokens.json"

type Token = { $value: string; $description?: string }
const groups = primitive as unknown as Record<string, Record<string, Token | string>>

export function tokensOf(group: string) {
  return Object.entries(groups[group])
    .filter(([k]) => !k.startsWith("$") && !k.includes("--"))
    .map(([k, t]) => ({ key: k.replace(/^(\d+)-5$/, "$1.5"), value: (t as Token).$value })) as { key: string; value: string }[]
}

export function TokenTable({
  group,
  cls,
  preview,
}: {
  group: string
  cls: (key: string) => string
  preview?: (key: string, value: string) => React.ReactNode
}) {
  return (
    <div className="grid w-full gap-1">
      {tokensOf(group).map(({ key, value }) => (
        <div key={key} className="grid grid-cols-[9rem_1fr_minmax(0,14rem)] items-center gap-4 rounded-md px-2 py-2 hover:bg-muted">
          <code className="text-sm">{cls(key)}</code>
          <div className="min-w-0">{preview?.(key, value)}</div>
          <code className="truncate text-xs text-muted-foreground" title={value}>{value}</code>
        </div>
      ))}
    </div>
  )
}
