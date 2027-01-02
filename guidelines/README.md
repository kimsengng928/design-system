# Kimseng Design System: component guidelines

One file per component: what it is, how to import and use it, when to use it and what to use instead, related components, do and don't rules, options and accessibility notes. Storybook shows each file as the component's docs page, and its MCP server serves the same text to AI agents. AI agents: read the file for a component before using it. If nothing here fits the request, follow the "When something is missing" rule in [AGENTS.md](../AGENTS.md).

| Component | What it is for |
|---|---|
| [Accordion](components/accordion.mdx) | Stacked headings that expand to show or hide content. |
| [Alert Dialog](components/alert-dialog.mdx) | Modal that interrupts the user to confirm an important action. |
| [Alert](components/alert.mdx) | Inline message that calls attention to information or an error. |
| [Aspect Ratio](components/aspect-ratio.mdx) | Keeps content (image, video) at a fixed width-to-height ratio. |
| [Attachment](components/attachment.mdx) | File or media attachment card with title, description and actions (chat and messaging). |
| [Avatar](components/avatar.mdx) | User image with a fallback for initials. |
| [Badge](components/badge.mdx) | Small label for status, count or category. |
| [Breadcrumb](components/breadcrumb.mdx) | Shows the current page's location in a hierarchy. |
| [Bubble](components/bubble.mdx) | Chat message bubble, with grouping and reactions. |
| [Button Group](components/button-group.mdx) | Groups related buttons together as one control. |
| [Button](components/button.mdx) | Triggers an action. Variants: default, destructive, outline, secondary, ghost, link. |
| [Calendar](components/calendar.mdx) | Date picker grid for choosing a date or range. |
| [Card](components/card.mdx) | Container with header, content and footer. |
| [Carousel](components/carousel.mdx) | Horizontally scrolling set of slides with previous and next buttons. |
| [Chart](components/chart.mdx) | Wrapper for Recharts charts that applies chart-1 to chart-5 colours, tooltip and legend. |
| [Checkbox](components/checkbox.mdx) | Toggle a single option on or off. |
| [Collapsible](components/collapsible.mdx) | Show or hide a single section of content. |
| [Combobox](components/combobox.mdx) | Text input with a filterable list of options. |
| [Command](components/command.mdx) | Searchable command menu (command palette). |
| [Context Menu](components/context-menu.mdx) | Menu that opens on right-click. |
| [Dialog](components/dialog.mdx) | Modal window over the page. |
| [Direction](components/direction.mdx) | Provider that sets left-to-right or right-to-left layout. No visual styling. |
| [Drawer](components/drawer.mdx) | Panel that slides up from the bottom (mobile-friendly dialog). |
| [Dropdown Menu](components/dropdown-menu.mdx) | Menu that opens from a button. |
| [Empty](components/empty.mdx) | Empty state with icon, title, description and actions. |
| [Field](components/field.mdx) | Form field layout: label, control, description and error message. |
| [Form](components/form.mdx) | Forms with validation: Field with React Hook Form's Controller and zod. |
| [Hover Card](components/hover-card.mdx) | Preview card shown on hover over a link. |
| [Input Group](components/input-group.mdx) | Input with attached icons, text or buttons. |
| [Input Otp](components/input-otp.mdx) | One-time passcode input split into boxes. |
| [Input](components/input.mdx) | Single-line text field. |
| [Item](components/item.mdx) | Flexible list row with media, title, description and actions. |
| [Kbd](components/kbd.mdx) | Displays a keyboard key or shortcut. |
| [Label](components/label.mdx) | Accessible label for a form control. |
| [Marker](components/marker.mdx) | Inline marker in a message stream, such as a date divider or system note. |
| [Menubar](components/menubar.mdx) | Horizontal application menu bar (File, Edit, View). |
| [Message Scroller](components/message-scroller.mdx) | Scroll container for a chat thread that keeps the latest message in view. |
| [Message](components/message.mdx) | Chat message layout with avatar, header, content and footer. |
| [Native Select](components/native-select.mdx) | Styled browser-native select element. |
| [Navigation Menu](components/navigation-menu.mdx) | Site navigation with dropdown panels. |
| [Pagination](components/pagination.mdx) | Page navigation with previous, next and page numbers. |
| [Popover](components/popover.mdx) | Floating panel anchored to a trigger. |
| [Progress](components/progress.mdx) | Bar showing completion of a task. |
| [Radio Group](components/radio-group.mdx) | Choose one option from a set. |
| [Resizable](components/resizable.mdx) | Panels the user can resize by dragging a handle. |
| [Scroll Area](components/scroll-area.mdx) | Scroll container with custom scrollbars. |
| [Select](components/select.mdx) | Choose one option from a dropdown list. |
| [Separator](components/separator.mdx) | Horizontal or vertical divider line. |
| [Sheet](components/sheet.mdx) | Panel that slides in from an edge of the screen. |
| [Sidebar](components/sidebar.mdx) | App sidebar with groups, menus, collapse and mobile behaviour. |
| [Skeleton](components/skeleton.mdx) | Placeholder shape shown while content loads. |
| [Slider](components/slider.mdx) | Choose a value or range by dragging. |
| [Sonner](components/sonner.mdx) | Toast notifications (built on the Sonner library). |
| [Spinner](components/spinner.mdx) | Animated loading indicator. |
| [Switch](components/switch.mdx) | On/off toggle for a setting. |
| [Table](components/table.mdx) | Data table layout: header, rows, cells, footer, caption. |
| [Tabs](components/tabs.mdx) | Switch between views in the same space. |
| [Textarea](components/textarea.mdx) | Multi-line text field. |
| [Toggle Group](components/toggle-group.mdx) | Set of toggle buttons, single or multiple selection. |
| [Toggle](components/toggle.mdx) | Button that switches between on and off. |
| [Tooltip](components/tooltip.mdx) | Short text label shown on hover or focus. |

## Foundations

| Page | What it covers |
|---|---|
| [Design tokens](foundations/design-tokens.mdx) | Which colour classes to use for each role, and every step of every scale. Generated by `npm run tokens` |
| [Branding](foundations/branding.mdx) | Look (colour, type, shape, depth) and voice and tone |
| [Accessibility](foundations/accessibility.mdx) | Labels, keyboard and focus, contrast, structure, motion and testing |
| [Spacing](foundations/spacing.mdx) | The spacing scale and common choices |
| [Typography](foundations/typography.mdx) | Font families, sizes, weights and headings |
| [Borders](foundations/borders.mdx) | Border, ring and outline widths and the focus ring |
| [Icons](foundations/icons.mdx) | Lucide only: sizes, colours and accessibility |
