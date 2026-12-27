# Neumorphism UI Standard (v1.1.0)

An enterprise-grade, accessible **Hybrid Neumorphism** design standard modeled on Material Design 3 (component specs), IBM Carbon (state matrices), Apple HIG (materiality & light), Adobe Spectrum (dark-first creative tooling), Atlassian (semantic tokens), GOV.UK (strict usage guardrails), and the W3C Design Tokens Format Module.

**Single Source of Truth:** All color, shadow, elevation, spacing, radius, and motion values live in `tokens.json`. Run `python3 scripts/build.py` to regenerate `tokens.css`, `qt-quick-tokens.js`, and `tokens-data.js`, and `python3 scripts/build.py --check` in CI to guarantee zero drift.

---

## 1. Principles & Scope (When to Use / When NOT to Use)

Neumorphism is **garnish, not navigation**. Soft extrusion mimics sculpted physical hardware (dials, pads, recessed meters), but pure shadow-only boundaries typically measure **1.4:1–1.7:1** contrast and fail WCAG 2.1/2.2 SC 1.4.11 (3:1 non-text contrast) on low-contrast displays, in bright sunlight (Axess Lab), and for low-vision users.

### When to Use
- **Hardware-inspired creative & DSP controls:** audio mixers, rotary knobs, faders, transport buttons, parameter pads (e.g., Fugue).
- **Calm, focused panels:** smart-home switches, thermostat/media cards, compact status tiles with generous whitespace.
- **Tactile secondary controls:** secondary buttons, segmented toggles, recessed input wells — paired with a whisper-soft translucent edge at rest; High-Contrast mode upgrades them to crisp 2px solid borders.

### When NOT to Use (Hard Prohibitions)
- **Primary Calls to Action (CTAs):** Primary actions MUST be flat, solid-filled accent buttons (`.neu-btn-primary`), never soft-extruded surface-colored buttons.
- **Primary navigation & sidebars:** Do not extrude nav links, menus, or breadcrumbs.
- **Dense text, articles, or documentation:** Keep reading surfaces flat.
- **Data tables, spreadsheets, and long repeating lists:** Avoid layered shadows on repeated rows (visual noise + GPU raster cost).
- **High-stakes forms, checkout, or medical/financial alerts:** Prioritize crisp flat boundaries and unmistakable error/status states.

---

## 2. Material Physics & Light Model

1. **Single Global Light Source:** Top-left (`145deg`). Every control on the page obeys the same light vector; never mix opposing light directions.
2. **Matching Surface Law:** An extruded control shares the exact base surface (`--neu-surface`) of its parent container. Tinted panels override `--neu-surface` on the container (`[data-neu-surface]`) so children re-derive shadows automatically via relative OKLCH.
3. **Elevation Ladder:**
   - `sunken`: Recessed into the canvas (`inset` dark top-left + light bottom-right). Used for text inputs, toggle tracks, slider tracks, and active/pressed buttons.
   - `flat`: Flush with the canvas (`box-shadow: none`). Used for reading areas, primary flat CTAs, and `prefers-contrast: more`.
   - `raised-sm`: Tight elevation (`1px` contact + `3px` medium pair + `1px` top rim). Used for compact pills, active segmented tabs, and list controls.
   - `raised-md`: Standard elevation (`1px` contact + `4px` medium + `10px/12px` wide pair + `1px` top rim). Used for cards, secondary buttons, and hardware knobs.
   - `raised-lg`: Hover lift or hero panel (`2px` contact + `6px` medium + `14px/16px` wide pair). Crossfaded via pseudo-element `opacity` on `:hover` — never animate `box-shadow` directly.
4. **Convex & Concave Faces:** Subtle `145deg in oklab` face gradients (`+/- 0.02–0.025 L`) model gentle curvature without degrading text contrast.
5. **Dark-Mode Asymmetry & Top Specular Rim:**
   - Never use pure black (`#000000`) as a dark canvas; use mid-dark `oklch(0.28 0.015 260)` (`#242930`) so downward shadows have headroom.
   - In dark mode, low absolute luminance (`Y ~ L^3`) reduces outer shadow visibility. The **1px top inner specular rim** (`--neu-rim` at `+0.22 L`, 40% chroma) becomes the primary top-edge cue, paired with higher dark-shadow alpha (`0.85`).

---

## 3. Semantic & Perceptual Token System (OKLCH)

HSL and HSV lightness are not perceptually uniform (and Qt's `Color.lighter()` uses HSV). All tokens are defined in **OKLCH** with explicit highlight chroma tapering (`55%` for highlights, `40%` for rims, `80%` for convex faces) to prevent gamut clipping, plus precomputed sRGB fallbacks in `tokens.json`.

### Relative OKLCH Derivation (CSS Color 5)
```css
--neu-hi:      oklch(from var(--neu-surface) clamp(0, l + var(--neu-dl-light), 1) calc(c * 0.55) h);
--neu-lo:      oklch(from var(--neu-surface) clamp(0, l - var(--neu-dl-dark), 1)  calc(c * 0.90) h);
--neu-face-hi: oklch(from var(--neu-surface) clamp(0, l + var(--neu-dl-face), 1)  calc(c * 0.80) h);
--neu-face-lo: oklch(from var(--neu-surface) clamp(0, l - var(--neu-dl-face), 1)  c h);
--neu-rim:     oklch(from var(--neu-surface) clamp(0, l + var(--neu-dl-rim), 1)   calc(c * 0.40) h);
```

| Token | Light Mode (OKLCH / sRGB) | Dark Mode (OKLCH / sRGB) | High-Contrast | Role |
|---|---|---|---|---|
| `--neu-surface` | `oklch(0.92 0.015 260)` / `#e0e5ec` | `oklch(0.28 0.015 260)` / `#242930` | `#ffffff` | Primary canvas & raised base |
| `--neu-surface-sunken` | `oklch(0.895 0.015 260)` / `#d6dce5` | `oklch(0.23 0.015 260)` / `#1b1f25` | `#f2f4f7` | Recessed well / input fill |
| `--neu-hi` | `+0.05 L, 0.55 C` / `#f5f8fc` | `+0.10 L, 0.55 C` / `#3d444f` | `none` | Top-left outer highlight |
| `--neu-lo` | `-0.08 L, 0.90 C` / `#c2cad6` | `-0.08 L, 0.90 C` / `#13161b` | `none` | Bottom-right outer shadow |
| `--neu-rim` | `+0.07 L, 0.40 C` / `#fcfdff` | `+0.22 L, 0.40 C` / `#616873` | `none` | 1px top inner specular bevel |
| `--neu-border-control` | `oklch(0.76 0.015 260 / 0.45)` / `rgba(164, 175, 192, 0.45)` | `oklch(0.46 0.015 260 / 0.45)` / `rgba(96, 106, 120, 0.45)` | `#101828` (2px) | Whisper-soft translucent edge on interactive controls at rest (never a hard dark outline) |
| `--neu-text-primary` | `oklch(0.25 0.015 260)` / `#1f242b` | `oklch(0.95 0.01 260)` / `#edf0f5` | `#000000` | Primary labels (>= 10:1) |
| `--neu-focus-ring` | `oklch(0.55 0.19 42)` / `#d9480f` | `oklch(0.76 0.16 50)` / `#ff944d` | `#0038ff` | 3px `:focus-visible` outline |

---

## 4. Accessibility & Contrast Contract

- **Moulded surfaces first:** Raised cards, sunken wells, and moulded controls MUST NOT carry hard dark outlines. Depth comes from multi-layered shadows, the subtle convex face gradient, and the 1px inner top specular rim.
- **Interactive edges:** Interactive controls keep a whisper-soft translucent `1px solid var(--neu-border-control)` edge at rest, a crisp `3px` `:focus-visible` ring, and dual-cue active/pressed states (sunken shadow + `--neu-border-strong` + accent change). High-Contrast mode (`data-theme="high-contrast"` and `@media (prefers-contrast: more)`) automatically draws `2px solid` borders so every boundary is unmistakable.
- **WCAG AA Text Contrast:** Primary text >= 4.5:1 (our tokens achieve >= 10:1); secondary text >= 4.5:1 (tokens achieve >= 5.2:1).
- **Dual State Cues:** Pressed/selected states MUST NOT rely on shadow inversion alone; combine inset shadow + border darkening (`--neu-border-strong`) + accent color/icon or label change.
- **Focus Visibility:** Universal `outline: 3px solid var(--neu-focus-ring); outline-offset: 3px` on `:focus-visible` (and `[data-force-focus-visible="true"]` for visual QA).
- **High-Contrast Fallback (`@media (prefers-contrast: more)`):** Automatically strips all soft shadows (`none`), flattens face gradients, and upgrades borders to `2px solid #101828` on `#ffffff`.
- **Reduced Motion & GPU Performance:** Respect `@media (prefers-reduced-motion: reduce)`. Never animate `box-shadow` directly; crossfade pre-painted pseudo-element `opacity` (`::before` for hover, `::after` for pressed). Leave padding inside scroll containers so outer shadows are not clipped.

---

## 5. Component Specifications & State Matrices

| Component | Class | Rest | Hover (`@media (hover: hover)`) | Active / Pressed / Selected | Focus-Visible | Disabled |
|---|---|---|---|---|---|---|
| **Surface / Card** | `.neu-card` | `raised-md`, `1px --neu-border-control`, convex gradient | Static (no hover lift unless interactive) | N/A (use `.neu-card-concave` for recessed wells) | N/A | N/A |
| **Primary Flat CTA** | `.neu-btn-primary` | Solid `--neu-accent`, `--neu-on-accent` text, `flat` | `brightness(1.08)` | `translateY(1px)`, `brightness(0.95)` | `3px --neu-focus-ring` (`offset: 3px`) | `opacity: 0.55`, `not-allowed` |
| **Secondary Soft Button** | `.neu-btn-soft` | `raised-md`, `1px --neu-border-control`, convex face | Crossfade `::before` (`raised-lg`) | `::after` (`sunken` + concave face), `--neu-border-strong`, `--neu-accent` text | `3px --neu-focus-ring` | `opacity: 0.55`, `box-shadow: none` |
| **Inset Text Input** | `.neu-input` | `--neu-surface-sunken`, `sunken`, `1px --neu-border-control` | Border remains >= 3:1 | Typing cursor + high-contrast text | `3px --neu-focus-ring` | `opacity: 0.55`, `box-shadow: none` |
| **Toggle Switch** | `.neu-toggle` | Sunken pill track, raised thumb at `x=0` | Cursor pointer | Solid `--neu-accent` track, thumb at `x=26px`, white thumb | `3px --neu-focus-ring` | `opacity: 0.55`, `not-allowed` |
| **Segmented Tabs** | `.neu-segmented` | Sunken container, transparent unselected items | Text darkens | Active item: `--neu-surface`, `raised-sm`, `--neu-border-control`, `--neu-accent` label | `3px --neu-focus-ring` | `opacity: 0.55` |
| **Slider / Rotary Knob** | `.neu-slider` | Sunken pill track, `--neu-accent` thumb with `2px --neu-surface` ring | Cursor pointer | Live numeric value readout + thumb tracking | `3px --neu-focus-ring` | `opacity: 0.55` |

---

## 5b. Basic UI Kit (v1.1.0) — Every Basic Element

All kit components are scoped under `.neu-root` and consume only generated `--neu-*` variables. New token groups in `tokens.json`: `theme.*.status` (`success`, `successSoft`, `warning`, `warningSoft`, `danger`, `dangerSoft`, `info`, `infoSoft`), `theme.*.scrollbar` (`size`, `thumbSize`, `track`, `thumb`, `thumbHover`), and `component` (`divider.groove`, `overlay.backdrop`, `overlay.shadow`, `tooltip.background`, `tooltip.text`). `scripts/build.py` emits them as `--neu-success`, `--neu-success-soft`, … `--neu-scrollbar-*`, `--neu-divider-groove`, `--neu-backdrop`, `--neu-shadow-overlay`, `--neu-tooltip-bg`, `--neu-tooltip-text`, and into `qt-quick-tokens.js` (`t.success`, `t.scrollbarThumb`, …, `NeuTokens.COMPONENTS`).

| Component | Class / Markup | Rest | Hover | Active / Selected / Checked | Focus-Visible | Disabled | High-Contrast |
|---|---|---|---|---|---|---|---|
| **Scrollbar** | `.neu-scroll` on any scroll container | Sunken track well (`--neu-scrollbar-track`), moulded pill thumb (`--neu-scrollbar-thumb`) | Thumb turns `--neu-scrollbar-thumb-hover` (orange) | Thumb orange while dragging | Container ring when focusable | N/A | Solid dark thumb on flat track with 1px border |
| **Icon Button** | `.neu-btn-icon` (+ `aria-label`) | 44px raised circle, `raised-sm`, convex face, soft edge | Icon turns `--neu-accent` | Sunken `::after`, `--neu-border-strong`, accent icon (`aria-pressed="true"`) | `3px --neu-focus-ring` | `opacity: 0.55` | Flat, 2px border |
| **Textarea** | `.neu-textarea` | Sunken well, soft edge, vertical resize | — | Caret + text | `3px --neu-focus-ring` | `opacity: 0.55` | 2px border |
| **Select** | `.neu-select` | Sunken well + chevron SVG data URI (theme-aware stroke) | — | Native popup | `3px --neu-focus-ring` | `opacity: 0.55` | 2px border |
| **Search / Input Group** | `.neu-input-group` > `.neu-input-group-icon` + `.neu-input` | Sunken input with prefix icon inside the well | — | Caret | `3px --neu-focus-ring` | `opacity: 0.55` | 2px border |
| **Validation** | `.neu-input-error`, `.neu-input-success`, `.neu-error-text`, `.neu-success-text`, `.neu-help` | Helper text in `--neu-text-secondary` | — | Error: `--neu-danger` border + 3px inset left bar + message with glyph; Success: `--neu-success` equivalent. Pair with `aria-invalid` / `aria-describedby`. | `3px --neu-focus-ring` | — | Status colors darkened |
| **Dropdown Menu** | `.neu-dropdown` > trigger (`aria-haspopup`, `aria-expanded`) + `.neu-menu` > `.neu-menu-item` | Raised floating menu (`--neu-shadow-overlay`), no hard outline | Item tint 6% text color | Selected item: sunken, accent label + check mark | `3px --neu-focus-ring` | `aria-disabled="true"` item `opacity: 0.55` | Flat, 2px border |
| **Content Tabs** | `.neu-tabs` > `.neu-tab[role=tab]` + `.neu-tabpanel` | Etched baseline seam, secondary labels | Label darkens | Selected: accent label + 3px accent underline | `3px --neu-focus-ring` | `opacity: 0.55` | 2px baseline |
| **Checkbox** | `input[type=checkbox].neu-checkbox` | Sunken square well (7px radius) | — | Checked: orange fill + `--neu-on-accent` check; indeterminate: orange fill + dash | `3px --neu-focus-ring` | `opacity: 0.55` | 2px border; checked keeps accent fill |
| **Radio** | `input[type=radio].neu-radio` | Sunken circular well | — | Checked: orange fill + `--neu-on-accent` dot | `3px --neu-focus-ring` | `opacity: 0.55` | 2px border |
| **Progress Bar** | `.neu-progress` > `.neu-progress-fill` (or `progress.neu-progress`) | Sunken pill trough | — | Orange fill with soft top sheen; set `role="progressbar"` + `aria-valuenow` | — | — | Flat trough, 2px border |
| **Spinner** | `.neu-spinner`, `.neu-spinner-sm` | Ring in `--neu-lo` with orange leading arcs, 0.8s rotation | — | — | — | — | Grey ring + orange arcs; `prefers-reduced-motion` stops rotation and uses a dashed ring |
| **Badge / Chip** | `.neu-badge`, `.neu-badge-accent`, `.neu-badge-success`, `.neu-badge-warning`, `.neu-badge-danger`, `.neu-badge-info`, `button.neu-chip` | Neutral: `raised-sm` pill; semantic: sunken tinted pill with status-colored label + dot | Chip hover | Chip `aria-pressed="true"`: sunken + accent | `3px --neu-focus-ring` | `opacity: 0.55` | Flat, 2px border |
| **Alert / Callout** | `.neu-alert` + `.neu-alert-info/-success/-warning/-danger` | Flat surface, 4px left accent bar in status color, soft status tint fading right, status icon + title | — | — | — | — | White, 2px border, accent bar kept |
| **Etched Divider** | `hr.neu-divider`, `.neu-divider-vertical` | 2px groove: 1px dark line (`--neu-lo`) + 1px light line (`--neu-hi`) | — | — | — | — | 2px solid line |
| **Data Table** | `.neu-table-wrap.neu-scroll` > `table.neu-table` | Flat reading surface, never raised per cell; sticky sunken header; etched row seams | Row tint 4% | `tr[aria-selected="true"]` accent tint | Wrapper ring when focusable | — | 2px borders |
| **Navigation List** | `nav.neu-nav` > `.neu-nav-item` | Flat list, secondary labels | Item tint 5% | `[aria-current="page"]`: sunken item, accent label + 3px accent marker | `3px --neu-focus-ring` | — | 2px border on current |
| **Breadcrumb** | `nav.neu-breadcrumb` > `ol` > `li` | Secondary links, chevron separators | Link accent + underline | `[aria-current="page"]` primary text, bold | `3px --neu-focus-ring` | — | — |
| **Accordion** | `details.neu-accordion` > `summary` + `.neu-accordion-body` | Flat panel, downward chevron | — | `[open]`: accent summary, rotated chevron, etched seam below summary | `3px --neu-focus-ring` on summary | — | 2px border |
| **Tooltip** | `.neu-tooltip-wrap` > trigger + `.neu-tooltip[role=tooltip]`; `.neu-tooltip-right`; `[data-open="true"]` pins it open | Hidden | Shown on hover / `:focus-within` | — | Appears on keyboard focus | — | 2px white outline |
| **Modal / Dialog** | `.neu-modal-backdrop` > `.neu-modal[role=dialog][aria-modal=true]` (or `dialog.neu-modal`) | Hidden (`hidden`) | — | Open: scrim `--neu-backdrop`, moulded panel with `--neu-shadow-overlay`; Esc / backdrop / buttons close; focus moves in and returns | `3px --neu-focus-ring` | — | Flat, 2px border |

**Scrollbar implementation note:** Chromium ignores `::-webkit-scrollbar` styling when the standard `scrollbar-width` / `scrollbar-color` properties are set, so `.neu-scroll` applies the standard properties by default and, inside `@supports selector(::-webkit-scrollbar)`, resets them to `auto` so the moulded `::-webkit-scrollbar-track` / `-thumb` rules render. Firefox uses the standard properties.

---

## 6. Web CSS & Qt Quick (QML) Implementation Guides

- **Web (`neumorphism.css` + `tokens.css`):** Scope your UI inside `<div class="neu-root" data-theme="light|dark|high-contrast" data-accent="orange|indigo|emerald|amber" (default `orange`)>`. Nothing leaks to `:root` or host app styles.
- **Qt Quick (`qt-quick-reference.qml` + `qt-quick-tokens.js`):**
  - Import generated `qt-quick-tokens.js` (`import "qt-quick-tokens.js" as NeuTokens`).
  - Use `RectangularShadow` (`QtQuick.Effects`, Qt 6.9+) for outer dual shadows; set `cached: true` on static panels.
  - Never use `Qt.lighter()` / `Color.lighter()` (HSV distorts hue and lightness); call `NeuTokens.shiftOklab(hex, deltaL, chromaScale)` for dynamic tinted surfaces.
  - Scrollbars: attach a `ScrollBar` with a sunken track (`t.scrollbarTrack`) and pill thumb (`t.scrollbarThumb`, `t.scrollbarThumbHover` on hover/press) — see the Basic UI Kit section of `qt-quick-reference.qml`.
  - Avoid `MultiEffect` on dozens of small rectangles when `RectangularShadow` suffices; for dense DSP racks needing true directional inset shadows in one pass, compile an SDF fragment shader (`sdRoundBox`) with `qt_add_shaders`.

---

## 7. Verification & QA Checklist

1. **Token Drift Check:** `python3 scripts/build.py --check` exits `0`.
2. **JSON Schema Validity:** `python3 -m json.tool tokens.json > /dev/null` exits `0`.
3. **Deterministic Visual State Pinning:** Toggle `data-force-hover="true"`, `data-force-focus-visible="true"`, and `data-force-active="true"` in automated screenshots to verify every state without mouse emulation.
4. **Contrast Audit:** Verify control borders >= 3:1 and text >= 4.5:1 across Light, Dark, and High-Contrast modes.
5. **Keyboard & Reduced-Motion Audit:** Tab through every control, confirm visible `3px` focus ring, and test `prefers-contrast: more` and `prefers-reduced-motion: reduce`.
