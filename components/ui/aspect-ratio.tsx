"use client"

import { AspectRatio as AspectRatioPrimitive } from "radix-ui"

/** Keeps content (image, video) at a fixed width-to-height ratio. */
function AspectRatio({
  ...props
}: React.ComponentProps<typeof AspectRatioPrimitive.Root>) {
  return <AspectRatioPrimitive.Root data-slot="aspect-ratio" {...props} />
}

export { AspectRatio }
