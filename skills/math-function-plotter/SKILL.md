---
name: math-function-plotter
description: >-
  Visualizes LaTeX formulas from biz_logic.md as interactive function graphs to expose
  correlations between business metrics.
version: "2.0.0"
last_reviewed: "2026-08-25"
status: active
scope: co-price
owner: core-engine-dev
prerequisites: formula section anchor in docs/biz_logic.md
metadata:
  type: process
  triggers:
    - "plot formula"
    - "visualize BIZ_LOGIC"
    - "function graph"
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
