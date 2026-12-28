#!/usr/bin/env python3
"""
Zero-dependency build script for the Neumorphism UI Standard.
Reads tokens.json (W3C Design Tokens Format) as the single source of truth and generates:
  1. tokens.css         -- Scoped CSS custom properties (.neu-root, light/dark/high-contrast, accents)
  2. qt-quick-tokens.js -- Qt Quick (.pragma library) token & Oklab helper module
  3. tokens-data.js     -- Browser JS data module for index.html (works on GitHub Pages and file://)

Usage:
  python3 scripts/build.py          # Generate all artifacts
  python3 scripts/build.py --check  # Verify zero drift and contrast (exit 1 on either failure)
"""

import json
import sys
from pathlib import Path

import contrast

ROOT = Path(__file__).resolve().parent.parent
TOKENS_PATH = ROOT / "tokens.json"


def val(node):
    return node["$value"]


def srgb(node):
    return node.get("$extensions", {}).get("com.neumorphism.srgb", node["$value"])


STATUS_KEYS = ["success", "successSoft", "warning", "warningSoft", "danger", "dangerSoft", "info", "infoSoft"]


def kebab(name):
    out = ""
    for ch in name:
        out += ("-" + ch.lower()) if ch.isupper() else ch
    return out


def resolve_color(node, data):
    """Resolve a simple {group.key} alias to its sRGB value; otherwise return the sRGB fallback."""
    v = node["$value"]
    if isinstance(v, str) and v.startswith("{") and v.endswith("}"):
        cur = data
        for part in v[1:-1].split("."):
            cur = cur[part]
        return srgb(cur)
    return srgb(node)


# Containers whose controls take the container's surface (the matching-surface law).
RAISED_CONTAINERS = ".neu-card, .neu-menu, .neu-modal, .neu-tooltip"
SUNKEN_CONTAINERS = ".neu-card-concave, .neu-surface-sunken"


def rgba(colour: str, alpha) -> str:
    r, g, b, _ = contrast.parse(colour)
    return f"rgba({round(r)}, {round(g)}, {round(b)}, {alpha})"


def qml_color(colour: str) -> str:
    """QML has no rgba() colour strings; it reads translucent colours as #AARRGGBB."""
    if not colour.startswith("rgba("):
        return colour
    alpha = contrast.parse(colour)[3]
    return f"#{round(alpha * 255):02x}{contrast.hex_of(contrast.parse(colour))[1:]}"


def soft_shadow_css(theme: dict, indent: str = "  ") -> list:
    """sRGB fallbacks of the alpha-mixed shadow stops (the oklch block below derives them live)."""
    sh = theme["shadow"]
    hi, lo = srgb(sh["hi"]), srgb(sh["lo"])
    return [
        f"{indent}--neu-hi-soft: {rgba(hi, val(sh['alphaLight']))};",
        f"{indent}--neu-lo-soft: {rgba(lo, val(sh['alphaDark']))};",
        f"{indent}--neu-hi-wide: {rgba(hi, 0.55)};",
        f"{indent}--neu-lo-wide: {rgba(lo, 0.55)};",
    ]


def accent_css(pair: dict, value=srgb) -> str:
    return (
        f"--neu-accent: {value(pair['fill'])}; --neu-on-accent: {val(pair['onFill'])}; "
        f"--neu-accent-text: {value(pair['text'])};"
    )


def high_contrast_accent_css(accent: dict, theme: dict) -> str:
    """High contrast uses the light text colour as both text and fill, with the canvas as ink."""
    colour = srgb(accent["light"]["text"])
    return f"--neu-accent: {colour}; --neu-on-accent: {val(theme['surface']['base'])}; --neu-accent-text: {colour};"


def selectors(prefix: str, extra: str) -> str:
    return f"{prefix}, {prefix} :is({extra})"


def theme_extra_css(theme: dict, data: dict, indent: str = "  ") -> list:
    lines = ["", f"{indent}/* Semantic status colors */"]
    for k in STATUS_KEYS:
        lines.append(f"{indent}--neu-{kebab(k)}: {srgb(theme['status'][k])};")
    sb = theme["scrollbar"]
    lines.append(f"{indent}/* Scrollbar */")
    lines.append(f"{indent}--neu-scrollbar-size: {val(sb['size'])};")
    lines.append(f"{indent}--neu-scrollbar-thumb-size: {val(sb['thumbSize'])};")
    lines.append(f"{indent}--neu-scrollbar-track: {srgb(sb['track'])};")
    lines.append(f"{indent}--neu-scrollbar-thumb: {srgb(sb['thumb'])};")
    lines.append(f"{indent}--neu-scrollbar-thumb-hover: {resolve_color(sb['thumbHover'], data)};")
    return lines


def theme_extra_qt(theme: dict, data: dict) -> dict:
    out = {k: srgb(theme["status"][k]) for k in STATUS_KEYS}
    sb = theme["scrollbar"]
    out.update({
        "scrollbarSize": int(str(val(sb["size"])).replace("px", "")),
        "scrollbarTrack": srgb(sb["track"]),
        "scrollbarThumb": srgb(sb["thumb"]),
        "scrollbarThumbHover": resolve_color(sb["thumbHover"], data),
    })
    return out


def generate_tokens_css(data: dict) -> str:
    L = data["theme"]["light"]
    D = data["theme"]["dark"]
    H = data["theme"]["highContrast"]
    E = data["elevation"]
    R = data["radius"]
    S = data["spacing"]
    M = data["motion"]
    A = data["accent"]
    C = data["component"]

    lines = [
        "/* AUTO-GENERATED FROM tokens.json BY scripts/build.py -- DO NOT EDIT DIRECTLY */",
        f"/* Neumorphism UI Standard v{val(data['meta']['version'])} | Light source: {val(data['meta']['lightSource'])} */",
        "",
        ".neu-root {",
        "  color-scheme: light;",
        f"  --neu-surface: {srgb(L['surface']['base'])};",
        f"  --neu-surface-raised: {srgb(L['surface']['raised'])};",
        f"  --neu-surface-sunken: {srgb(L['surface']['sunken'])};",
        f"  --neu-face-hi: {srgb(L['surface']['faceHi'])};",
        f"  --neu-face-lo: {srgb(L['surface']['faceLo'])};",
        f"  --neu-hi: {srgb(L['shadow']['hi'])};",
        f"  --neu-lo: {srgb(L['shadow']['lo'])};",
        f"  --neu-dl-light: {val(L['shadow']['dlLight'])};",
        f"  --neu-dl-dark: {val(L['shadow']['dlDark'])};",
        f"  --neu-dl-face: {val(L['shadow']['dlFace'])};",
        f"  --neu-a-light: {val(L['shadow']['alphaLight'])};",
        f"  --neu-a-dark: {val(L['shadow']['alphaDark'])};",
        f"  --neu-border-subtle: {srgb(L['border']['subtle'])};",
        f"  --neu-border-control: {srgb(L['border']['control'])};",
        f"  --neu-border-strong: {srgb(L['border']['strong'])};",
        f"  --neu-text-primary: {srgb(L['text']['primary'])};",
        f"  --neu-text-secondary: {srgb(L['text']['secondary'])};",
        f"  --neu-text-disabled: {srgb(L['text']['disabled'])};",
        f"  {accent_css(A['orange']['light'])}",
        "  --neu-focus-ring: var(--neu-accent-text);",
        "  --neu-border-width: 1px;",
        *theme_extra_css(L, data),
        "",
        "  /* Radii, spacing, motion */",
        f"  --neu-radius-sm: {val(R['sm'])};",
        f"  --neu-radius-md: {val(R['md'])};",
        f"  --neu-radius-lg: {val(R['lg'])};",
        f"  --neu-radius-pill: {val(R['pill'])};",
        f"  --neu-space-1: {val(S['1'])};",
        f"  --neu-space-2: {val(S['2'])};",
        f"  --neu-space-3: {val(S['3'])};",
        f"  --neu-space-4: {val(S['4'])};",
        f"  --neu-space-5: {val(S['5'])};",
        f"  --neu-space-6: {val(S['6'])};",
        f"  --neu-space-8: {val(S['8'])};",
        f"  --neu-motion-fast: {val(M['fast'])};",
        f"  --neu-motion-normal: {val(M['normal'])};",
        f"  --neu-motion-ease: {val(M['easing'])};",
        "",
        "  /* Soft alpha-mixed shadow stops (sRGB fallback) */",
        *soft_shadow_css(L),
        "",
        "  /* Component tokens (divider, overlay, tooltip) */",
        f"  --neu-divider-groove: {val(C['divider']['groove'])};",
        f"  --neu-backdrop: {val(C['overlay']['backdrop'])};",
        f"  --neu-shadow-overlay: {val(C['overlay']['shadow'])};",
        f"  --neu-shadow-modal: {val(C['overlay']['modalShadow'])};",
        f"  --neu-tooltip-bg: {val(C['tooltip']['background'])};",
        f"  --neu-tooltip-text: {val(C['tooltip']['text'])};",
        "}",
        "",
        "/* Elevation ladder (re-resolved on tinted panels so their shadows follow their surface) */",
        ".neu-root, .neu-root [data-neu-surface] {",
        f"  --neu-shadow-sunken: {val(E['sunken'])};",
        f"  --neu-shadow-flat: {val(E['flat'])};",
        f"  --neu-shadow-raised-sm: {val(E['raisedSm'])};",
        f"  --neu-shadow-raised-md: {val(E['raisedMd'])};",
        f"  --neu-shadow-raised-lg: {val(E['raisedLg'])};",
        "}",
        "",
        "/* Dark Theme (never pure black -- preserves downward shadow headroom) */",
        '.neu-root[data-theme="dark"] {',
        "  color-scheme: dark;",
        f"  --neu-surface: {srgb(D['surface']['base'])};",
        f"  --neu-surface-raised: {srgb(D['surface']['raised'])};",
        f"  --neu-surface-sunken: {srgb(D['surface']['sunken'])};",
        f"  --neu-face-hi: {srgb(D['surface']['faceHi'])};",
        f"  --neu-face-lo: {srgb(D['surface']['faceLo'])};",
        f"  --neu-hi: {srgb(D['shadow']['hi'])};",
        f"  --neu-lo: {srgb(D['shadow']['lo'])};",
        f"  --neu-dl-light: {val(D['shadow']['dlLight'])};",
        f"  --neu-dl-dark: {val(D['shadow']['dlDark'])};",
        f"  --neu-dl-face: {val(D['shadow']['dlFace'])};",
        f"  --neu-a-light: {val(D['shadow']['alphaLight'])};",
        f"  --neu-a-dark: {val(D['shadow']['alphaDark'])};",
        f"  --neu-border-subtle: {srgb(D['border']['subtle'])};",
        f"  --neu-border-control: {srgb(D['border']['control'])};",
        f"  --neu-border-strong: {srgb(D['border']['strong'])};",
        f"  --neu-text-primary: {srgb(D['text']['primary'])};",
        f"  --neu-text-secondary: {srgb(D['text']['secondary'])};",
        f"  --neu-text-disabled: {srgb(D['text']['disabled'])};",
        f"  {accent_css(A['orange']['dark'])}",
        *theme_extra_css(D, data),
        *soft_shadow_css(D),
        "}",
        "",
        "/* Matching-surface law: a control has the surface of the container it sits on */",
        f".neu-root :is({RAISED_CONTAINERS}) {{",
        "  --neu-surface: var(--neu-surface-raised);",
        "  --neu-face-hi: var(--neu-surface-raised);",
        "  --neu-face-lo: var(--neu-surface-raised);",
        "}",
        f".neu-root :is({SUNKEN_CONTAINERS}) {{",
        "  --neu-surface: var(--neu-surface-sunken);",
        "  --neu-face-hi: var(--neu-surface-sunken);",
        "  --neu-face-lo: var(--neu-surface-sunken);",
        "}",
        "",
        "/* OKLCH Relative Color Upgrade (CSS Color 4/5) */",
        "@supports (color: oklch(from white l c h)) {",
        "  .neu-root {",
        f"    --neu-surface: {val(L['surface']['base'])};",
        f"    --neu-surface-raised: {val(L['surface']['raised'])};",
        f"    --neu-surface-sunken: {val(L['surface']['sunken'])};",
        f"    --neu-border-subtle: {val(L['border']['subtle'])};",
        f"    --neu-border-control: {val(L['border']['control'])};",
        f"    --neu-border-strong: {val(L['border']['strong'])};",
        f"    --neu-text-primary: {val(L['text']['primary'])};",
        f"    --neu-text-secondary: {val(L['text']['secondary'])};",
        f"    --neu-text-disabled: {val(L['text']['disabled'])};",
        "  }",
        '  .neu-root[data-theme="dark"] {',
        f"    --neu-surface: {val(D['surface']['base'])};",
        f"    --neu-surface-raised: {val(D['surface']['raised'])};",
        f"    --neu-surface-sunken: {val(D['surface']['sunken'])};",
        f"    --neu-border-subtle: {val(D['border']['subtle'])};",
        f"    --neu-border-control: {val(D['border']['control'])};",
        f"    --neu-border-strong: {val(D['border']['strong'])};",
        f"    --neu-text-primary: {val(D['text']['primary'])};",
        f"    --neu-text-secondary: {val(D['text']['secondary'])};",
        f"    --neu-text-disabled: {val(D['text']['disabled'])};",
        "  }",
        "  .neu-root, .neu-root [data-neu-surface] {",
        "    --neu-hi: oklch(from var(--neu-surface) clamp(0, l + var(--neu-dl-light), 1) calc(c * 0.55) h);",
        "    --neu-lo: oklch(from var(--neu-surface) clamp(0, l - var(--neu-dl-dark), 1) calc(c * 0.90) h);",
        "    --neu-hi-soft: color-mix(in oklab, var(--neu-hi) calc(var(--neu-a-light) * 100%), transparent);",
        "    --neu-lo-soft: color-mix(in oklab, var(--neu-lo) calc(var(--neu-a-dark) * 100%), transparent);",
        "    --neu-hi-wide: color-mix(in oklab, var(--neu-hi) 55%, transparent);",
        "    --neu-lo-wide: color-mix(in oklab, var(--neu-lo) 55%, transparent);",
        "  }",
        f"  {selectors('.neu-root', '[data-neu-surface], ' + RAISED_CONTAINERS + ', ' + SUNKEN_CONTAINERS)} {{",
        "    --neu-face-hi: oklch(from var(--neu-surface) clamp(0, l + var(--neu-dl-face), 1) calc(c * 0.80) h);",
        "    --neu-face-lo: oklch(from var(--neu-surface) clamp(0, l - var(--neu-dl-face), 1) c h);",
        "  }",
        "}",
        "",
        "/* Accent Hues */",
    ]

    for name, acc in A.items():
        lines.append(f'.neu-root[data-accent="{name}"] {{ {accent_css(acc["light"])} }}')
        lines.append(f'.neu-root[data-theme="dark"][data-accent="{name}"] {{ {accent_css(acc["dark"])} }}')

    lines.append("@supports (color: oklch(0.5 0.1 260)) {")
    for name, acc in A.items():
        lines.append(f'  .neu-root[data-accent="{name}"] {{ {accent_css(acc["light"], val)} }}')
        lines.append(f'  .neu-root[data-theme="dark"][data-accent="{name}"] {{ {accent_css(acc["dark"], val)} }}')
    lines.append("}")
    lines.append("")

    hc_body = [
        "  color-scheme: light;",
        f"  --neu-surface: {val(H['surface']['base'])};",
        f"  --neu-surface-raised: {val(H['surface']['raised'])};",
        f"  --neu-surface-sunken: {val(H['surface']['sunken'])};",
        f"  --neu-face-hi: {val(H['surface']['raised'])};",
        f"  --neu-face-lo: {val(H['surface']['raised'])};",
        "  --neu-dl-face: 0;",
        f"  --neu-border-subtle: {val(H['border']['subtle'])};",
        f"  --neu-border-control: {val(H['border']['control'])};",
        f"  --neu-border-strong: {val(H['border']['strong'])};",
        f"  --neu-text-primary: {val(H['text']['primary'])};",
        f"  --neu-text-secondary: {val(H['text']['secondary'])};",
        f"  --neu-text-disabled: {val(H['text']['disabled'])};",
        f"  --neu-focus-ring: {val(H['focus']['ring'])};",
        "  --neu-border-width: 2px;",
        "  --neu-shadow-sunken: none;",
        "  --neu-shadow-flat: none;",
        "  --neu-shadow-raised-sm: none;",
        "  --neu-shadow-raised-md: none;",
        "  --neu-shadow-raised-lg: none;",
        *theme_extra_css(H, data),
        "  --neu-shadow-overlay: none;",
        "  --neu-shadow-modal: none;",
        "  --neu-divider-groove: none;",
    ]
    lines.append("/* High-Contrast Mode (flat surfaces, 2px solid borders, zero soft shadows). */")
    lines.append("/* Where the platform has no prefers-contrast signal, offer it as a theme of its own. */")
    lines.append('.neu-root[data-theme="high-contrast"], .neu-root[data-theme="high-contrast"] [data-neu-surface] {')
    lines.extend(hc_body)
    lines.append("}")
    lines.append(f'.neu-root[data-theme="high-contrast"] {{ {high_contrast_accent_css(A["orange"], H)} }}')
    for name, acc in A.items():
        lines.append(f'.neu-root[data-theme="high-contrast"][data-accent="{name}"] {{ {high_contrast_accent_css(acc, H)} }}')
    # [data-theme] and [data-accent] in these selectors let the media query beat the light and dark theme rules.
    lines.append("@media (prefers-contrast: more) {")
    lines.append("  .neu-root, .neu-root[data-theme], .neu-root[data-theme] [data-neu-surface] {")
    lines.extend(["  " + l for l in hc_body])
    lines.append(f'    {high_contrast_accent_css(A["orange"], H)}')
    lines.append("  }")
    for name, acc in A.items():
        lines.append(f'  .neu-root[data-accent="{name}"], .neu-root[data-theme][data-accent="{name}"] {{ {high_contrast_accent_css(acc, H)} }}')
    lines.append("}")
    lines.append("")
    return "\n".join(lines)


def generate_qt_quick_tokens(data: dict) -> str:
    L = data["theme"]["light"]
    D = data["theme"]["dark"]
    H = data["theme"]["highContrast"]
    A = data["accent"]
    C = data["component"]

    themes = {
        "light": {
            "surface": srgb(L["surface"]["base"]),
            "surfaceRaised": srgb(L["surface"]["raised"]),
            "surfaceSunken": srgb(L["surface"]["sunken"]),
            "faceHi": srgb(L["surface"]["faceHi"]),
            "faceLo": srgb(L["surface"]["faceLo"]),
            "hi": srgb(L["shadow"]["hi"]),
            "lo": srgb(L["shadow"]["lo"]),
            "borderSubtle": srgb(L["border"]["subtle"]),
            "borderControl": srgb(L["border"]["control"]),
            "borderStrong": srgb(L["border"]["strong"]),
            "textPrimary": srgb(L["text"]["primary"]),
            "textSecondary": srgb(L["text"]["secondary"]),
            "focusRing": srgb(A["orange"]["light"]["text"]),
            "accent": srgb(A["orange"]["light"]["fill"]),
            "onAccent": val(A["orange"]["light"]["onFill"]),
            "accentText": srgb(A["orange"]["light"]["text"]),
            "borderWidth": 1,
            "shadowsEnabled": True,
            **theme_extra_qt(L, data),
        },
        "dark": {
            "surface": srgb(D["surface"]["base"]),
            "surfaceRaised": srgb(D["surface"]["raised"]),
            "surfaceSunken": srgb(D["surface"]["sunken"]),
            "faceHi": srgb(D["surface"]["faceHi"]),
            "faceLo": srgb(D["surface"]["faceLo"]),
            "hi": srgb(D["shadow"]["hi"]),
            "lo": srgb(D["shadow"]["lo"]),
            "borderSubtle": srgb(D["border"]["subtle"]),
            "borderControl": srgb(D["border"]["control"]),
            "borderStrong": srgb(D["border"]["strong"]),
            "textPrimary": srgb(D["text"]["primary"]),
            "textSecondary": srgb(D["text"]["secondary"]),
            "focusRing": srgb(A["orange"]["dark"]["text"]),
            "accent": srgb(A["orange"]["dark"]["fill"]),
            "onAccent": val(A["orange"]["dark"]["onFill"]),
            "accentText": srgb(A["orange"]["dark"]["text"]),
            "borderWidth": 1,
            "shadowsEnabled": True,
            **theme_extra_qt(D, data),
        },
        "highContrast": {
            "surface": val(H["surface"]["base"]),
            "surfaceRaised": val(H["surface"]["raised"]),
            "surfaceSunken": val(H["surface"]["sunken"]),
            "faceHi": val(H["surface"]["raised"]),
            "faceLo": val(H["surface"]["raised"]),
            "hi": "transparent",
            "lo": "transparent",
            "borderSubtle": val(H["border"]["subtle"]),
            "borderControl": val(H["border"]["control"]),
            "borderStrong": val(H["border"]["strong"]),
            "textPrimary": val(H["text"]["primary"]),
            "textSecondary": val(H["text"]["secondary"]),
            "focusRing": val(H["focus"]["ring"]),
            "accent": srgb(A["orange"]["light"]["text"]),
            "onAccent": val(H["surface"]["base"]),
            "accentText": srgb(A["orange"]["light"]["text"]),
            "borderWidth": 2,
            "shadowsEnabled": False,
            **theme_extra_qt(H, data),
        },
    }

    themes = {
        name: {k: qml_color(v) if isinstance(v, str) else v for k, v in theme.items()}
        for name, theme in themes.items()
    }

    return (
        "// AUTO-GENERATED FROM tokens.json BY scripts/build.py -- DO NOT EDIT DIRECTLY\n"
        "// Qt Quick (.pragma library) token table & perceptual Oklab shadow helper.\n"
        ".pragma library\n\n"
        f"var VERSION = {json.dumps(val(data['meta']['version']))};\n\n"
        f"var THEMES = {json.dumps(themes, indent=2)};\n\n"
        "var RADIUS = { sm: 8, md: 12, lg: 16, pill: 9999 };\n"
        "var MOTION = { fast: 120, normal: 160 };\n\n"
        f"var COMPONENTS = {{ backdrop: {json.dumps(qml_color(val(C['overlay']['backdrop'])))} }};\n\n"
        "function _srgbToLinear(c) { return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); }\n"
        "function _linearToSrgb(c) { var x = Math.max(0, Math.min(1, c)); return x <= 0.0031308 ? 12.92 * x : 1.055 * Math.pow(x, 1 / 2.4) - 0.055; }\n\n"
        "// Perceptual Oklab lightness shift helper (replaces HSV Qt.lighter()/Color.lighter())\n"
        "function shiftOklab(hex, deltaL, chromaScale) {\n"
        "  var r = _srgbToLinear(parseInt(hex.slice(1, 3), 16) / 255);\n"
        "  var g = _srgbToLinear(parseInt(hex.slice(3, 5), 16) / 255);\n"
        "  var b = _srgbToLinear(parseInt(hex.slice(5, 7), 16) / 255);\n"
        "  var l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);\n"
        "  var m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);\n"
        "  var s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);\n"
        "  var L = Math.max(0, Math.min(1, 0.2104542553 * l + 0.7936177850 * m - 0.0040720468 * s + deltaL));\n"
        "  var a = (1.9779984951 * l - 2.4285922050 * m + 0.4505937099 * s) * chromaScale;\n"
        "  var bk = (0.0259040371 * l + 0.7827717662 * m - 0.8086757660 * s) * chromaScale;\n"
        "  var l2 = L + 0.3963377774 * a + 0.2158037573 * bk;\n"
        "  var m2 = L - 0.1055613458 * a - 0.0638541728 * bk;\n"
        "  var s2 = L - 0.0894841775 * a - 1.2914855480 * bk;\n"
        "  var l3 = l2 * l2 * l2, m3 = m2 * m2 * m2, s3 = s2 * s2 * s2;\n"
        "  var ro = Math.round(_linearToSrgb( 4.0767416621 * l3 - 3.3077115913 * m3 + 0.2309699292 * s3) * 255);\n"
        "  var go = Math.round(_linearToSrgb(-1.2684380046 * l3 + 2.6097574011 * m3 - 0.3413193965 * s3) * 255);\n"
        "  var bo = Math.round(_linearToSrgb(-0.0041960863 * l3 - 0.7034186147 * m3 + 1.7076147010 * s3) * 255);\n"
        "  function h2(n) { var x = Math.max(0, Math.min(255, n)).toString(16); return x.length < 2 ? '0' + x : x; }\n"
        "  return '#' + h2(ro) + h2(go) + h2(bo);\n"
        "}\n\n"
        "function theme(name) { return THEMES[name] || THEMES.light; }\n"
    )


def generate_tokens_data_js(data: dict) -> str:
    return (
        "// AUTO-GENERATED FROM tokens.json BY scripts/build.py -- DO NOT EDIT DIRECTLY\n"
        "// Enables index.html to render live token tables both on GitHub Pages and offline via file://\n"
        f"window.NEU_TOKENS = {json.dumps(data, indent=2)};\n"
    )


def check_depth(depth: dict) -> list:
    """Every look gives the same roles the same numbers, and the state heights keep their order."""
    failures = []
    looks = depth["look"]
    names = {n: {(r, k) for r, part in look.items() if r != "$description" for k in part if k != "$description"}
             for n, look in looks.items()}
    first = next(iter(names))
    for name, look in looks.items():
        for role, key in sorted(names[name] ^ names[first]):
            failures.append(f"depth.look.{name}: {role}.{key} is not in both this look and {first}")
        for role in ("key", "iconKey"):
            h = {k: val(look[role][k]) for k in ("rest", "pointed", "pressed", "on")}
            if not h["pressed"] < h["on"] < 0 < h["rest"] < h["pointed"]:
                failures.append(f"depth.look.{name}.{role}: heights must be pressed < on < 0 < rest < pointed")
        if val(look["primary"]["pressed"]) <= 0:
            failures.append(f"depth.look.{name}.primary: a pressed primary key stays above the surface")
        if val(look["well"]["floor"]) >= 0:
            failures.append(f"depth.look.{name}.well: the floor must be below the surface")
    return failures


def main() -> int:
    check_only = "--check" in sys.argv
    data = json.loads(TOKENS_PATH.read_text(encoding="utf-8"))

    outputs = {
        ROOT / "tokens.css": generate_tokens_css(data),
        ROOT / "qt-quick-tokens.js": generate_qt_quick_tokens(data),
        ROOT / "tokens-data.js": generate_tokens_data_js(data),
    }

    stale = []
    for path, content in outputs.items():
        if check_only:
            current = path.read_text(encoding="utf-8") if path.exists() else None
            if current != content:
                stale.append(path.relative_to(ROOT).as_posix())
        else:
            path.write_text(content, encoding="utf-8")
            print(f"generated {path.relative_to(ROOT).as_posix()} ({len(content)} bytes)")

    if check_only:
        if stale:
            print("DRIFT DETECTED -- run python3 scripts/build.py to regenerate:", file=sys.stderr)
            for s in stale:
                print(f"  - {s}", file=sys.stderr)
            return 1
        print("OK: all generated token artifacts match tokens.json (zero drift).")
        failures = contrast.check(data)
        if failures:
            print("CONTRAST CHECK FAILED:", file=sys.stderr)
            for line in failures:
                print(f"  - {line}", file=sys.stderr)
            return 1
        print("OK: contrast and colour consistency.")
        failures = check_depth(data["depth"])
        if failures:
            print("DEPTH CHECK FAILED:", file=sys.stderr)
            for line in failures:
                print(f"  - {line}", file=sys.stderr)
            return 1
        print("OK: 3D depth values.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
