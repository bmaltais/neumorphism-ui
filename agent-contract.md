# AI Coding Agent Contract — Neumorphism UI Standard

Include this file in coding-agent prompts (`AGENTS.md`, Cursor rules, or Claude Code context) when building UI with this design system.

## Mandatory Rules (DO)
1. **Read `tokens.json` first.** Never invent hex colors, shadow offsets, or blur radii. Consume `--neu-*` CSS custom properties (Web) or `NeuTokens.theme(name)` (Qt Quick).
2. **Scope everything inside `.neu-root`.** Set `data-theme="light|dark|high-contrast"` and `data-accent="indigo|emerald|amber"` on the container.
3. **Use `.neu-btn-primary` (flat accent fill) for every primary CTA.**
4. **Keep `1px solid var(--neu-border-control)` on every interactive soft control** so boundaries meet WCAG 1.4.11 (>= 3:1).
5. **Provide dual state cues on toggle/pressed/selected states:** combine `sunken` shadow with `--neu-border-strong` AND `--neu-accent` color/icon/label change.
6. **Preserve `:focus-visible` (`3px solid var(--neu-focus-ring)` with `3px` offset)** and `prefers-contrast: more` fallbacks.
7. **After editing `tokens.json`, run `python3 scripts/build.py` and verify `python3 scripts/build.py --check` exits `0`.**

## Forbidden Anti-Patterns (DO NOT)
- **DO NOT** create soft-extruded primary CTAs (shadow-only buttons with surface-colored backgrounds).
- **DO NOT** remove control borders for a 'cleaner' pure-neumorphic look.
- **DO NOT** use `#000000` (pure black) or `#ffffff` (pure white) as neumorphic canvases (except `#ffffff` in high-contrast flat mode).
- **DO NOT** animate `box-shadow` directly; animate `opacity` on pseudo-elements (`::before` / `::after`).
- **DO NOT** apply multi-layered shadows to table rows, long scrolling lists, body prose, or primary navigation links.
- **DO NOT** use `Qt.lighter()` / `Color.lighter()` or HSL lightness shifts to generate shadow colors; use OKLCH / `NeuTokens.shiftOklab()`.
- **DO NOT** edit generated files (`tokens.css`, `qt-quick-tokens.js`, `tokens-data.js`) by hand — edit `tokens.json` and rebuild.

## Allowed Component Classes
- Surfaces: `.neu-card`, `.neu-card-concave`, `.neu-surface-flat`, `.neu-surface-sunken`
- Actions: `.neu-btn-primary` (primary CTA), `.neu-btn-soft` (secondary tactile action)
- Inputs & Controls: `.neu-input`, `.neu-toggle` + `.neu-toggle-thumb`, `.neu-segmented` + `.neu-segmented-btn`, `.neu-slider`
- Test Hooks: `data-force-hover="true"`, `data-force-active="true"`, `data-force-focus-visible="true"`
