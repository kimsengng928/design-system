# Breadcrumb

Shows the current page's location in a hierarchy.

## When to use

- Showing where a page sits in a hierarchy of three or more levels, and letting people go back up

## When not to use

- Flat sites or the top level of an app
- Step-by-step flows: show progress instead

## Options

- Use BreadcrumbEllipsis or a dropdown to collapse long paths
- The last item is BreadcrumbPage (current page, not a link)

## Accessibility and content

- Rendered as nav with aria-`label="breadcrumb"`
- Current page has aria-`current="page"`
