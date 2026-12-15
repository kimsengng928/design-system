// Stand-in for next/image so examples copied from shadcn run in Storybook.
import * as React from "react"

export default function Image({
  fill,
  priority,
  ...props
}: React.ComponentProps<"img"> & { fill?: boolean; priority?: boolean }) {
  return <img {...props} style={fill ? { width: "100%", height: "100%", objectFit: "cover", ...props.style } : props.style} />
}
