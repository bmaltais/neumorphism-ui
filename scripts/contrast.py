#!/usr/bin/env python3
"""
Contrast and colour-consistency check for tokens.json (run by `build.py --check`).

  * every text token on every surface it may sit on      >= 4.5:1
  * the ink on every accent fill                          >= 4.5:1
  * the focus ring on every surface it may sit on         >= 3:1
  * high-contrast boundaries (borders, accent fill)       >= 3:1
  * every oklch() value renders as its sRGB fallback (within 1/255 per channel)

Disabled text is exempt. Resting outlines of the light and dark themes are below 3:1 by choice.

Usage: python3 scripts/contrast.py [path/to/tokens.json]
"""

import json
import math
import sys
from pathlib import Path

TEXT_MIN = 4.5
RING_MIN = 3.0
SRGB_KEY = "com.neumorphism.srgb"
POINTER_TINT = 0.06  # primary text mixed over a surface under the pointer
BADGE_TINT = 0.10    # accent fill mixed into the surface behind an accent badge
STATUS = ("success", "warning", "danger", "info")


def _linear(c):
    return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4


def _gamma(c):
    c = max(0.0, min(1.0, c))
    return 12.92 * c if c <= 0.0031308 else 1.055 * c ** (1 / 2.4) - 0.055


def oklch_to_rgb(l, c, h):
    a, b = c * math.cos(math.radians(h)), c * math.sin(math.radians(h))
    lms = [
        (l + 0.3963377774 * a + 0.2158037573 * b) ** 3,
        (l - 0.1055613458 * a - 0.0638541728 * b) ** 3,
        (l - 0.0894841775 * a - 1.2914855480 * b) ** 3,
    ]
    matrix = (
        (4.0767416621, -3.3077115913, 0.2309699292),
        (-1.2684380046, 2.6097574011, -0.3413193965),
        (-0.0041960863, -0.7034186147, 1.7076147010),
    )
    return tuple(_gamma(sum(k * v for k, v in zip(row, lms))) * 255 for row in matrix)


def rgb_to_oklch(rgb):
    r, g, b = (_linear(v / 255) for v in rgb)
    l = (0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b) ** (1 / 3)
    m = (0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b) ** (1 / 3)
    s = (0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b) ** (1 / 3)
    lum = 0.2104542553 * l + 0.7936177850 * m - 0.0040720468 * s
    a = 1.9779984951 * l - 2.4285922050 * m + 0.4505937099 * s
    bb = 0.0259040371 * l + 0.7827717662 * m - 0.8086757660 * s
    return lum, math.hypot(a, bb), math.degrees(math.atan2(bb, a)) % 360


def parse(value):
    """'#rrggbb', 'rgba(r, g, b, a)' or 'oklch(l c h [/ a])' -> (r, g, b, alpha)."""
    if value.startswith("#"):
        return (*(int(value[i:i + 2], 16) for i in (1, 3, 5)), 1.0)
    inner = value[value.index("(") + 1:-1]
    if value.startswith("oklch("):
        channels, _, alpha = inner.partition("/")
        return (*oklch_to_rgb(*map(float, channels.split())), float(alpha or 1))
    r, g, b, a = (float(x) for x in inner.split(","))
    return (r, g, b, a)


def hex_of(rgb):
    return "#" + "".join(f"{round(v):02x}" for v in rgb[:3])


def mix(top, bottom, amount):
    """`top` at `amount` opacity over the opaque `bottom`."""
    return tuple(t * amount + b * (1 - amount) for t, b in zip(top[:3], bottom[:3]))


def luminance(rgb):
    r, g, b = (_linear(round(v) / 255) for v in rgb[:3])
    return 0.2126 * r + 0.7152 * g + 0.0722 * b


def contrast(a, b):
    hi, lo = sorted((luminance(a), luminance(b)), reverse=True)
    return (hi + 0.05) / (lo + 0.05)


def colour(node):
    return parse(node.get("$extensions", {}).get(SRGB_KEY, node["$value"]))


def shifted(surface, dl, chroma=1.0):
    """The CSS `oklch(from surface ...)` derivation."""
    l, c, h = rgb_to_oklch(surface[:3])
    return oklch_to_rgb(max(0.0, min(1.0, l + dl)), c * chroma, h)


class Report:
    def __init__(self):
        self.failures = []

    def need(self, theme, what, fg, surfaces, minimum):
        for where, bg in surfaces.items():
            ratio = contrast(fg, bg)
            if ratio < minimum:
                self.failures.append(
                    f"{theme}: {what} {hex_of(fg)} on {where} {hex_of(bg)} is {ratio:.2f}:1, needs {minimum}:1"
                )


def check_consistency(node, path, report):
    if not isinstance(node, dict):
        return
    value, fallback = node.get("$value"), node.get("$extensions", {}).get(SRGB_KEY)
    if isinstance(value, str) and fallback and not value.startswith("{"):
        one, two = parse(value), parse(fallback)
        if any(abs(a - b) > 1.0 for a, b in zip(one[:3], two[:3])) or abs(one[3] - two[3]) > 0.005:
            report.failures.append(f"{path}: {value} renders {hex_of(one)}, its sRGB fallback says {fallback}")
    for key, child in node.items():
        if not key.startswith("$"):
            check_consistency(child, f"{path}.{key}" if path else key, report)


def check_theme(name, data, report):
    theme = data["theme"][name]
    high = name == "highContrast"
    primary = colour(theme["text"]["primary"])
    secondary = colour(theme["text"]["secondary"])
    flat = {k: colour(theme["surface"][k]) for k in ("base", "raised", "sunken")}
    surfaces = dict(flat)
    if not high:
        dl = theme["shadow"]["dlFace"]["$value"]
        # Controls have convex faces derived from the surface of their container.
        for where in ("base", "raised"):
            surfaces[f"{where} face top"] = shifted(flat[where], dl, 0.80)
            surfaces[f"{where} face bottom"] = shifted(flat[where], -dl)
    tinted = {f"{k} under the pointer": mix(primary, bg, POINTER_TINT) for k, bg in flat.items()}
    soft = {
        f"{status} tint over {k}": mix(parsed, bg, parsed[3])
        for status in STATUS
        for parsed in [colour(theme["status"][status + "Soft"])]
        for k, bg in flat.items()
    }

    for label, fg in (("primary text", primary), ("secondary text", secondary)):
        report.need(name, label, fg, {**surfaces, **tinted, **(soft if label == "primary text" else {})}, TEXT_MIN)
    for status in STATUS:
        own = {k: v for k, v in soft.items() if k.startswith(status + " ")}
        report.need(name, f"{status} text", colour(theme["status"][status]), {**flat, **own}, TEXT_MIN)

    for hue, accent in data["accent"].items():
        # High contrast uses the light text colour as both text and fill, with the canvas as ink.
        pair = accent["light" if high else name]
        text = colour(pair["text"])
        fill = text if high else colour(pair["fill"])
        ink = flat["base"] if high else colour(pair["onFill"])
        badges = {} if high else {
            f"{k} accent badge": mix(fill, flat[k], BADGE_TINT) for k in ("base", "raised")
        }
        report.need(name, f"{hue} accent text", text, {**surfaces, **badges}, TEXT_MIN)
        report.need(name, f"{hue} ink on fill", ink, {f"{hue} fill": fill}, TEXT_MIN)
        ring = colour(theme["focus"]["ring"]) if high else text
        report.need(name, f"{hue} focus ring", ring, surfaces, RING_MIN)
        if high:
            report.need(name, f"{hue} accent fill boundary", fill, flat, RING_MIN)

    if high:
        for edge in ("subtle", "control", "strong"):
            report.need(name, f"{edge} border", colour(theme["border"][edge]), flat, RING_MIN)


def check(data):
    """Return one line per failure; empty when the tokens keep every rule."""
    report = Report()
    check_consistency(data, "", report)
    for name in data["theme"]:
        check_theme(name, data, report)
    return report.failures


def main() -> int:
    default = Path(__file__).resolve().parent.parent / "tokens.json"
    path = Path(sys.argv[1]) if len(sys.argv) > 1 else default
    failures = check(json.loads(path.read_text(encoding="utf-8")))
    for line in failures:
        print("FAIL", line)
    print(f"contrast: {len(failures)} failure(s)" if failures else "OK: contrast and colour consistency.")
    return 1 if failures else 0


if __name__ == "__main__":
    raise SystemExit(main())
