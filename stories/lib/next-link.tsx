// Stand-in for next/link so examples copied from shadcn run in Storybook.
import * as React from "react"

export default function Link({
  href,
  ...props
}: Omit<React.ComponentProps<"a">, "href"> & { href: string | { pathname?: string } }) {
  return <a href={typeof href === "string" ? href : href.pathname ?? "#"} {...props} />
}
