import { addons } from "storybook/manager-api"
import { create } from "storybook/theming"

addons.setConfig({
  layout: {
    showPanel: false,
  },
  theme: create({ base: "light", brandTitle: "Kimseng Design System", brandUrl: "https://github.com/kimsengng928/design-system" }),
})
