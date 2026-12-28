# AI Coding Agent Contract — Neumorphism UI Standard

Include this file in coding-agent prompts (`AGENTS.md`, Cursor rules, or Claude Code context) when building UI with this design system.

## Mandatory Rules (DO)
1. **Read `tokens.json` first.** Never invent hex colors, shadow offsets, or blur radii. Consume `--neu-*` CSS custom properties (Web) or `NeuTokens.theme(name)` (Qt Quick).
2. **Scope everything inside `.neu-root`.** Set `data-theme="light|dark|high-contrast"` and `data-accent="orange|indigo|emerald|amber"` on the container.
3. **Use `.neu-btn-primary` (flat accent fill) for every primary CTA.**
4. **No edge lines on raised cards and raised buttons** (no border, no inset rim). Use the soft outline `var(--neu-border-control)` only on wells whose shape is their one cue: fields, sliders, switches, checkboxes, radios, meters. Because resting outlines are below 3:1, every control must be identifiable by a label, icon or value text at >= 4.5:1.
5. **Default accent is hardware `orange`** (`indigo`, `emerald`, `amber` remain selectable).
6. **Use the right accent:** `--neu-accent` for fills with `--neu-on-accent` on them; `--neu-accent-text` for text, icons, rings and thin markers.
7. **Match surfaces:** canvas `--neu-surface`, cards and floating surfaces `--neu-surface-raised`; a control has the surface of its container.
8. **Selection:** one of several choices = one sunk strip with the chosen item raised, accent text; on/off = the control itself sunk with accent text or icon; current page or row = sunk with accent label. A taskbar or workspace strip is one of several: active item raised with an accent mark, others flat at rest and raised on hover.
9. **Rows:** one current row, sunk, never two. A shared pointer/keyboard highlight is the current row. With a separate selection, pointing gives only the 6% tint.
10. **Sliders and switches:** sunk groove, accent fill, raised knob in the surface colour in both themes, and a visible value on sliders.
11. **Focus:** `:focus-visible` is 3px at 3px offset where there is room, 2px on the control's own edge in dense rows, lists and bars; both >= 3:1. Show one ring at a time: a field focused only because its surface opened shows its caret alone.
12. **Hierarchy by token, not opacity:** use `--neu-text-secondary`; never fade text below 4.5:1 (disabled text excepted).
13. **High contrast:** keep the `prefers-contrast: more` fallback; where the platform has no such signal, ship a separate theme with depth off and 2px borders. Every menu and popup, right-click menus included, closes on `Escape`.
14. **MANDATORY: change the standard before diverging from it.** If a product needs to differ, first open a pull request on the standard with the evidence (a measurement, a user's observation, or a platform limit), add a row to `DECISIONS.md`, then implement. Settle any divergence you find by adopting or amending; never leave it.
15. **After editing `tokens.json`, run `python3 scripts/build.py` and verify `python3 scripts/build.py --check` exits `0`** (it checks drift and contrast; fix the colour, never the check).
16. **3D renderers only:** take heights, edges and movement from `depth.look` in `tokens.json` and follow SPEC.md section 9. Web and Qt Quick products ignore it and keep the flat primary button.

## Forbidden Anti-Patterns (DO NOT)
- **DO NOT** create soft-extruded primary CTAs (shadow-only buttons with surface-colored backgrounds).
- **DO NOT** add edge lines to raised cards or raised buttons, or hard dark outlines to any moulded surface.
- **DO NOT** use the accent fill colour as text, or white ink on the orange fill.
- **DO NOT** show two sunk rows in one menu or list.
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
- **Menus, modals and tooltips** are the floating surfaces: raised surface colour, primary text; menus use `--neu-shadow-overlay`, modals `--neu-shadow-modal`; menus and popups close on `Escape`.
- **Scrollbars:** add `.neu-scroll` to scroll containers; never hide scrollbars on overflowing content.
