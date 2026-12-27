# Neumorphism UI Standard

An enterprise-grade, spec-driven **Hybrid Neumorphism** design system with **zero-drift W3C Design Tokens**, OKLCH perceptual shadow math, WCAG 2.2 SC 1.4.11 accessibility guardrails, Web CSS, Qt Quick (QML) reference code, an AI coding-agent contract, and a live interactive GitHub Pages showcase.

## Visual Previews (Rendered from `index.html` + `tokens.json`)

Regenerate these previews anytime with `./scripts/capture-previews.sh` (captures live headless Chrome renders of `index.html` driven directly by `tokens.json` → `tokens.css` → `neumorphism.css`).

### Light Mode (`data-theme="light"`)
![Neumorphism UI Standard — Light Mode](./assets/preview-light.png)

### Dark Mode (`data-theme="dark"`)
![Neumorphism UI Standard — Dark Mode](./assets/preview-dark.png)

### High-Contrast Mode (`data-theme="high-contrast"` / `prefers-contrast: more`)
![Neumorphism UI Standard — High-Contrast Mode](./assets/preview-high-contrast.png)


### Basic UI Kit — Light Mode
![Neumorphism UI Standard — Basic UI Kit, Light Mode](./assets/preview-kit-light.png)

### Basic UI Kit — Dark Mode
![Neumorphism UI Standard — Basic UI Kit, Dark Mode](./assets/preview-kit-dark.png)

### Basic UI Kit — High-Contrast Mode
![Neumorphism UI Standard — Basic UI Kit, High-Contrast Mode](./assets/preview-kit-high-contrast.png)

### Modal Dialog (Light & Dark)
![Neumorphism UI Standard — Modal Dialog, Light Mode](./assets/preview-kit-modal-light.png)
![Neumorphism UI Standard — Modal Dialog, Dark Mode](./assets/preview-kit-modal-dark.png)

The Basic UI Kit captures use `index.html?view=kit` (kit section only) and `?modal=open` (dialog opened).

## Basic UI Kit Components (v1.1.0)

Scrollbars (`.neu-scroll`), icon buttons (`.neu-btn-icon`), text inputs, search input groups (`.neu-input-group`), textareas (`.neu-textarea`), native selects (`.neu-select`), custom dropdown menus (`.neu-dropdown` / `.neu-menu` / `.neu-menu-item`), validation states (`.neu-input-error` / `.neu-input-success`), checkboxes (`.neu-checkbox`), radio buttons (`.neu-radio`), toggles, segmented controls, content tabs (`.neu-tabs` / `.neu-tab` / `.neu-tabpanel`), sliders, progress bars (`.neu-progress`), spinners (`.neu-spinner`), badges (`.neu-badge-*`), alerts (`.neu-alert-*`), etched dividers (`.neu-divider`), data tables (`.neu-table`), navigation lists (`.neu-nav`), breadcrumbs (`.neu-breadcrumb`), accordions (`details.neu-accordion`), tooltips (`.neu-tooltip`), and modal dialogs (`.neu-modal`). Semantic status tokens (`success`, `warning`, `danger`, `info`) and scrollbar tokens live in `tokens.json`.

## Architecture (Single Source of Truth)

```text
tokens.json  (W3C Design Tokens — edit ONLY this file)
     │
     ▼  python3 scripts/build.py
     ├── tokens.css           (imported by neumorphism.css)
     ├── qt-quick-tokens.js   (imported by qt-quick-reference.qml)
     └── tokens-data.js       (loaded by index.html for live token tables)
```

## Repository File Map

| File | Purpose |
|---|---|
| `tokens.json` | **Single source of truth** (W3C Design Tokens Format: light, dark, high-contrast, accents, semantic status, scrollbar, elevation, radii, spacing, motion) |
| `scripts/build.py` | Zero-dependency Python 3 generator (`--check` flag verifies zero drift in CI) |
| `tokens.css` | Auto-generated scoped CSS custom properties (`.neu-root`) with OKLCH relative color upgrade + sRGB fallbacks |
| `neumorphism.css` | Scoped component stylesheet importing `./tokens.css` (surfaces, flat CTA, soft buttons, icon buttons, inputs, textarea, select, dropdown menu, checkboxes, radios, toggles, segmented controls, content tabs, slider, scrollbars, progress, spinner, badges, alerts, dividers, tables, nav, breadcrumbs, accordion, tooltip, modal) |
| `qt-quick-tokens.js` | Auto-generated Qt Quick `.pragma library` token table & perceptual Oklab color helper |
| `qt-quick-reference.qml` | Qt 6.9+ QML reference using `RectangularShadow`, `NeuTokens`, inset wells, and focus rings |
| `SPEC.md` | Full enterprise UI standard (principles, light physics, OKLCH math, WCAG contract, state matrices, QA checklist) |
| `agent-contract.md` | Strict ruleset and anti-pattern list for AI coding agents |
| `index.html` | Live interactive showcase (works out of the box on GitHub Pages and offline via `file://`) |

## Quickstart

### Regenerate & Verify Zero Drift
```bash
python3 scripts/build.py
python3 scripts/build.py --check
```

### Preview Locally or on GitHub Pages
- **Local:** Open `index.html` directly in a browser, or run `python3 -m http.server 8000` and visit `http://localhost:8000/`.
- **GitHub Pages:** Push this repo to GitHub and enable Pages from the `main` branch root (`/`). `index.html` loads `./tokens.css`, `./neumorphism.css`, and `./tokens-data.js` directly.

### For AI Coding Agents
Point your coding agent to `agent-contract.md` and `tokens.json`, and add `python3 scripts/build.py --check` to your CI workflow.
