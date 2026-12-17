import { clsx, type ClassValue } from "clsx"
import { extendTailwindMerge } from "tailwind-merge"

// Teach tailwind-merge the design system's token classes, so cn() doesn't drop them
// when they sit next to similar classes (e.g. ring-focus next to ring-ring/50).
const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      "ring-w": ["ring-focus"],
    },
  },
})

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
