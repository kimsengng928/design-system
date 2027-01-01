// For more info, see https://github.com/storybookjs/eslint-plugin-storybook#configuration-flat-config-format
import storybook from "eslint-plugin-storybook";
import tseslint from "typescript-eslint"

import designSystem from "./eslint/design-system.js"

export default [
  { ignores: ["node_modules/", "storybook-static/", "dist/"] },
  {
    files: ["**/*.{ts,tsx}"],
    languageOptions: { parser: tseslint.parser, parserOptions: { ecmaFeatures: { jsx: true } } },
  },
  ...designSystem,
  ...storybook.configs["flat/recommended"],
]
