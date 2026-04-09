# UI/UX Design System v5.1

This document defines the design tokens, component anatomy, and UX principles to maintain the visual consistency and user experience quality of the **AIG Platform**. We pursue a harmony of informational depth and aesthetics from the perspective of a 20-year domain expert.

---

### 🏛️ Core Principles

1.  **Expert Density**: Maintain optimal margins (Grid) and information volume so that information does not feel sparse even on a 24-inch large screen. Maximize visual hierarchy so users can grasp the business context at a glance.
2.  **Visual Trust**: All numeric data must be precisely aligned. Under the belief that technical accuracy is the completion of design, decimal places and unit notations are strictly managed.

---

## 1. Visual Tokens & Color System

### 1.1. HSL Semantic Palette
- **Surface Primary**: `hsl(240, 10%, 4%)` - Abyssal black.
- **Surface Secondary**: `hsl(240, 10%, 8%)` - Auxiliary background and card sections.
- **Glass Base**: `hsla(0, 0%, 100%, 0.03)` - Base background for glassmorphism.
- **Accent Sales (Blue)**: `hsl(217, 91%, 60%)`
- **Accent Price (Purple)**: `hsl(271, 81%, 56%)`
- **Accent Profit (Emerald)**: `hsl(158, 64%, 52%)`
- **Accent Loss (Rose)**: `hsl(346, 84%, 61%)`

### 1.2. Glass Effects
- **Blur Standard**: `backdrop-filter: blur(24px);`
- **Radius**: `1.5rem (24px)`
- **Border**: `hsla(0, 0%, 100%, 0.08)`

---

## 2. Typography

- **San-serif (KR/EN)**: `Pretendard`, `Inter`, `sans-serif`
- **Monospace (Numeric Data)**: `JetBrains Mono`, `Roboto Mono`, `monospace`
    - Apply the **Tabular-nums** attribute by default for numeric readability and alignment.
- **Data Label Style**: 10px / Black (900) / Uppercase / Tracking 0.2em / Gray-600
- **Case Standard**:
    - **HEADINGS (H1-H4)**: Apply global UPPERCASE (emphasizing the aesthetics of professional tools).
    - **LABELS (Table Headers, Input Labels)**: Apply global UPPERCASE.
    - **BUTTONS (Primary Actions)**: Apply global UPPERCASE.
    - **BODY COPY (Descriptions)**: Apply Sentence case.
- **Global Numeric Units**: Use K (Thousand), M (Million), and B (Billion) units in the English locale to improve information density.

---

## 3. Standard Component Anatomy

### 3.1. Strategic Data Card
1.  **Header**: Domain icon (20px) + Subtitle (Caption) + Action menu.
2.  **Body**: High-contrast single metric (H2, Monospace) + Unit matching.
3.  **Footer**: Increase/Decrease rate bubble badge + Sparkline trend (Optional).

### 3.2. Precision Numerical Input
- **Formatting**: Auto-handling of thousand separators (`,`) and currency symbols in real-time during input.
- **Aesthetics**: Removal of spin buttons for `input[type=number]`, ensuring generous typing margins.
- **State**: `glow` effect and `brand-blue` border emphasis on focus.

### 3.3. Command Center (Sidebar)
- **Structure**: Reduces cognitive load through functional grouping (Sales, Expenses, Analysis, Settings).
- **Icons**: 20px monochrome icon set based on Lucide-react.

---

## 4. UX & Interaction Principles

1.  **Strategic Density**: Maintain minimum margins (24px) and information density so as not to look isolated or empty even on a 24-inch large screen (1920x1080).
2.  **Responsive Adaptation**: Manage the size of all interactive targets to be at least 44px, considering tablet (iPad) touch environments.
3.  **Micro-animations**: Apply smooth transitions during tab switching and subtle Pulse effects during input validation.

---

## 5. Design Review Discipline
> "An ordinary UI is a failure. Every page must possess the depth of glassmorphism and the sophistication of HSL accent colors. Numeric data must be vertically aligned using **JetBrains Mono** and **Tabular-nums** to provide trust as a professional tool."

---

## 6. Implementation Audit Rules (AIG Design Agent)

### 6.1. Color Token Usage Rules (Mandatory)
- **Prohibit Hardcoding**: No direct use of hex codes like `bg-[#0a0a0b]`. Use CSS variables (`var(--background)`) or Tailwind semantic tokens (`bg-background`).
- **Tailwind Custom Token Registry**: Register `background: 'var(--background)'`, `surface: 'var(--surface)'`, etc., in `theme.extend.colors` of `tailwind.config.ts`.
- **Dark Mode Only**: Strictly prohibit bright backgrounds like `bg-[#f8f9fa]`.

### 6.2. Border Radius Hierarchy Tokens (Mandatory)
| Level | Token | Applied To |
|---|---|---|
| Primary Card | `rounded-3xl` (24px) | Main cards, panels |
| Inner Panel | `rounded-2xl` (20px) | Internal sub-areas of cards |
| Control | `rounded-xl` (16px) | Buttons, inputs, badges |

### 6.3. I18N Hardcoding Prohibition (Mandatory)
- All UI text must be referenced via translation keys through the `t()` function.
- Update both `ko.json` and `en.json` simultaneously when adding new translation keys.

### 6.4. Loading/Spinner Component Standarization
- Prohibit inline `border-blue-500/30 border-t-blue-500 animate-spin` patterns.
- Reuse the common `<LoadingSpinner />` component under `src/components/common/`.

### 6.5. Accent Color 4-Level Opacity Rule
Accent colors must only be used in a 4-level hierarchy:
1. `/10` — Background (e.g., `bg-primary/10`)
2. `/20` — Border (e.g., `border-primary/20`)
3. `/30~60` — Focus ring, shadow
4. `400` — Text (e.g., `text-emerald-400`)

---
*Last updated: 2026-04-09*
