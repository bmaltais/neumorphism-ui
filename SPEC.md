# Neumorphism UI Standard (v1.3.0)

An enterprise-grade, accessible **Hybrid Neumorphism** design standard modeled on Material Design 3 (component specs), IBM Carbon (state matrices), Apple HIG (materiality & light), Adobe Spectrum (dark-first creative tooling), Atlassian (semantic tokens), GOV.UK (strict usage guardrails), and the W3C Design Tokens Format Module.

**Single Source of Truth:** All color, shadow, elevation, spacing, radius, and motion values live in `tokens.json`. Run `python3 scripts/build.py` to regenerate `tokens.css`, `qt-quick-tokens.js`, and `tokens-data.js`, and `python3 scripts/build.py --check` in CI to guarantee zero drift and the contrast rules below. The standard changes before a product diverges from it: see [How this standard evolves](#8-how-this-standard-evolves) and [DECISIONS.md](DECISIONS.md).

---

## 1. Principles & Scope (When to Use / When NOT to Use)

Neumorphism is **garnish, not navigation**. Soft extrusion mimics sculpted physical hardware (dials, pads, recessed meters), but pure shadow-only boundaries typically measure **1.4:1–1.7:1** contrast and fail WCAG 2.1/2.2 SC 1.4.11 (3:1 non-text contrast) on low-contrast displays, in bright sunlight (Axess Lab), and for low-vision users.

### When to Use
- **Hardware-inspired creative & DSP controls:** audio mixers, rotary knobs, faders, transport buttons, parameter pads (e.g., Fugue).
- **Calm, focused panels:** smart-home switches, thermostat/media cards, compact status tiles with generous whitespace.
- **Tactile secondary controls:** secondary buttons, segmented toggles, recessed input wells. High-Contrast mode replaces the depth with 2px solid borders.

### When NOT to Use (Hard Prohibitions)
- **Primary Calls to Action (CTAs):** Primary actions MUST be flat, solid-filled accent buttons (`.neu-btn-primary`), never soft-extruded surface-colored buttons. (A renderer with real geometry may raise the solid accent body: [section 9](#9-3d-values-renderers-with-real-geometry).)
- **Primary navigation & sidebars:** Do not extrude nav links, menus, or breadcrumbs.
- **Dense text, articles, or documentation:** Keep reading surfaces flat.
- **Data tables, spreadsheets, and long repeating lists:** Avoid layered shadows on repeated rows (visual noise + GPU raster cost).
- **High-stakes forms, checkout, or medical/financial alerts:** Prioritize crisp flat boundaries and unmistakable error/status states.

---

## 2. Material Physics & Light Model

1. **Single Global Light Source:** Top-left (`145deg`). Every control on the page obeys the same light vector; never mix opposing light directions.
2. **Three surfaces:** the **canvas** (`--neu-surface`: the desktop or page), the **raised surface** (`--neu-surface-raised`: cards and floating surfaces such as menus, modals and tooltips) and the **well** (`--neu-surface-sunken`: fields, tracks, strips, the current row). Floating windows and menus stand apart from what is behind them by tone as well as shadow.
3. **Matching Surface Law:** a control has the surface of the container it sits on. `.neu-card`, `.neu-menu`, `.neu-modal`, `.neu-tooltip`, `.neu-surface-sunken` and `.neu-card-concave` set `--neu-surface` for their children. A tinted panel sets `--neu-surface` on a `[data-neu-surface]` container, so its shadows re-derive.
4. **Elevation Ladder:**
   - `sunken`: Recessed (`inset` dark top-left + light bottom-right). Fields, toggle tracks, slider grooves, pressed buttons, the current row.
   - `flat`: Flush (`box-shadow: none`). Reading areas, primary CTAs, high contrast.
   - `raised-sm`: Tight elevation (`1px` contact + `3px` pair). Compact pills, the chosen segment, knobs.
   - `raised-md`: Standard elevation (`1px` contact + `4px` + `10px/12px` wide pair). Cards, secondary buttons.
   - `raised-lg`: Hover lift or hero panel. Crossfaded via pseudo-element `opacity` on `:hover`; never animate `box-shadow` directly.
5. **Edges:** raised cards and raised buttons have **no edge line** at rest, neither a border nor an inset top rim. A soft outline (`--neu-border-control`, about 1.8:1) is drawn only on wells whose shape is their one cue: fields, sliders, switches, checkboxes, radios and meters.
6. **Faces:** cards and floating surfaces are flat. Controls have a subtle `145deg` convex face (`+/- 0.02–0.025 L`) derived from their container's surface.
7. **Dark mode:** never pure black; the canvas is `#1f2329`, so downward shadows have headroom. Depth comes from the tone step to the raised surface and a stronger dark shadow (alpha `0.85`).

---

## 3. Semantic & Perceptual Token System (OKLCH)

HSL and HSV lightness are not perceptually uniform (and Qt's `Color.lighter()` uses HSV). Colour tokens are written in **OKLCH** with an sRGB fallback that renders the same colour (`scripts/contrast.py` checks it).

### Relative OKLCH Derivation (CSS Color 5)
```css
--neu-hi:      oklch(from var(--neu-surface) clamp(0, l + var(--neu-dl-light), 1) calc(c * 0.55) h);
--neu-lo:      oklch(from var(--neu-surface) clamp(0, l - var(--neu-dl-dark), 1)  calc(c * 0.90) h);
--neu-face-hi: oklch(from var(--neu-surface) clamp(0, l + var(--neu-dl-face), 1)  calc(c * 0.80) h);
--neu-face-lo: oklch(from var(--neu-surface) clamp(0, l - var(--neu-dl-face), 1)  c h);
```
Shadows derive from the canvas (or a `[data-neu-surface]` panel); faces derive from the surface of the control's container.

| Token | Light | Dark | High-Contrast | Role |
|---|---|---|---|---|
| `--neu-surface` | `#e3e7ed` | `#1f2329` | `#ffffff` | Canvas |
| `--neu-surface-raised` | `#eceff3` | `#282c34` | `#ffffff` | Cards and floating surfaces |
| `--neu-surface-sunken` | `#e3e7ed` | `#1f2329` | `#f2f4f7` | Wells and the current row |
| `--neu-hi` | `#fcfeff` (`+0.07 L`) | `#393c3f` (`+0.10 L`) | none | Top-left outer highlight |
| `--neu-lo` | `#c9cdd2` (`-0.08 L`) | `#0d1116` (`-0.08 L`) | none | Bottom-right outer shadow |
| `--neu-border-control` | `#a9b4c4` | `#4a515e` | `#101828` (2px) | Soft outline on wells only |
| `--neu-text-primary` | `#1f242b` | `#eceff4` | `#000000` | Labels, body text |
| `--neu-text-secondary` | `#566070` | `#9aa3b2` | `#1d2939` | Metadata, helper text |
| `--neu-accent` | `#ff6a2b` | `#ff7a3d` | `#a93a0a` | Accent as a **fill** |
| `--neu-on-accent` | `#1f242b` | `#1f2329` | `#ffffff` | Ink on the fill |
| `--neu-accent-text` | `#a93a0a` | `#ff9a66` | `#a93a0a` | Accent as **text**, icon, ring, thin marker |
| `--neu-focus-ring` | accent text | accent text | `#0038ff` | `:focus-visible` outline |

### Two accents per hue
A colour bright enough to read as a fill does not read as text, so every hue has both. Use `--neu-accent` only for filled shapes (primary CTA, switch, slider and progress fill, checked boxes and radios), with `--neu-on-accent` on top. Use `--neu-accent-text` wherever accent colours text, icons, rings and thin markers (underlines, current-row bars, spinner arcs, a hovered scrollbar thumb).

| Hue (`data-accent`) | Light: text / fill / ink | Dark: text / fill / ink |
|---|---|---|
| `orange` (default) | `#a93a0a` / `#ff6a2b` / `#1f242b` | `#ff9a66` / `#ff7a3d` / `#1f2329` |
| `indigo` | `#3452d1` / `#3b5bdb` / `#ffffff` | `#7d99ff` / `#748ffc` / `#0f1420` |
| `emerald` | `#006d4b` / `#0c7c59` / `#ffffff` | `#38d9a9` / `#38d9a9` / `#0a1c16` |
| `amber` | `#954c00` / `#a35800` / `#ffffff` | `#f59f00` / `#f59f00` / `#1c1304` |

High contrast uses the light text colour as both fill and text, with white ink.

---

## 4. Accessibility & Contrast Contract

`python3 scripts/build.py --check` measures the first three for every theme and hue.

- **Text:** every text colour is >= 4.5:1 on every surface it may sit on (canvas, raised, well, control faces, the pointer tint, status tints, accent badges). Ink on an accent fill is >= 4.5:1.
- **Focus ring:** >= 3:1 against what it sits on. **3px at 3px offset** where there is room. In dense rows, lists and bars it is **2px on the control's own edge** (`outline-offset: -2px`): an offset ring is clipped by lists and overlaps neighbours a few pixels away. On an accent-filled control with no room for an offset ring, draw it in `--neu-on-accent`. **One ring at a time:** a text field focused only because its menu or dialog just opened shows its caret and no ring, and where typing stays in a field while the arrow keys move a highlight, the ring is on the highlighted row.
- **Resting boundaries are below 3:1 by choice.** Shadows and the soft outline (about 1.8:1) do not meet WCAG 2.2 SC 1.4.11 on their own. A control must therefore be identifiable by its label, icon or value text at >= 4.5:1. **High-contrast mode is what gives >= 3:1 boundaries** (the check measures those too).
- **Accent fills are also below 3:1** against light surfaces (orange: about 2.3:1 to 2.5:1). State must not rest on the fill's edge alone: a slider or progress bar shows its value as text, a switch moves its knob, a checkbox or radio draws a mark in ink.
- **Hierarchy:** never lower text opacity to make hierarchy if the result is under 4.5:1; use `--neu-text-secondary`. Disabled text is the one exception.
- **Dual state cues:** a pressed or selected state is never shadow alone: sunk (or raised, in a strip) **and** accent label, icon or marker.
- **High contrast:** `@media (prefers-contrast: more)` and `data-theme="high-contrast"` turn depth off and draw 2px borders; a pressed button gains a second ring. **Where the platform has no `prefers-contrast` signal, ship it as a separate theme** with depth off and 2px borders.
- **Escape:** any menu or popup, right-click menus included, closes on `Escape`.
- **Reduced Motion & GPU Performance:** respect `@media (prefers-reduced-motion: reduce)`. Never animate `box-shadow` directly; crossfade pre-painted pseudo-element `opacity`. Leave padding inside scroll containers so outer shadows are not clipped.

### Selection (the one rule)
| What is being shown | Treatment |
|---|---|
| **One of several choices** (segmented control) | One sunk strip with the chosen item **raised**, accent text |
| **On / off** (toggle button, icon button, chip) | The control itself **sunk**, accent text or icon |
| **Current page or row** (navigation, content tabs, menu, list, table) | **Sunk**, accent label |

- A **taskbar or workspace strip** is one of several: the active item is raised with an accent mark; items are flat at rest and rise on hover.
- Form marks show their state in the mark itself: switch, checkbox and radio use the accent fill.

### Rows
- A menu or list has **one current row, and it is sunk**. Never two sunk rows.
- Where pointer and keyboard share one highlight, that highlight **is** the current row.
- Where a list has a separate selection, pointing gives only the **6% tint** (`--neu-text-primary` at 6%); pointing at the current row leaves it sunk.

---

## 5. Component Specifications & State Matrices

| Component | Class | Rest | Hover (`@media (hover: hover)`) | Active / Pressed / Selected | Focus-Visible | Disabled |
|---|---|---|---|---|---|---|
| **Surface / Card** | `.neu-card` | Flat `--neu-surface-raised`, `raised-md`, no edge | Static (no hover lift unless interactive) | N/A (use `.neu-card-concave` for recessed wells) | N/A | N/A |
| **Primary Flat CTA** | `.neu-btn-primary` | Solid `--neu-accent`, `--neu-on-accent` text, `flat` | `brightness(1.08)` | `translateY(1px)`, `brightness(0.95)` | 3px ring, 3px offset | `opacity: 0.55`, `not-allowed` |
| **Secondary Soft Button** | `.neu-btn-soft` | `raised-md`, convex face, no edge | Crossfade `::before` (`raised-lg`) | `::after` (`sunken` + concave face), `--neu-accent-text` | 3px ring, 3px offset | `opacity: 0.55`, `box-shadow: none` |
| **Inset Text Input** | `.neu-input` | Well, `sunken`, soft outline | — | Caret + text | 3px ring, 3px offset | `opacity: 0.55`, `box-shadow: none` |
| **Toggle Switch** | `.neu-toggle` | Sunk groove with soft outline, raised knob in the surface colour at `x=0` | Cursor pointer | `--neu-accent` groove, knob at `x=26px`, still in the surface colour | 3px ring, 3px offset | `opacity: 0.55`, `not-allowed` |
| **Segmented Control** | `.neu-segmented` | Sunk strip, no edge, transparent unselected items | — | Chosen item: raised (`raised-sm`), `--neu-accent-text` | 2px on the item's edge | `opacity: 0.55` |
| **Slider** | `.neu-slider` | Sunk groove with soft outline, `--neu-accent` fill up to `--neu-value`, raised knob in the surface colour; **value shown as text** | Cursor pointer | Live value readout + knob tracking | 3px ring, 3px offset | `opacity: 0.55` |

Set `--neu-value` (`0%`–`100%`) on the slider from script; CSS cannot read a range input's value.

---

## 5b. Basic UI Kit — Every Basic Element

All kit components are scoped under `.neu-root` and consume only generated `--neu-*` variables. New token groups in `tokens.json`: `theme.*.status` (`success`, `successSoft`, `warning`, `warningSoft`, `danger`, `dangerSoft`, `info`, `infoSoft`), `theme.*.scrollbar` (`size`, `thumbSize`, `track`, `thumb`, `thumbHover`), and `component` (`divider.groove`, `overlay.backdrop`, `overlay.shadow`, `overlay.modalShadow`, `tooltip.background`, `tooltip.text`). `scripts/build.py` emits them as `--neu-success`, `--neu-success-soft`, … `--neu-scrollbar-*`, `--neu-divider-groove`, `--neu-backdrop`, `--neu-shadow-overlay`, `--neu-shadow-modal`, `--neu-tooltip-bg`, `--neu-tooltip-text`, and into `qt-quick-tokens.js` (`t.success`, `t.scrollbarThumb`, …, `NeuTokens.COMPONENTS`).

| Component | Class / Markup | Rest | Hover | Active / Selected / Checked | Focus-Visible | Disabled | High-Contrast |
|---|---|---|---|---|---|---|---|
| **Scrollbar** | `.neu-scroll` on any scroll container | Sunken track well (`--neu-scrollbar-track`), moulded pill thumb (`--neu-scrollbar-thumb`) | Thumb turns `--neu-scrollbar-thumb-hover` (orange text accent) | Thumb orange while dragging | Container ring when focusable | N/A | Solid dark thumb on flat track with 1px border |
| **Icon Button** | `.neu-btn-icon` (+ `aria-label`) | 44px raised circle, `raised-sm`, convex face, no edge | Icon turns `--neu-accent-text` | Sunken `::after`, accent-text icon (`aria-pressed="true"`) | 3px ring, 3px offset | `opacity: 0.55` | Flat, 2px border; pressed adds a second ring |
| **Textarea** | `.neu-textarea` | Sunken well, soft outline, vertical resize | — | Caret + text | 3px ring, 3px offset | `opacity: 0.55` | 2px border |
| **Select** | `.neu-select` | Sunken well + chevron SVG data URI (theme-aware stroke) | — | Native popup | `3px --neu-focus-ring` | `opacity: 0.55` | 2px border |
| **Search / Input Group** | `.neu-input-group` > `.neu-input-group-icon` + `.neu-input` | Sunken input with prefix icon inside the well | — | Caret | `3px --neu-focus-ring` | `opacity: 0.55` | 2px border |
| **Validation** | `.neu-input-error`, `.neu-input-success`, `.neu-error-text`, `.neu-success-text`, `.neu-help` | Helper text in `--neu-text-secondary` | — | Error: `--neu-danger` border + 3px inset left bar + message with glyph; Success: `--neu-success` equivalent. Pair with `aria-invalid` / `aria-describedby`. | `3px --neu-focus-ring` | — | Status colors darkened |
| **Dropdown Menu** | `.neu-dropdown` > trigger (`aria-haspopup`, `aria-expanded`) + `.neu-menu` > `.neu-menu-item` | Flat raised surface (`--neu-shadow-overlay`), no edge | Item 6% tint (not on the current row) | Current item: sunk, accent-text label + check mark | 2px on the item's edge | `aria-disabled="true"` item `opacity: 0.55` | Flat, 2px border |
| **Content Tabs** | `.neu-tabs` > `.neu-tab[role=tab]` + `.neu-tabpanel` | Etched baseline seam, secondary labels | Label darkens | Selected (current page): sunk, accent-text label + 3px marker | 2px on the tab's edge | `opacity: 0.55` | 2px baseline; selected has a 2px border |
| **Checkbox** | `input[type=checkbox].neu-checkbox` | Sunken square well (7px radius), soft outline | — | Checked: accent fill + `--neu-on-accent` check; indeterminate: fill + dash | 3px ring, 3px offset | `opacity: 0.55` | 2px border; checked keeps accent fill |
| **Radio** | `input[type=radio].neu-radio` | Sunken circular well, soft outline | — | Checked: accent fill + `--neu-on-accent` dot | 3px ring, 3px offset | `opacity: 0.55` | 2px border |
| **Progress Bar** | `.neu-progress` > `.neu-progress-fill` (or `progress.neu-progress`) | Sunken pill trough, soft outline | — | Accent fill with soft top sheen; set `role="progressbar"` + `aria-valuenow`, show the value as text | — | — | Flat trough, 2px border |
| **Spinner** | `.neu-spinner`, `.neu-spinner-sm` | Ring in `--neu-lo` with accent-text leading arcs, 0.8s rotation | — | — | — | — | Grey ring + accent arcs; `prefers-reduced-motion` stops rotation and uses a dashed ring |
| **Badge / Chip** | `.neu-badge`, `.neu-badge-accent`, `.neu-badge-success`, `.neu-badge-warning`, `.neu-badge-danger`, `.neu-badge-info`, `button.neu-chip` | Neutral: `raised-sm` pill, no edge; semantic: sunken tinted pill with status-colored label + dot; accent: accent-text on a 10% fill tint | Chip hover | Chip `aria-pressed="true"`: sunk + accent text | 3px ring, 3px offset | `opacity: 0.55` | Flat, 2px border |
| **Alert / Callout** | `.neu-alert` + `.neu-alert-info/-success/-warning/-danger` | Flat surface, 4px left accent bar in status color, soft status tint fading right, status icon + title, primary-text body | — | — | — | — | White, 2px border, accent bar kept |
| **Etched Divider** | `hr.neu-divider`, `.neu-divider-vertical` | 2px groove: 1px dark line (`--neu-lo`) + 1px light line (`--neu-hi`) | — | — | — | — | 2px solid line |
| **Data Table** | `.neu-table-wrap.neu-scroll` > `table.neu-table` | Flat reading surface, never raised per cell; sticky sunken header; etched row seams | Row 6% tint | `tr[aria-selected="true"]` (current row): sunk, accent-text first cell | Wrapper ring when focusable | — | 2px borders |
| **Navigation List** | `nav.neu-nav` > `.neu-nav-item` | Flat list, secondary labels | Item 6% tint | `[aria-current="page"]`: sunk item, accent-text label + 3px marker | 2px on the item's edge | — | 2px border on current |
| **Breadcrumb** | `nav.neu-breadcrumb` > `ol` > `li` | Secondary links, chevron separators | Link accent + underline | `[aria-current="page"]` primary text, bold | `3px --neu-focus-ring` | — | — |
| **Accordion** | `details.neu-accordion` > `summary` + `.neu-accordion-body` | Flat panel, downward chevron | — | `[open]`: accent-text summary, rotated chevron, etched seam below summary | 2px on the summary's edge | — | 2px border |
| **Tooltip** | `.neu-tooltip-wrap` > trigger + `.neu-tooltip[role=tooltip]`; `.neu-tooltip-right`; `[data-open="true"]` pins it open | Hidden | Shown on hover / `:focus-within`: a raised card in the surface colour with primary text, no edge | — | Appears on keyboard focus | — | 2px border |
| **Modal / Dialog** | `.neu-modal-backdrop` > `.neu-modal[role=dialog][aria-modal=true]` (or `dialog.neu-modal`) | Hidden (`hidden`) | — | Open: scrim `--neu-backdrop`, flat raised panel with `--neu-shadow-modal`; Esc / backdrop / buttons close; focus moves in and returns | 3px ring, 3px offset | — | Flat, 2px border |

**Scrollbar implementation note:** Chromium ignores `::-webkit-scrollbar` styling when the standard `scrollbar-width` / `scrollbar-color` properties are set, so `.neu-scroll` applies the standard properties by default and, inside `@supports selector(::-webkit-scrollbar)`, resets them to `auto` so the moulded `::-webkit-scrollbar-track` / `-thumb` rules render. Firefox uses the standard properties.

---

## 6. Web CSS & Qt Quick (QML) Implementation Guides

- **Web (`neumorphism.css` + `tokens.css`):** Scope your UI inside `<div class="neu-root" data-theme="light|dark|high-contrast" data-accent="orange|indigo|emerald|amber" (default `orange`)>`. Nothing leaks to `:root` or host app styles.
- **Qt Quick (`qt-quick-reference.qml` + `qt-quick-tokens.js`):**
  - Import generated `qt-quick-tokens.js` (`import "qt-quick-tokens.js" as NeuTokens`). `t.accent` is the fill, `t.onAccent` its ink, `t.accentText` the text accent, `t.surfaceRaised` the card surface; translucent colours are `#AARRGGBB`. The tokens carry the orange hue only.
  - Use `RectangularShadow` (`QtQuick.Effects`, Qt 6.9+) for outer dual shadows; set `cached: true` on static panels.
  - Never use `Qt.lighter()` / `Color.lighter()` (HSV distorts hue and lightness); call `NeuTokens.shiftOklab(hex, deltaL, chromaScale)` for dynamic tinted surfaces.
  - Scrollbars: attach a `ScrollBar` with a sunken track (`t.scrollbarTrack`) and pill thumb (`t.scrollbarThumb`, `t.scrollbarThumbHover` on hover/press) — see the Basic UI Kit section of `qt-quick-reference.qml`.
  - Avoid `MultiEffect` on dozens of small rectangles when `RectangularShadow` suffices; for dense DSP racks needing true directional inset shadows in one pass, compile an SDF fragment shader (`sdRoundBox`) with `qt_add_shaders`.

---

## 7. Verification & QA Checklist

1. **Token drift and contrast:** `python3 scripts/build.py --check` exits `0`.
2. **JSON Schema Validity:** `python3 -m json.tool tokens.json > /dev/null` exits `0`.
3. **Deterministic Visual State Pinning:** Toggle `data-force-hover="true"`, `data-force-focus-visible="true"`, and `data-force-active="true"` in automated screenshots to verify every state without mouse emulation.
4. **Identification audit:** in light and dark, every control can be identified by its label, icon or value text; in high contrast, every boundary is visible.
5. **Edge audit:** no raised card or button shows an edge line at rest.
6. **Keyboard & Reduced-Motion Audit:** Tab through every control, confirm a visible focus ring (not clipped in rows and lists), close every menu and popup with `Escape`, and test `prefers-contrast: more` and `prefers-reduced-motion: reduce`.

---

## 8. How this standard evolves

The standard is tested by real products and changes with what they learn.

1. **Change the standard first.** A product that needs to differ opens a pull request here before it implements the difference.
2. **Bring evidence:** a measurement, a user's observation, or a platform limit.
3. **Never leave a divergence.** Anything found diverging is settled by adopting the standard or amending it.
4. **Record it.** Every change gets a row in [DECISIONS.md](DECISIONS.md): date, decision, evidence, where it came from.

---

## 9. 3D Values (renderers with real geometry)

For a renderer that draws controls as lit solid bodies instead of painted shadows. These values stand **beside** the 2D ones; web and Qt Quick products are unaffected. All numbers are in `tokens.json` under `depth`, in px at 100 % scale.

![The two looks: every state by day and at night](./assets/depth-looks.png)

### Two looks
A look is a complete set of numbers. The user picks one, may change any number, and may save the result as their own; the built-in looks never change.

- **`moulded`** (default): one skin that bulges and dents, round edges, slightly domed controls.
- **`low`**: thin and crisp, separate parts in narrow slots, short shadows.

| Height above the surface | moulded | low |
|---|---|---|
| Soft button: rest / pointed / pressed / on | 6 / 8 / -3 / -2 | 3 / 4 / -1.5 / -1 |
| Primary: rest / pointed / pressed | 6 / 8 / 1 | 3 / 4 / 0.5 |
| Slider knob, dial | 9, 14 | 5, 8 |
| Well floor | -3 | -2 |
| Card on the canvas | 10 | 4 |
| Tooltip, menu, dialog (underside) | 8, 16, 32 | 8, 16, 32 |

### What the numbers mean
- **Height** is the rim of the top face above the surface the part sits on; negative is below it. **Dome** moves the middle of the face, + up, - down. **Edge** rounds the top edge, **fillet** the foot. A part with a **gap** sits in a recess `slot` deep with a rounded `lip`.
- **Material:** roughness and gloss strength belong to the look, not to a control.
- **States** combine height with a second cue, as in section 4: pressed and on are below the surface with accent lettering, on is less deep than pressed. A press goes down in 60 ms; every other change takes 120 to 160 ms with the standard easing. With reduced motion, states change at once.
- Lettering is printed on the face, and moves with it.

### Light
- One light for the whole scene, from the top left. At the default height a shadow is 1.64 times as long as the part is high.
- A flat, unshadowed, level face shows exactly its colour token, whatever the light.

### Two rules that differ in 3D
1. **The primary button may be a raised body with a solid accent fill.** It stays the only button with one, and stays above the surface when pressed. In 2D it remains flat.
2. **The accent is any colour the user chooses.** The four hues of section 3 keep their values. For any other colour, in OKLCH and keeping the hue:
   - *text*: shift lightness (darker in light, lighter in dark) until it has 5.0:1 on canvas, raised, well, both control faces and the pointer tint. That leaves 4.5:1 on a face the light has shaded.
   - *fill*: the colour itself, shifted the same way only if it is under 1.3:1 against canvas, raised or well.
   - *ink on the fill*: the better of the theme's dark and light ink; if neither has 4.5:1, black or white.

### Text in real shadow
A calculated shadow is darker than a painted one. In light, secondary text on a sunk floor or under a floating panel uses `depth.textInWell`. Accent lettering sunk more than 8 px needs the same care; neither look goes that deep.

### What any setting must keep
A renderer that lets the user change these numbers keeps text at 4.5:1 or better, one visible focus ring, and state readable without depth, also at depth 0.
