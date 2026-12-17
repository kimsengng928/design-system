// Copies shadcn/ui's own usage examples into stories/examples and generates one
// Storybook file per component in stories/components.
//
// Usage: node scripts/import-shadcn-examples.mjs <path to a shadcn-ui/ui checkout>
//
// Examples come from apps/v4/registry/new-york-v4/examples, plus a few from
// apps/v4/registry/bases/radix/examples for components that have no new-york-v4
// example (attachment, bubble, marker, sidebar). Examples that need Next.js server
// features or extra form libraries are skipped. Hand-written stories in
// stories/components (marked "hand-written") are never overwritten.
import { readFileSync, writeFileSync, readdirSync, existsSync, mkdirSync, rmSync } from "node:fs"
import { dirname, join, basename } from "node:path"
import { fileURLToPath } from "node:url"

const root = join(dirname(fileURLToPath(import.meta.url)), "..")
const shadcn = process.argv[2]
if (!shadcn) {
  console.error("Usage: node scripts/import-shadcn-examples.mjs <shadcn-ui checkout>")
  process.exit(1)
}
const nyExamples = join(shadcn, "apps/v4/registry/new-york-v4/examples")
const radixExamples = join(shadcn, "apps/v4/registry/bases/radix/examples")
const outExamples = join(root, "stories/examples")
const outStories = join(root, "stories/components")
const outPatterns = join(root, "stories/patterns")
rmSync(outExamples, { recursive: true, force: true })
for (const d of [outExamples, outStories, outPatterns]) mkdirSync(d, { recursive: true })

const components = readdirSync(join(root, "components/ui"))
  .filter((f) => f.endsWith(".tsx"))
  .map((f) => basename(f, ".tsx"))
const descriptions = JSON.parse(readFileSync(join(root, "docs/component-descriptions.json"), "utf8"))

// Imports we can't (or don't want to) run in Storybook.
const SKIP = [
  "next/form", "next/font", "next-themes", "@formisch/", "@tanstack/react-form", "valibot",
  "./form-next-", "react-day-picker/persian", "use-copy-to-clipboard", "@/lib/ai", "@ai-sdk/", "message-parts",
]

// Lucide is the design system's only icon set. Tabler icons and shadcn's
// IconPlaceholder (which can switch libraries) are converted to Lucide.
const LUCIDE = await import(join(root, "node_modules/lucide-react/dist/esm/lucide-react.js"))
const TABLER_TO_LUCIDE = {
  IconCheck: "CheckIcon", IconInfoCircle: "InfoIcon", IconPlus: "PlusIcon", IconFolderCode: "FolderCodeIcon",
  IconGitBranch: "GitBranchIcon", IconCloud: "CloudIcon", IconBell: "BellIcon",
  IconBrandJavascript: "FileCodeIcon", IconRefresh: "RefreshCwIcon",
}
function toLucide(code) {
  const needed = new Set()
  // <IconPlaceholder lucide="XIcon" tabler="..." ... />  ->  <XIcon ... />
  code = code.replace(/<IconPlaceholder\b([^>]*?)\/>/gs, (_, attrs) => {
    const name = attrs.match(/lucide="([A-Za-z0-9]+)"/)?.[1] ?? "SquareIcon"
    needed.add(name)
    const rest = attrs.replace(/\s*(lucide|tabler|hugeicons|phosphor|remixicon)="[^"]*"/g, "")
    return `<${name}${rest}/>`
  })
  code = code.replace(/^import \{ IconPlaceholder \} from "[^"]+"\n/m, "")
  // Tabler imports -> Lucide
  code = code.replace(/^import \{([^}]*)\} from "@tabler\/icons-react"\n/m, (_, names) => {
    for (const n of names.split(",").map((x) => x.trim()).filter(Boolean)) {
      if (!TABLER_TO_LUCIDE[n]) {
        const guess = n.replace(/^Icon/, "") + "Icon"
        if (!LUCIDE[guess]) throw new Error(`No Lucide icon for Tabler ${n}; add it to TABLER_TO_LUCIDE`)
        TABLER_TO_LUCIDE[n] = guess
      }
      needed.add(TABLER_TO_LUCIDE[n])
    }
    return ""
  })
  for (const [t, l] of Object.entries(TABLER_TO_LUCIDE)) code = code.replace(new RegExp(`<${t}\\b`, "g"), `<${l}`)
  if (!needed.size) return code
  const existing = code.match(/^import \{([^}]*)\} from "lucide-react"\n/m)
  if (existing) {
    for (const n of existing[1].split(",").map((x) => x.trim()).filter(Boolean)) needed.add(n)
    code = code.replace(existing[0], "")
  }
  const line = `import { ${[...needed].sort().join(", ")} } from "lucide-react"\n`
  // put it after the last import statement
  const imports = [...code.matchAll(/^import [\s\S]*? from "[^"]+"\n/gm)]
  const at = imports.length ? imports[imports.length - 1].index + imports[imports.length - 1][0].length : 0
  return code.slice(0, at) + line + code.slice(at)
}

function rewrite(code) {
  return toLucide(code)
    // Widths come from tokens: focus ring -> ring-focus, 1.5px border -> border-2 (on the scale)
    .replace(/ring-\[3px\]/g, "ring-focus")
    .replace(/border-\[1\.5px\]/g, "border-2")
    .replace(/rounded-\[2px\]/g, "rounded-xs")
    .replace(/calc\(var\(--radius\)\s+\+ 4px\)/g, "var(--radius-xl)")
    .replace(/@\/registry\/new-york-v4\/ui\//g, "@/components/ui/")
    .replace(/@\/registry\/bases\/radix\/ui\//g, "@/components/ui/")
    .replace(/@\/registry\/new-york-v4\/hooks\//g, "@/hooks/")
    .replace(/@\/registry\/bases\/radix\/components\/example/g, "@/stories/lib/example")
    .replace(/from "cn"/g, 'from "@/lib/utils"')
}

const pascal = (s) => s.replace(/(^|-)(\w)/g, (_, __, c) => c.toUpperCase())
const title = (s) => s.split("-").map((w) => w[0].toUpperCase() + w.slice(1)).join(" ")

function copyExample(dir, file) {
  const code = readFileSync(join(dir, file), "utf8")
  if (SKIP.some((s) => code.includes(`"${s}`) || code.includes(s + '"'))) return null
  if (!/export default function|export function/.test(code)) return null
  writeFileSync(join(outExamples, file), rewrite(code))
  const name = basename(file, ".tsx")
  const exp = code.match(/export default function (\w+)/)?.[1]
  return { name, exportName: exp ? "default" : code.match(/export function (\w+)/)[1] }
}

const byComponent = {}
const patterns = { "date-picker": [], "data-table": [], typography: [] }
const skipped = []
for (const file of readdirSync(nyExamples).filter((f) => f.endsWith(".tsx") && !f.startsWith("_")).sort()) {
  const name = basename(file, ".tsx")
  const owner = components.filter((c) => name === c || name.startsWith(c + "-")).sort((a, b) => b.length - a.length)[0]
  const pattern = Object.keys(patterns).find((p) => name.startsWith(p))
  if (!owner && !pattern) continue
  const ex = copyExample(nyExamples, file)
  if (!ex) {
    skipped.push(name)
    continue
  }
  if (owner) (byComponent[owner] ??= []).push(ex)
  else patterns[pattern].push(ex)
}
for (const c of ["attachment", "bubble", "marker", "sidebar"]) {
  for (const file of readdirSync(radixExamples).filter((f) => f.startsWith(c + "-") && f.endsWith("-example.tsx"))) {
    const ex = copyExample(radixExamples, file)
    if (ex) (byComponent[c] ??= []).push(ex)
    else skipped.push(basename(file, ".tsx"))
  }
}

function storyName(component, example) {
  let s = example === component ? "demo" : example.slice(component.length + 1)
  s = s.replace(/-example$/, "") || "demo"
  return s === "demo" || s === "example" ? "Example" : title(s)
}

const FULLSCREEN = ["sidebar", "resizable", "data-table", "typography", "bubble", "attachment", "marker"]

function writeStories(file, storyTitle, description, examples, key) {
  const path = join(file)
  if (existsSync(path) && readFileSync(path, "utf8").includes("hand-written")) return
  examples.sort((a, b) => (storyName(key, a.name) === "Example" ? -1 : storyName(key, b.name) === "Example" ? 1 : a.name.localeCompare(b.name)))
  const used = new Set()
  const lines = [
    "// Generated by scripts/import-shadcn-examples.mjs from shadcn/ui's own examples. Do not edit by hand.",
    'import type { Meta, StoryObj } from "@storybook/react-vite"',
    "",
  ]
  examples.forEach((e, i) => {
    lines.push(
      e.exportName === "default"
        ? `import Example${i} from "@/stories/examples/${e.name}"`
        : `import { ${e.exportName} as Example${i} } from "@/stories/examples/${e.name}"`
    )
  })
  lines.push(
    "",
    "const meta = {",
    `  title: ${JSON.stringify(storyTitle)},`,
    `  tags: ["autodocs"],`,
    "  parameters: {",
    ...(FULLSCREEN.includes(key) ? ['    layout: "fullscreen",'] : []),
    `    docs: { description: { component: ${JSON.stringify(description)} } },`,
    "  },",
    "} satisfies Meta",
    "",
    "export default meta",
    "type Story = StoryObj<typeof meta>",
    ""
  )
  examples.forEach((e, i) => {
    let n = pascal(storyName(key, e.name).replace(/\s+/g, "-").toLowerCase()).replace(/[^A-Za-z0-9]/g, "")
    if (/^\d/.test(n)) n = "V" + n
    while (used.has(n)) n += "2"
    used.add(n)
    const label = storyName(key, e.name)
    lines.push(`export const ${n}: Story = {`, `  name: ${JSON.stringify(label)},`, `  tags: ["!dev"],`, `  render: () => <Example${i} />,`, "}", "")
  })
  writeFileSync(path, lines.filter((l, i, a) => !(l === "" && a[i - 1] === "")).join("\n"))
}

let count = 0
for (const [c, examples] of Object.entries(byComponent)) {
  writeStories(join(outStories, `${c}.stories.tsx`), `Components/${title(c)}`, descriptions[c] ?? "", examples, c)
  count += examples.length
}
const PATTERN_ABOUT = {
  "date-picker": "Date picker built from Popover, Button and Calendar.",
  "data-table": "Sortable, filterable table built from Table, Checkbox, DropdownMenu and Input with TanStack Table.",
  typography: "Text styles for headings, paragraphs, lists and quotes, using only semantic tokens.",
}
for (const [p, examples] of Object.entries(patterns)) {
  if (!examples.length) continue
  const t = p === "typography" ? "Foundations/Typography" : `Patterns/${title(p)}`
  writeStories(join(p === "typography" ? join(root, "stories/foundations") : outPatterns, `${p}.stories.tsx`), t, PATTERN_ABOUT[p], examples, p)
  count += examples.length
}
const missing = components.filter((c) => !byComponent[c])
console.log(`${count} stories for ${Object.keys(byComponent).length} components.`)
console.log(`No examples (write by hand): ${missing.join(", ") || "none"}`)
console.log(`Skipped examples: ${skipped.join(", ")}`)
