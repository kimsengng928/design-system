# Chart

Wrapper for Recharts charts that applies chart-1 to chart-5 colours, tooltip and legend.

## When to use

- Showing data visually with Recharts, using the chart-1 to chart-5 tokens

## When not to use

- A single number: show it as text
- Exact values people need to compare: use Table

## Options

- ChartContainer with a config that maps each series to a label and colour
- ChartTooltip with `indicator="dot"`, `"line"` or `"dashed"`
- ChartLegend

## Accessibility and content

- Add a text summary of the key insight
- Don't rely on colour alone to tell series apart; label them
