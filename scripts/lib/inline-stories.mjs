// Builds a story file whose stories hold their example code inline.
//
// Storybook's MCP server and agent skills show a story's own render code to AI
// agents. A story that only renders an imported example (`<Example0 />`) shows
// them nothing useful, so every example's code is moved into the story itself.
import ts from "typescript"

const DECL_KINDS = new Set([
  ts.SyntaxKind.FunctionDeclaration,
  ts.SyntaxKind.ClassDeclaration,
  ts.SyntaxKind.InterfaceDeclaration,
  ts.SyntaxKind.TypeAliasDeclaration,
  ts.SyntaxKind.EnumDeclaration,
])

function declaredNames(stmt) {
  if (ts.isVariableStatement(stmt)) {
    const names = []
    const visit = (n) => {
      if (ts.isIdentifier(n)) names.push(n.text)
      else if (ts.isObjectBindingPattern(n) || ts.isArrayBindingPattern(n)) n.elements.forEach((e) => e.name && visit(e.name))
    }
    stmt.declarationList.declarations.forEach((d) => visit(d.name))
    return names
  }
  if (DECL_KINDS.has(stmt.kind) && stmt.name) return [stmt.name.text]
  return []
}

// Identifiers that are not references to a binding (property names, JSX attribute names...).
function isNonReference(id) {
  const p = id.parent
  if (!p) return false
  if (ts.isPropertyAccessExpression(p) && p.name === id) return true
  if (ts.isQualifiedName(p) && p.right === id) return true
  if ((ts.isPropertyAssignment(p) || ts.isPropertySignature(p) || ts.isMethodDeclaration(p) || ts.isPropertyDeclaration(p) || ts.isMethodSignature(p)) && p.name === id) return true
  if (ts.isJsxAttribute(p) && p.name === id) return true
  if (ts.isBindingElement(p) && p.propertyName === id) return true
  if (ts.isImportSpecifier(p) || ts.isExportSpecifier(p)) return true
  return false
}

function renameInText(code, renames) {
  if (!renames.size) return code
  const sf = ts.createSourceFile("x.tsx", code, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX)
  const edits = []
  const visit = (n) => {
    if (ts.isIdentifier(n) && renames.has(n.text) && !isNonReference(n)) {
      // shorthand { name } must become { name: newName }
      if (ts.isShorthandPropertyAssignment(n.parent)) edits.push([n.getStart(sf), n.end, `${n.text}: ${renames.get(n.text)}`])
      else edits.push([n.getStart(sf), n.end, renames.get(n.text)])
    }
    ts.forEachChild(n, visit)
  }
  visit(sf)
  edits.sort((a, b) => b[0] - a[0])
  for (const [s, e, t] of edits) code = code.slice(0, s) + t + code.slice(e)
  return code
}

function stripExport(text) {
  return text.replace(/^export\s+default\s+/, "").replace(/^export\s+/, "")
}

/**
 * @param {object} file
 * @param {string} file.header  comment placed at the top of the file
 * @param {object} file.meta    { title?, component?, componentImport?, subcomponents?, tags?, layout?, description? }
 * @param {{code: string, exportName: string, story: string, name: string, extra?: string}[]} file.examples
 */
export function buildStoryFile({ header, meta, examples }) {
  const imports = new Map() // module -> { default, namespace, named: Map(local -> {imported, type}) , sideEffect }
  const taken = new Map() // local name -> module (imports) or "decl"
  const addImport = (mod, kind, local, imported = local, type = false) => {
    const entry = imports.get(mod) ?? { named: new Map() }
    imports.set(mod, entry)
    if (kind === "side") entry.sideEffect = true
    if (kind === "default") {
      if (entry.namespace === local) return
      entry.default = local
    }
    if (kind === "namespace") {
      if (entry.default === local) delete entry.default
      entry.namespace = local
      if (taken.get(local) === mod) return
    }
    if (kind === "named") {
      const prev = entry.named.get(local)
      entry.named.set(local, { imported, type: prev ? prev.type && type : type })
    }
    if (kind !== "side") {
      const owner = taken.get(local)
      if (owner === mod) return
      if (owner) throw new Error(`"${local}" is imported from both ${owner} and ${mod}`)
      taken.set(local, mod)
    }
  }
  addImport("@storybook/react-vite", "named", "Meta", "Meta", true)
  addImport("@storybook/react-vite", "named", "StoryObj", "StoryObj", true)
  if (meta.component) {
    addImport(meta.componentImport, "named", meta.component)
    for (const s of meta.subcomponents ?? []) addImport(meta.componentImport, "named", s)
  }

  const helpers = []
  const stories = []
  for (const ex of examples) {
    const sf = ts.createSourceFile("x.tsx", ex.code, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX)
    // find names this example declares at the top level, and rename any that clash
    const renames = new Map()
    for (const stmt of sf.statements) {
      for (const n of declaredNames(stmt)) {
        if (taken.has(n)) {
          let i = 2
          while (taken.has(`${n}${i}`)) i++
          renames.set(n, `${n}${i}`)
          taken.set(`${n}${i}`, "decl")
        } else taken.set(n, "decl")
      }
    }
    let render = null
    for (const stmt of sf.statements) {
      if (ts.isImportDeclaration(stmt)) {
        const mod = stmt.moduleSpecifier.text
        const clause = stmt.importClause
        if (!clause) {
          addImport(mod, "side")
          continue
        }
        const typeOnly = clause.isTypeOnly
        if (clause.name) addImport(mod, "default", clause.name.text)
        const nb = clause.namedBindings
        if (nb && ts.isNamespaceImport(nb)) addImport(mod, "namespace", nb.name.text)
        if (nb && ts.isNamedImports(nb))
          for (const el of nb.elements) addImport(mod, "named", el.name.text, (el.propertyName ?? el.name).text, typeOnly || el.isTypeOnly)
        continue
      }
      if (ts.isExpressionStatement(stmt) && ts.isStringLiteral(stmt.expression)) continue // "use client"
      const text = renameInText(stripExport(stmt.getText(sf)), renames)
      const isRender =
        ts.isFunctionDeclaration(stmt) &&
        stmt.name &&
        (ex.exportName === "default"
          ? stmt.modifiers?.some((m) => m.kind === ts.SyntaxKind.DefaultKeyword)
          : stmt.name.text === ex.exportName)
      if (isRender) render = text
      else helpers.push(text)
    }
    if (!render) throw new Error(`No example function found for story ${ex.story}`)
    stories.push({ ...ex, render })
  }

  // story exports are top-level names too: rename a story that clashes
  for (const s of stories) {
    let name = s.story
    while (taken.has(name)) name += "Story"
    taken.set(name, "story")
    s.story = name
  }

  const importLines = []
  const mods = [...imports.keys()].sort((a, b) => {
    const rank = (m) => (m.startsWith("@storybook") ? 0 : m.startsWith("@/") ? 2 : 1)
    return rank(a) - rank(b) || a.localeCompare(b)
  })
  for (const mod of mods) {
    const e = imports.get(mod)
    const named = [...e.named.entries()].sort((a, b) => a[0].localeCompare(b[0]))
    const allType = named.length && named.every(([, v]) => v.type) && !e.default && !e.namespace
    const spec = named.map(([local, v]) => `${v.type && !allType ? "type " : ""}${v.imported === local ? local : `${v.imported} as ${local}`}`)
    if (e.namespace) importLines.push(`import ${e.default ? e.default + ", " : ""}* as ${e.namespace} from "${mod}"`)
    if (spec.length || (e.default && !e.namespace))
      importLines.push(
        `import ${allType ? "type " : ""}${[e.default && !e.namespace ? e.default : null, spec.length ? `{ ${spec.join(", ")} }` : null].filter(Boolean).join(", ")} from "${mod}"`
      )
    if (e.sideEffect && !e.default && !e.namespace && !spec.length) importLines.push(`import "${mod}"`)
  }

  const indent = (s, n) => s.split("\n").map((l, i) => (i && l ? " ".repeat(n) + l : l)).join("\n")
  const out = [header, ...importLines, ""]
  if (helpers.length) out.push(...helpers.flatMap((h) => [h, ""]))
  out.push("const meta = {")
  if (meta.title) out.push(`  title: ${JSON.stringify(meta.title)},`)
  if (meta.component) out.push(`  component: ${meta.component},`)
  if (meta.subcomponents?.length) out.push(`  subcomponents: { ${meta.subcomponents.join(", ")} },`)
  if (meta.tags?.length) out.push(`  tags: ${JSON.stringify(meta.tags)},`)
  const params = []
  if (meta.layout) params.push(`layout: ${JSON.stringify(meta.layout)}`)
  if (meta.description) params.push(`docs: { description: { component: ${JSON.stringify(meta.description)} } }`)
  if (params.length) out.push("  parameters: {", ...params.map((p) => `    ${p},`), "  },")
  out.push("} satisfies Meta" + (meta.component ? `<typeof ${meta.component}>` : ""), "", "export default meta", "type Story = StoryObj<typeof meta>", "")
  for (const s of stories) {
    out.push(`export const ${s.story}: Story = {`)
    out.push(`  name: ${JSON.stringify(s.name)},`)
    out.push(`  tags: ${JSON.stringify(s.tags ?? ["!dev"])},`)
    if (s.extra) out.push(s.extra)
    out.push(`  render: ${indent(s.render, 2)},`)
    out.push("}", "")
  }
  return out.join("\n").replace(/\n{3,}/g, "\n\n")
}
