# Sidebar

App sidebar with groups, menus, collapse and mobile behaviour.

## When to use

- The main navigation of an app with many sections

## When not to use

- Simple websites: use Navigation Menu
- Temporary panels: use Sheet

## Options

- `variant="sidebar"`, `"floating"` or `"inset"`
- `collapsible="offcanvas"`, `"icon"` or `"none"`
- `side="left"` or `"right"`
- SidebarMenuButton `variant="default"` or `"outline"`, `size="default"`, `"sm"`, `"lg"`
- Wrap the app in SidebarProvider

## Accessibility and content

- Mark the active item with isActive
- Collapsed icon mode needs tooltips on items
- Keyboard shortcut (⌘/Ctrl+B) toggles it
