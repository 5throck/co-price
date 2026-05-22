---
name: Math Function Plotter
description: >
  Use when: visualizing LaTeX formulas, plotting BIZ_LOGIC math functions, or generating formula graphs.
version: 1.0.0
---

# Math Formula Visualization (`math-function-plotter-plotly`)

## 1. Description
Visualizing correlations between business metrics and creating interactive graphs.

## 2. Trigger Criteria
- "Plot BEP"
- "Visualize function"
- "Create cost threshold graph"

## 3. Allowed Tools
- `write_to_file`
- `replace_file_content`

## 4. Behavior Rules
- Use React visualization libraries (e.g., Recharts, Plotly) to visually report Break-Even Point (BEP) curves or changes in margin rates relative to sales volume.
- Ensure graphs are interactive and visually clear.

## 5. Expected Output
A React component (`.tsx`) rendering the mathematical function accurately.
