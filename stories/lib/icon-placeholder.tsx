// Stand-in for shadcn's IconPlaceholder: renders the Lucide icon named in the `lucide` prop.
import * as React from "react"
import { icons, SquareIcon } from "lucide-react"

export function IconPlaceholder({
  lucide,
  tabler,
  hugeicons,
  phosphor,
  remixicon,
  ...props
}: { lucide?: string; tabler?: string; hugeicons?: string; phosphor?: string; remixicon?: string } & React.ComponentProps<"svg">) {
  const name = (lucide ?? "").replace(/Icon$/, "") as keyof typeof icons
  const Icon = icons[name] ?? SquareIcon
  return <Icon {...props} />
}
