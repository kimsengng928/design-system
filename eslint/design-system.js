// Shared ESLint rules for apps that use this design system.
// Usage in an app's eslint.config.js:
//   import designSystem from "@kimsengng928/design-system/eslint"
//   export default [...designSystem]

const ICON_MESSAGE =
  "Lucide is the only icon set in the design system. Import icons from \"lucide-react\" instead. " +
  "Browse them in Storybook under Foundations > Icons. If no Lucide icon fits, raise a request instead of adding another library."

// Other icon libraries. Blocked so every app uses the same icons.
export const BLOCKED_ICON_LIBRARIES = [
  "@tabler/icons-react",
  "@tabler/icons",
  "react-icons",
  "@heroicons/react",
  "@phosphor-icons/react",
  "phosphor-react",
  "@radix-ui/react-icons",
  "hugeicons-react",
  "@hugeicons/react",
  "@hugeicons/core-free-icons",
  "@mui/icons-material",
  "@fortawesome/react-fontawesome",
  "@remixicon/react",
  "iconoir-react",
  "@iconify/react",
  "react-feather",
  "@primer/octicons-react",
  "@carbon/icons-react",
  "@ant-design/icons",
  "lucide-vue-next",
  "lucide-svelte",
]

export default [
  {
    files: ["**/*.{js,jsx,ts,tsx}"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: BLOCKED_ICON_LIBRARIES.flatMap((name) => [name, `${name}/*`]),
              message: ICON_MESSAGE,
            },
          ],
        },
      ],
    },
  },
]
