# AI Coding Agent Contract — Neumorphism UI Standard

Include this file in coding-agent prompts (`AGENTS.md`, Cursor rules, or Claude Code context) when building UI with this design system.

## Mandatory Rules (DO)
1. **Read `tokens.json` first.** Never invent hex colors, shadow offsets, or blur radii. Consume `--neu-*` CSS custom properties (Web) or `NeuTokens.theme(name)` (Qt Quick).
2. **Scope everything inside `.neu-root`.** Set `data-theme="light|dark|high-contrast"` and `data-accent="orange|indigo|emerald|amber"` on the container.
3. **Use `.neu-btn-primary` (flat accent fill) for every primary CTA.**
4. **Keep the moulded look:** raised cards, sunken wells, and moulded surfaces get NO hard dark outlines — rely on layered shadows, the convex face gradient, and the 1px inner top specular rim. Interactive controls keep the whisper-soft translucent `1px solid var(--neu-border-control)` edge at rest; High-Contrast mode adds crisp 2px solid borders automatically.
5. **Default accent is hardware `orange`** (`indigo`, `emerald`, `amber` remain selectable).
6. **Provide dual state cues on toggle/pressed/selected states:** combine `sunken` shadow with `--neu-border-strong` AND `--neu-accent` color/icon/label change.
7. **Preserve `:focus-visible` (`3px solid var(--neu-focus-ring)` with `3px` offset)** and `prefers-contrast: more` fallbacks.
8. **After editing `tokens.json`, run `python3 scripts/build.py` and verify `python3 scripts/build.py --check` exits `0`.**

## Forbidden Anti-Patterns (DO NOT)
- **DO NOT** create soft-extruded primary CTAs (shadow-only buttons with surface-colored backgrounds).
- **DO NOT** add hard dark outlines around raised or sunken moulded surfaces (it breaks the moulded effect).
- **DO NOT** use `#000000` (pure black) or `#ffffff` (pure white) as neumorphic canvases (except `#ffffff` in high-contrast flat mode).
- **DO NOT** animate `box-shadow` directly; animate `opacity` on pseudo-elements (`::before` / `::after`).
- **DO NOT** apply multi-layered shadows to table rows, long scrolling lists, body prose, or primary navigation links.
- **DO NOT** use `Qt.lighter()` / `Color.lighter()` or HSL lightness shifts to generate shadow colors; use OKLCH / `NeuTokens.shiftOklab()`.
- **DO NOT** edit generated files (`tokens.css`, `qt-quick-tokens.js`, `tokens-data.js`) by hand — edit `tokens.json` and rebuild.

## Allowed Component Classes
- Surfaces: `.neu-card`, `.neu-card-concave`, `.neu-surface-flat`, `.neu-surface-sunken`
- Actions: `.neu-btn-primary` (primary CTA), `.neu-btn-soft` (secondary tactile action)
- Inputs & Controls: `.neu-input`, `.neu-toggle` + `.neu-toggle-thumb`, `.neu-segmented` + `.neu-segmented-btn`, `.neu-slider`
- Scrollbars: `.neu-scroll` (apply to any scrollable container)
- Icon Buttons: `.neu-btn-icon` (circular icon button; `aria-pressed` for toggles)
- Form Fields: `.neu-textarea`, `.neu-select`, `.neu-input-group` + `.neu-input-group-icon`, `.neu-label`, `.neu-help`, `.neu-input-error`, `.neu-input-success`, `.neu-error-text`, `.neu-success-text`, `.neu-checkbox`, `.neu-radio`, `.neu-check-row`
- Dropdown Menu: `.neu-dropdown`, `.neu-dropdown-trigger`, `.neu-menu`, `.neu-menu-item`, `.neu-menu-separator`
- Content Tabs: `.neu-tabs`, `.neu-tab`, `.neu-tabpanel`
- Feedback: `.neu-progress` + `.neu-progress-fill`, `.neu-spinner` (+ `.neu-spinner-sm`), `.neu-badge` + `.neu-badge-accent/-success/-warning/-danger/-info`, `.neu-chip`, `.neu-alert` + `.neu-alert-info/-success/-warning/-danger`
- Structure: `.neu-divider` (+ `.neu-divider-vertical`), `.neu-table-wrap` + `.neu-table`, `.neu-nav` + `.neu-nav-item` (`aria-current="page"`), `.neu-breadcrumb`, `details.neu-accordion`
- Overlays: `.neu-tooltip-wrap` + `.neu-tooltip` (+ `.neu-tooltip-right`, `data-open="true"`), `.neu-modal-backdrop` + `.neu-modal`
- Semantic tokens: `--neu-success`, `--neu-warning`, `--neu-danger`, `--neu-info` (+ `-soft` tints); scrollbar tokens `--neu-scrollbar-*`
- Test Hooks: `data-force-hover="true"`, `data-force-active="true"`, `data-force-focus-visible="true"`

## Basic UI Kit Rules
- **Use the defined class for each element** instead of inventing new neumorphic styles; see SPEC.md section 5b for the full state matrix.
- **Status is never color-only:** pair status colors with an icon, glyph, or text label (badges include a dot; alerts include an icon and title; validation messages include a glyph and text).
- **Tables, nav lists, breadcrumbs, and accordions stay flat** — no per-row or per-item extrusion.
- **Dropdown menus and modals** are the only floating surfaces; they use `--neu-shadow-overlay` and must close on `Escape`.
- **Scrollbars:** add `.neu-scroll` to scroll containers; never hide scrollbars on overflowing content.
