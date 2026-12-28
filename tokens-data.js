// AUTO-GENERATED FROM tokens.json BY scripts/build.py -- DO NOT EDIT DIRECTLY
// Enables index.html to render live token tables both on GitHub Pages and offline via file://
window.NEU_TOKENS = {
  "$schema": "https://tr.designtokens.org/format/",
  "$description": "Neumorphism UI Standard \u2014 W3C Design Tokens single source of truth. Run `python3 scripts/build.py` to regenerate tokens.css, qt-quick-tokens.js, and tokens-data.js.",
  "meta": {
    "version": {
      "$value": "1.3.0",
      "$type": "string",
      "$description": "Specification and token schema version"
    },
    "lightSource": {
      "$value": "top-left (145deg)",
      "$type": "string",
      "$description": "Global directional light angle"
    },
    "minNonTextContrast": {
      "$value": "3:1",
      "$type": "string",
      "$description": "WCAG 2.1/2.2 SC 1.4.11 non-text UI boundary minimum"
    },
    "minTextContrast": {
      "$value": "4.5:1",
      "$type": "string",
      "$description": "WCAG 2.1/2.2 AA normal text contrast minimum"
    }
  },
  "theme": {
    "light": {
      "surface": {
        "base": {
          "$value": "oklch(0.9266 0.0092 258.3)",
          "$type": "color",
          "$description": "Canvas: the desktop or page behind every container (light)",
          "$extensions": {
            "com.neumorphism.srgb": "#e3e7ed",
            "com.neumorphism.oklch": {
              "l": 0.9266,
              "c": 0.0092,
              "h": 258.3
            }
          }
        },
        "raised": {
          "$value": "oklch(0.9510 0.0063 255.5)",
          "$type": "color",
          "$description": "Raised cards and floating surfaces: menus, modals, tooltips (light); stands apart from the canvas by tone as well as shadow",
          "$extensions": {
            "com.neumorphism.srgb": "#eceff3"
          }
        },
        "sunken": {
          "$value": "oklch(0.9266 0.0092 258.3)",
          "$type": "color",
          "$description": "Wells: fields, tracks, strips and the current row (light)",
          "$extensions": {
            "com.neumorphism.srgb": "#e3e7ed"
          }
        },
        "faceHi": {
          "$value": "oklch(0.9516 0.0074 258.3)",
          "$type": "color",
          "$description": "Convex top-left face stop of a control on the canvas (+dlFace L, 80% chroma)",
          "$extensions": {
            "com.neumorphism.srgb": "#eceff4"
          }
        },
        "faceLo": {
          "$value": "oklch(0.9016 0.0092 258.3)",
          "$type": "color",
          "$description": "Convex bottom-right face stop of a control on the canvas (-dlFace L)",
          "$extensions": {
            "com.neumorphism.srgb": "#dbdfe5"
          }
        }
      },
      "shadow": {
        "hi": {
          "$value": "oklch(0.9966 0.0051 258.3)",
          "$type": "color",
          "$description": "Top-left highlight shadow (canvas +dlLight L, 55% chroma)",
          "$extensions": {
            "com.neumorphism.srgb": "#fcfeff"
          }
        },
        "lo": {
          "$value": "oklch(0.8466 0.0083 258.3)",
          "$type": "color",
          "$description": "Bottom-right dark shadow (canvas -dlDark L, 90% chroma)",
          "$extensions": {
            "com.neumorphism.srgb": "#c9cdd2"
          }
        },
        "alphaLight": {
          "$value": 0.85,
          "$type": "number",
          "$description": "Primary highlight shadow opacity"
        },
        "alphaDark": {
          "$value": 0.65,
          "$type": "number",
          "$description": "Primary dark shadow opacity"
        },
        "dlLight": {
          "$value": 0.07,
          "$type": "number",
          "$description": "OKLCH lightness delta for outer highlight"
        },
        "dlDark": {
          "$value": 0.08,
          "$type": "number",
          "$description": "OKLCH lightness delta for outer dark shadow"
        },
        "dlFace": {
          "$value": 0.025,
          "$type": "number",
          "$description": "OKLCH lightness delta for convex/concave face gradient"
        }
      },
      "border": {
        "subtle": {
          "$value": "oklch(0.8169 0.0226 256.7 / 0.55)",
          "$type": "color",
          "$description": "Whisper-soft hairline divider for flat reading surfaces (preserves moulded aesthetic)",
          "$extensions": {
            "com.neumorphism.srgb": "rgba(186, 196, 210, 0.55)"
          }
        },
        "control": {
          "$value": "oklch(0.7664 0.0260 257.7)",
          "$type": "color",
          "$description": "Soft outline (about 1.8:1), only on wells whose shape is their one cue: fields, sliders, switches, checkboxes, radios, meters. Never on raised cards or buttons",
          "$extensions": {
            "com.neumorphism.srgb": "#a9b4c4"
          }
        },
        "strong": {
          "$value": "oklch(0.2584 0.0151 256.8)",
          "$type": "color",
          "$description": "High-emphasis edge; not drawn at rest or on raised surfaces in this theme",
          "$extensions": {
            "com.neumorphism.srgb": "#1f242b"
          }
        }
      },
      "text": {
        "primary": {
          "$value": "oklch(0.2584 0.0151 256.8)",
          "$type": "color",
          "$description": "Primary body and label text",
          "$extensions": {
            "com.neumorphism.srgb": "#1f242b"
          }
        },
        "secondary": {
          "$value": "oklch(0.4864 0.0286 259.8)",
          "$type": "color",
          "$description": "Secondary metadata and helper text; use this token for hierarchy, never text opacity",
          "$extensions": {
            "com.neumorphism.srgb": "#566070"
          }
        },
        "disabled": {
          "$value": "oklch(0.6137 0.0191 256.3)",
          "$type": "color",
          "$description": "Disabled control text (exempt from the contrast minimum; paired with 0.55 opacity)",
          "$extensions": {
            "com.neumorphism.srgb": "#7d8590"
          }
        }
      },
      "status": {
        "success": {
          "$value": "#146034",
          "$type": "color",
          "$description": "Success / valid state foreground (light)",
          "$extensions": {
            "com.neumorphism.srgb": "#146034"
          }
        },
        "successSoft": {
          "$value": "rgba(20, 96, 52, 0.14)",
          "$type": "color",
          "$description": "Success tinted background for badges & alerts (light)",
          "$extensions": {
            "com.neumorphism.srgb": "rgba(20, 96, 52, 0.14)"
          }
        },
        "warning": {
          "$value": "#744b00",
          "$type": "color",
          "$description": "Warning state foreground (light)",
          "$extensions": {
            "com.neumorphism.srgb": "#744b00"
          }
        },
        "warningSoft": {
          "$value": "rgba(116, 75, 0, 0.16)",
          "$type": "color",
          "$description": "Warning tinted background for badges & alerts (light)",
          "$extensions": {
            "com.neumorphism.srgb": "rgba(116, 75, 0, 0.16)"
          }
        },
        "danger": {
          "$value": "#a81f17",
          "$type": "color",
          "$description": "Danger / error / destructive state foreground (light)",
          "$extensions": {
            "com.neumorphism.srgb": "#a81f17"
          }
        },
        "dangerSoft": {
          "$value": "rgba(168, 31, 23, 0.13)",
          "$type": "color",
          "$description": "Danger tinted background for badges & alerts (light)",
          "$extensions": {
            "com.neumorphism.srgb": "rgba(168, 31, 23, 0.13)"
          }
        },
        "info": {
          "$value": "#1b5496",
          "$type": "color",
          "$description": "Informational state foreground (light)",
          "$extensions": {
            "com.neumorphism.srgb": "#1b5496"
          }
        },
        "infoSoft": {
          "$value": "rgba(27, 84, 150, 0.13)",
          "$type": "color",
          "$description": "Info tinted background for badges & alerts (light)",
          "$extensions": {
            "com.neumorphism.srgb": "rgba(27, 84, 150, 0.13)"
          }
        }
      },
      "scrollbar": {
        "size": {
          "$value": "12px",
          "$type": "dimension",
          "$description": "Scrollbar gutter width/height (thin)"
        },
        "thumbSize": {
          "$value": "8px",
          "$type": "dimension",
          "$description": "Visible moulded thumb thickness (2px transparent inset border)"
        },
        "track": {
          "$value": "oklch(0.9266 0.0092 258.3)",
          "$type": "color",
          "$description": "Sunken scrollbar track well (light)",
          "$extensions": {
            "com.neumorphism.srgb": "#e3e7ed"
          }
        },
        "thumb": {
          "$value": "oklch(0.7417 0.0226 259.2)",
          "$type": "color",
          "$description": "Moulded pill thumb at rest (light) -- darker than the track so the thumb reads clearly",
          "$extensions": {
            "com.neumorphism.srgb": "#a3acba"
          }
        },
        "thumbHover": {
          "$value": "{accent.orange.light.text}",
          "$type": "color",
          "$description": "Thumb on hover / active drag: orange accent as a thin marker",
          "$extensions": {
            "com.neumorphism.srgb": "#a93a0a"
          }
        }
      }
    },
    "dark": {
      "surface": {
        "base": {
          "$value": "oklch(0.2547 0.0128 258.4)",
          "$type": "color",
          "$description": "Canvas: the desktop or page behind every container (dark)",
          "$extensions": {
            "com.neumorphism.srgb": "#1f2329",
            "com.neumorphism.oklch": {
              "l": 0.2547,
              "c": 0.0128,
              "h": 258.4
            }
          }
        },
        "raised": {
          "$value": "oklch(0.2925 0.0157 264.3)",
          "$type": "color",
          "$description": "Raised cards and floating surfaces: menus, modals, tooltips (dark); stands apart from the canvas by tone as well as shadow",
          "$extensions": {
            "com.neumorphism.srgb": "#282c34"
          }
        },
        "sunken": {
          "$value": "oklch(0.2547 0.0128 258.4)",
          "$type": "color",
          "$description": "Wells: fields, tracks, strips and the current row (dark)",
          "$extensions": {
            "com.neumorphism.srgb": "#1f2329"
          }
        },
        "faceHi": {
          "$value": "oklch(0.2747 0.0102 258.4)",
          "$type": "color",
          "$description": "Convex top-left face stop of a control on the canvas (+dlFace L, 80% chroma)",
          "$extensions": {
            "com.neumorphism.srgb": "#25282d"
          }
        },
        "faceLo": {
          "$value": "oklch(0.2347 0.0128 258.4)",
          "$type": "color",
          "$description": "Convex bottom-right face stop of a control on the canvas (-dlFace L)",
          "$extensions": {
            "com.neumorphism.srgb": "#1a1e24"
          }
        }
      },
      "shadow": {
        "hi": {
          "$value": "oklch(0.3547 0.0070 258.4)",
          "$type": "color",
          "$description": "Top-left highlight shadow (canvas +dlLight L, 55% chroma)",
          "$extensions": {
            "com.neumorphism.srgb": "#393c3f"
          }
        },
        "lo": {
          "$value": "oklch(0.1747 0.0115 258.4)",
          "$type": "color",
          "$description": "Bottom-right dark shadow (canvas -dlDark L, 90% chroma)",
          "$extensions": {
            "com.neumorphism.srgb": "#0d1116"
          }
        },
        "alphaLight": {
          "$value": 0.8,
          "$type": "number",
          "$description": "Dark highlight shadow opacity"
        },
        "alphaDark": {
          "$value": 0.85,
          "$type": "number",
          "$description": "Dark shadow opacity (stronger in dark mode)"
        },
        "dlLight": {
          "$value": 0.1,
          "$type": "number",
          "$description": "OKLCH lightness delta for dark outer highlight"
        },
        "dlDark": {
          "$value": 0.08,
          "$type": "number",
          "$description": "OKLCH lightness delta for dark outer shadow"
        },
        "dlFace": {
          "$value": 0.02,
          "$type": "number",
          "$description": "OKLCH lightness delta for dark face gradient"
        }
      },
      "border": {
        "subtle": {
          "$value": "oklch(0.4140 0.0226 258.4 / 0.55)",
          "$type": "color",
          "$description": "Whisper-soft dark hairline divider for flat surfaces",
          "$extensions": {
            "com.neumorphism.srgb": "rgba(68, 76, 88, 0.55)"
          }
        },
        "control": {
          "$value": "oklch(0.4336 0.0233 262.9)",
          "$type": "color",
          "$description": "Soft outline (about 1.8:1), only on wells whose shape is their one cue: fields, sliders, switches, checkboxes, radios, meters. Never on raised cards or buttons",
          "$extensions": {
            "com.neumorphism.srgb": "#4a515e"
          }
        },
        "strong": {
          "$value": "oklch(0.9543 0.0074 260.7)",
          "$type": "color",
          "$description": "High-emphasis edge; not drawn at rest or on raised surfaces in this theme",
          "$extensions": {
            "com.neumorphism.srgb": "#edf0f5"
          }
        }
      },
      "text": {
        "primary": {
          "$value": "oklch(0.9513 0.0074 260.7)",
          "$type": "color",
          "$description": "Primary body and label text",
          "$extensions": {
            "com.neumorphism.srgb": "#eceff4"
          }
        },
        "secondary": {
          "$value": "oklch(0.7131 0.0241 260.7)",
          "$type": "color",
          "$description": "Secondary metadata and helper text; use this token for hierarchy, never text opacity",
          "$extensions": {
            "com.neumorphism.srgb": "#9aa3b2"
          }
        },
        "disabled": {
          "$value": "oklch(0.5632 0.0209 258.4)",
          "$type": "color",
          "$description": "Disabled control text (exempt from the contrast minimum; paired with 0.55 opacity)",
          "$extensions": {
            "com.neumorphism.srgb": "#6e7682"
          }
        }
      },
      "status": {
        "success": {
          "$value": "oklch(0.7738 0.1449 154.0)",
          "$type": "color",
          "$description": "Success / valid state foreground (dark)",
          "$extensions": {
            "com.neumorphism.srgb": "#5fd08a"
          }
        },
        "successSoft": {
          "$value": "oklch(0.7738 0.1449 154.0 / 0.16)",
          "$type": "color",
          "$description": "Success tinted background (dark)",
          "$extensions": {
            "com.neumorphism.srgb": "rgba(95, 208, 138, 0.16)"
          }
        },
        "warning": {
          "$value": "oklch(0.8318 0.1424 86.7)",
          "$type": "color",
          "$description": "Warning state foreground (dark)",
          "$extensions": {
            "com.neumorphism.srgb": "#f0c14b"
          }
        },
        "warningSoft": {
          "$value": "oklch(0.8318 0.1424 86.7 / 0.16)",
          "$type": "color",
          "$description": "Warning tinted background (dark)",
          "$extensions": {
            "com.neumorphism.srgb": "rgba(240, 193, 75, 0.16)"
          }
        },
        "danger": {
          "$value": "oklch(0.7582 0.1448 29.0)",
          "$type": "color",
          "$description": "Danger / error / destructive state foreground (dark)",
          "$extensions": {
            "com.neumorphism.srgb": "#ff8a7a"
          }
        },
        "dangerSoft": {
          "$value": "oklch(0.7582 0.1448 29.0 / 0.16)",
          "$type": "color",
          "$description": "Danger tinted background (dark)",
          "$extensions": {
            "com.neumorphism.srgb": "rgba(255, 138, 122, 0.16)"
          }
        },
        "info": {
          "$value": "oklch(0.7628 0.1080 252.5)",
          "$type": "color",
          "$description": "Informational state foreground (dark)",
          "$extensions": {
            "com.neumorphism.srgb": "#7fb6f5"
          }
        },
        "infoSoft": {
          "$value": "oklch(0.7628 0.1080 252.5 / 0.16)",
          "$type": "color",
          "$description": "Info tinted background (dark)",
          "$extensions": {
            "com.neumorphism.srgb": "rgba(127, 182, 245, 0.16)"
          }
        }
      },
      "scrollbar": {
        "size": {
          "$value": "12px",
          "$type": "dimension",
          "$description": "Scrollbar gutter width/height (thin)"
        },
        "thumbSize": {
          "$value": "8px",
          "$type": "dimension",
          "$description": "Visible moulded thumb thickness (2px transparent inset border)"
        },
        "track": {
          "$value": "oklch(0.2547 0.0128 258.4)",
          "$type": "color",
          "$description": "Sunken scrollbar track well (dark)",
          "$extensions": {
            "com.neumorphism.srgb": "#1f2329"
          }
        },
        "thumb": {
          "$value": "oklch(0.4931 0.0236 257.5)",
          "$type": "color",
          "$description": "Moulded pill thumb at rest (dark) -- lighter than the track so the thumb reads clearly",
          "$extensions": {
            "com.neumorphism.srgb": "#59626f"
          }
        },
        "thumbHover": {
          "$value": "{accent.orange.dark.text}",
          "$type": "color",
          "$description": "Thumb on hover / active drag: orange accent as a thin marker",
          "$extensions": {
            "com.neumorphism.srgb": "#ff9a66"
          }
        }
      }
    },
    "highContrast": {
      "surface": {
        "base": {
          "$value": "#ffffff",
          "$type": "color",
          "$description": "High-contrast flat canvas (prefers-contrast: more \u2014 shadows disabled)",
          "$extensions": {
            "com.neumorphism.srgb": "#ffffff"
          }
        },
        "sunken": {
          "$value": "#f2f4f7",
          "$type": "color",
          "$description": "High-contrast input/well surface",
          "$extensions": {
            "com.neumorphism.srgb": "#f2f4f7"
          }
        },
        "raised": {
          "$value": "#ffffff",
          "$type": "color",
          "$description": "High-contrast flat card/button surface with 2px solid border",
          "$extensions": {
            "com.neumorphism.srgb": "#ffffff"
          }
        }
      },
      "border": {
        "subtle": {
          "$value": "#475467",
          "$type": "color",
          "$description": "High-contrast container border"
        },
        "control": {
          "$value": "#101828",
          "$type": "color",
          "$description": "High-contrast 2px control border (>= 16:1)"
        },
        "strong": {
          "$value": "#000000",
          "$type": "color",
          "$description": "High-contrast active border"
        }
      },
      "text": {
        "primary": {
          "$value": "#000000",
          "$type": "color",
          "$description": "High-contrast primary text (21:1)"
        },
        "secondary": {
          "$value": "#1d2939",
          "$type": "color",
          "$description": "High-contrast secondary text (>= 13:1)"
        },
        "disabled": {
          "$value": "#475467",
          "$type": "color",
          "$description": "High-contrast disabled text"
        }
      },
      "focus": {
        "ring": {
          "$value": "#0038ff",
          "$type": "color",
          "$description": "High-contrast focus ring"
        }
      },
      "status": {
        "success": {
          "$value": "#0b5d2e",
          "$type": "color",
          "$description": "High-contrast success foreground",
          "$extensions": {
            "com.neumorphism.srgb": "#0b5d2e"
          }
        },
        "successSoft": {
          "$value": "#ffffff",
          "$type": "color",
          "$description": "High-contrast success background (flat white, 2px border)",
          "$extensions": {
            "com.neumorphism.srgb": "#ffffff"
          }
        },
        "warning": {
          "$value": "#6b4400",
          "$type": "color",
          "$description": "High-contrast warning foreground",
          "$extensions": {
            "com.neumorphism.srgb": "#6b4400"
          }
        },
        "warningSoft": {
          "$value": "#ffffff",
          "$type": "color",
          "$description": "High-contrast warning background",
          "$extensions": {
            "com.neumorphism.srgb": "#ffffff"
          }
        },
        "danger": {
          "$value": "#9b1c14",
          "$type": "color",
          "$description": "High-contrast danger foreground",
          "$extensions": {
            "com.neumorphism.srgb": "#9b1c14"
          }
        },
        "dangerSoft": {
          "$value": "#ffffff",
          "$type": "color",
          "$description": "High-contrast danger background",
          "$extensions": {
            "com.neumorphism.srgb": "#ffffff"
          }
        },
        "info": {
          "$value": "#003a8c",
          "$type": "color",
          "$description": "High-contrast info foreground",
          "$extensions": {
            "com.neumorphism.srgb": "#003a8c"
          }
        },
        "infoSoft": {
          "$value": "#ffffff",
          "$type": "color",
          "$description": "High-contrast info background",
          "$extensions": {
            "com.neumorphism.srgb": "#ffffff"
          }
        }
      },
      "scrollbar": {
        "size": {
          "$value": "14px",
          "$type": "dimension",
          "$description": "High-contrast scrollbar gutter"
        },
        "thumbSize": {
          "$value": "14px",
          "$type": "dimension",
          "$description": "High-contrast thumb fills gutter"
        },
        "track": {
          "$value": "#f2f4f7",
          "$type": "color",
          "$description": "High-contrast track",
          "$extensions": {
            "com.neumorphism.srgb": "#f2f4f7"
          }
        },
        "thumb": {
          "$value": "#101828",
          "$type": "color",
          "$description": "High-contrast thumb",
          "$extensions": {
            "com.neumorphism.srgb": "#101828"
          }
        },
        "thumbHover": {
          "$value": "#000000",
          "$type": "color",
          "$description": "High-contrast thumb hover",
          "$extensions": {
            "com.neumorphism.srgb": "#000000"
          }
        }
      }
    }
  },
  "accent": {
    "orange": {
      "light": {
        "text": {
          "$value": "oklch(0.5026 0.1547 39.2)",
          "$type": "color",
          "$description": "Accent as text, icon, focus ring and thin marker (light)",
          "$extensions": {
            "com.neumorphism.srgb": "#a93a0a"
          }
        },
        "fill": {
          "$value": "oklch(0.7025 0.1956 40.7)",
          "$type": "color",
          "$description": "Accent as a fill: primary CTA, switch, slider, progress, checked marks (light)",
          "$extensions": {
            "com.neumorphism.srgb": "#ff6a2b"
          }
        },
        "onFill": {
          "$value": "#1f242b",
          "$type": "color",
          "$description": "Ink on the accent fill (light)"
        }
      },
      "dark": {
        "text": {
          "$value": "oklch(0.7806 0.1387 47.2)",
          "$type": "color",
          "$description": "Accent as text, icon, focus ring and thin marker (dark)",
          "$extensions": {
            "com.neumorphism.srgb": "#ff9a66"
          }
        },
        "fill": {
          "$value": "oklch(0.7258 0.1782 43.2)",
          "$type": "color",
          "$description": "Accent as a fill: primary CTA, switch, slider, progress, checked marks (dark)",
          "$extensions": {
            "com.neumorphism.srgb": "#ff7a3d"
          }
        },
        "onFill": {
          "$value": "#1f2329",
          "$type": "color",
          "$description": "Ink on the accent fill (dark)"
        }
      }
    },
    "indigo": {
      "light": {
        "text": {
          "$value": "oklch(0.4973 0.1983 268.0)",
          "$type": "color",
          "$description": "Accent as text, icon, focus ring and thin marker (light)",
          "$extensions": {
            "com.neumorphism.srgb": "#3452d1"
          }
        },
        "fill": {
          "$value": "oklch(0.5256 0.1988 268.0)",
          "$type": "color",
          "$description": "Accent as a fill: primary CTA, switch, slider, progress, checked marks (light)",
          "$extensions": {
            "com.neumorphism.srgb": "#3b5bdb"
          }
        },
        "onFill": {
          "$value": "#ffffff",
          "$type": "color",
          "$description": "Ink on the accent fill (light)"
        }
      },
      "dark": {
        "text": {
          "$value": "oklch(0.7068 0.1525 270.5)",
          "$type": "color",
          "$description": "Accent as text, icon, focus ring and thin marker (dark)",
          "$extensions": {
            "com.neumorphism.srgb": "#7d99ff"
          }
        },
        "fill": {
          "$value": "oklch(0.6799 0.1633 271.0)",
          "$type": "color",
          "$description": "Accent as a fill: primary CTA, switch, slider, progress, checked marks (dark)",
          "$extensions": {
            "com.neumorphism.srgb": "#748ffc"
          }
        },
        "onFill": {
          "$value": "#0f1420",
          "$type": "color",
          "$description": "Ink on the accent fill (dark)"
        }
      }
    },
    "emerald": {
      "light": {
        "text": {
          "$value": "oklch(0.4731 0.1020 163.2)",
          "$type": "color",
          "$description": "Accent as text, icon, focus ring and thin marker (light)",
          "$extensions": {
            "com.neumorphism.srgb": "#006d4b"
          }
        },
        "fill": {
          "$value": "oklch(0.5207 0.1070 164.6)",
          "$type": "color",
          "$description": "Accent as a fill: primary CTA, switch, slider, progress, checked marks (light)",
          "$extensions": {
            "com.neumorphism.srgb": "#0c7c59"
          }
        },
        "onFill": {
          "$value": "#ffffff",
          "$type": "color",
          "$description": "Ink on the accent fill (light)"
        }
      },
      "dark": {
        "text": {
          "$value": "oklch(0.7926 0.1472 167.9)",
          "$type": "color",
          "$description": "Accent as text, icon, focus ring and thin marker (dark)",
          "$extensions": {
            "com.neumorphism.srgb": "#38d9a9"
          }
        },
        "fill": {
          "$value": "oklch(0.7926 0.1472 167.9)",
          "$type": "color",
          "$description": "Accent as a fill: primary CTA, switch, slider, progress, checked marks (dark)",
          "$extensions": {
            "com.neumorphism.srgb": "#38d9a9"
          }
        },
        "onFill": {
          "$value": "#0a1c16",
          "$type": "color",
          "$description": "Ink on the accent fill (dark)"
        }
      }
    },
    "amber": {
      "light": {
        "text": {
          "$value": "oklch(0.4970 0.1219 55.8)",
          "$type": "color",
          "$description": "Accent as text, icon, focus ring and thin marker (light)",
          "$extensions": {
            "com.neumorphism.srgb": "#954c00"
          }
        },
        "fill": {
          "$value": "oklch(0.5382 0.1278 58.8)",
          "$type": "color",
          "$description": "Accent as a fill: primary CTA, switch, slider, progress, checked marks (light)",
          "$extensions": {
            "com.neumorphism.srgb": "#a35800"
          }
        },
        "onFill": {
          "$value": "#ffffff",
          "$type": "color",
          "$description": "Ink on the accent fill (light)"
        }
      },
      "dark": {
        "text": {
          "$value": "oklch(0.7702 0.1658 71.0)",
          "$type": "color",
          "$description": "Accent as text, icon, focus ring and thin marker (dark)",
          "$extensions": {
            "com.neumorphism.srgb": "#f59f00"
          }
        },
        "fill": {
          "$value": "oklch(0.7702 0.1658 71.0)",
          "$type": "color",
          "$description": "Accent as a fill: primary CTA, switch, slider, progress, checked marks (dark)",
          "$extensions": {
            "com.neumorphism.srgb": "#f59f00"
          }
        },
        "onFill": {
          "$value": "#1c1304",
          "$type": "color",
          "$description": "Ink on the accent fill (dark)"
        }
      }
    }
  },
  "elevation": {
    "sunken": {
      "$value": "inset 3px 3px 6px var(--neu-lo), inset -3px -3px 6px var(--neu-hi-soft), inset 1px 1px 2px var(--neu-lo-soft)",
      "$type": "string",
      "$description": "Recessed well, text input, toggle track, active pressed button"
    },
    "flat": {
      "$value": "none",
      "$type": "string",
      "$description": "Flush surface, primary flat CTA, high-contrast fallback"
    },
    "raisedSm": {
      "$value": "1px 1px 2px -0.5px var(--neu-lo-soft), -1px -1px 2px -0.5px var(--neu-hi-soft), 3px 3px 6px var(--neu-lo-soft), -3px -3px 6px var(--neu-hi-soft)",
      "$type": "string",
      "$description": "Compact controls, segmented active pill, list items"
    },
    "raisedMd": {
      "$value": "1px 1px 2px -0.5px var(--neu-lo-soft), -1px -1px 2px -0.5px var(--neu-hi-soft), 4px 4px 8px var(--neu-lo-soft), -4px -4px 8px var(--neu-hi-soft), 10px 12px 22px -4px var(--neu-lo-wide), -8px -8px 18px -4px var(--neu-hi-wide)",
      "$type": "string",
      "$description": "Standard cards, secondary soft buttons, hardware knobs"
    },
    "raisedLg": {
      "$value": "2px 2px 3px -0.5px var(--neu-lo-soft), 6px 6px 12px var(--neu-lo-soft), -5px -5px 10px var(--neu-hi-soft), 14px 16px 28px -4px var(--neu-lo-wide), -10px -10px 22px -4px var(--neu-hi-wide)",
      "$type": "string",
      "$description": "Hover lift or hero floating panel (use sparingly)"
    }
  },
  "radius": {
    "sm": {
      "$value": "8px",
      "$type": "dimension",
      "$description": "Small badges, segmented pills"
    },
    "md": {
      "$value": "12px",
      "$type": "dimension",
      "$description": "Buttons, inputs, primary CTAs"
    },
    "lg": {
      "$value": "16px",
      "$type": "dimension",
      "$description": "Cards, panels, containers"
    },
    "pill": {
      "$value": "9999px",
      "$type": "dimension",
      "$description": "Toggle switches, circular knobs"
    }
  },
  "spacing": {
    "1": {
      "$value": "4px",
      "$type": "dimension"
    },
    "2": {
      "$value": "8px",
      "$type": "dimension"
    },
    "3": {
      "$value": "12px",
      "$type": "dimension"
    },
    "4": {
      "$value": "16px",
      "$type": "dimension"
    },
    "5": {
      "$value": "20px",
      "$type": "dimension"
    },
    "6": {
      "$value": "24px",
      "$type": "dimension"
    },
    "8": {
      "$value": "32px",
      "$type": "dimension"
    }
  },
  "motion": {
    "fast": {
      "$value": "120ms",
      "$type": "duration",
      "$description": "Pressed/inset transition"
    },
    "normal": {
      "$value": "160ms",
      "$type": "duration",
      "$description": "Hover shadow-layer opacity crossfade"
    },
    "easing": {
      "$value": "cubic-bezier(0.2, 0.8, 0.2, 1)",
      "$type": "cubicBezier",
      "$description": "Tactile spring-damped curve"
    }
  },
  "component": {
    "divider": {
      "groove": {
        "$value": "inset 0 1px 0 var(--neu-lo), inset 0 -1px 0 var(--neu-hi)",
        "$type": "shadow",
        "$description": "2px etched seam: 1px dark shadow line on top + 1px light highlight line below"
      }
    },
    "overlay": {
      "backdrop": {
        "$value": "rgba(20, 24, 31, 0.45)",
        "$type": "color",
        "$description": "Modal backdrop scrim"
      },
      "shadow": {
        "$value": "0 24px 48px -12px rgba(10, 14, 20, 0.35), var(--neu-shadow-raised-lg)",
        "$type": "shadow",
        "$description": "Floating menu elevation (ambient drop + moulded raised-lg)"
      },
      "modalShadow": {
        "$value": "0 24px 48px -12px rgba(10, 14, 20, 0.45)",
        "$type": "shadow",
        "$description": "Modal over the scrim: ambient drop only; the light highlight would read as a glowing edge there"
      }
    },
    "tooltip": {
      "background": {
        "$value": "var(--neu-surface-raised)",
        "$type": "color",
        "$description": "Tooltip: a raised card in the surface colour, like other floating surfaces"
      },
      "text": {
        "$value": "var(--neu-text-primary)",
        "$type": "color",
        "$description": "Tooltip text"
      }
    }
  },
  "depth": {
    "$type": "number",
    "$description": "3D bodies for renderers with real geometry (SPEC.md section 9). Numbers are px at 100 %: heights are the rim of the top face above the surface the part sits on, negative is below it.",
    "light": {
      "direction": {
        "$value": 309,
        "$description": "Where the light comes from, degrees clockwise from the top"
      },
      "height": {
        "$value": 31.35,
        "$description": "Degrees above the horizon: a shadow is 1.64 times the height"
      },
      "penumbra": {
        "$value": 0.42,
        "$description": "Half width of the shadow edge per px of height"
      },
      "contact": {
        "$value": 0.34,
        "$description": "Darkening where two things meet, 0 to 1"
      }
    },
    "motion": {
      "press": {
        "$value": 60,
        "$description": "ms"
      },
      "release": {
        "$value": 160,
        "$description": "ms, motion.easing"
      },
      "pointed": {
        "$value": 120,
        "$description": "ms, motion.easing"
      },
      "change": {
        "$value": 160,
        "$description": "ms, motion.easing"
      }
    },
    "textInWell": {
      "light": {
        "$type": "color",
        "$value": "#353c47",
        "$description": "Secondary text on a sunk floor or in the shadow of a floating panel"
      },
      "dark": {
        "$type": "color",
        "$value": "#9aa3b2",
        "$description": "Same as text.secondary"
      }
    },
    "look": {
      "moulded": {
        "$description": "Default. One skin with dents and bulges",
        "material": {
          "roughness": {
            "$value": 0.45
          },
          "gloss": {
            "$value": 0.3
          }
        },
        "key": {
          "$description": "Soft button",
          "rest": {
            "$value": 6
          },
          "pointed": {
            "$value": 8
          },
          "pressed": {
            "$value": -3
          },
          "on": {
            "$value": -2
          },
          "disabled": {
            "$value": 2
          },
          "radius": {
            "$value": 9
          },
          "edge": {
            "$value": 5
          },
          "dome": {
            "$value": 1
          },
          "fillet": {
            "$value": 4
          },
          "gap": {
            "$value": 0
          },
          "slot": {
            "$value": 0
          },
          "lip": {
            "$value": 0
          }
        },
        "primary": {
          "$description": "Primary action: the only control with a solid accent fill",
          "rest": {
            "$value": 6
          },
          "pointed": {
            "$value": 8
          },
          "pressed": {
            "$value": 1
          },
          "on": {
            "$value": 1
          },
          "disabled": {
            "$value": 2
          },
          "radius": {
            "$value": 9
          },
          "edge": {
            "$value": 5
          },
          "dome": {
            "$value": 1
          },
          "fillet": {
            "$value": 4
          },
          "gap": {
            "$value": 0
          },
          "slot": {
            "$value": 0
          },
          "lip": {
            "$value": 0
          }
        },
        "iconKey": {
          "$description": "Round icon button",
          "rest": {
            "$value": 6
          },
          "pointed": {
            "$value": 8
          },
          "pressed": {
            "$value": -3
          },
          "on": {
            "$value": -2
          },
          "disabled": {
            "$value": 2
          },
          "radius": {
            "$value": 99
          },
          "edge": {
            "$value": 5
          },
          "dome": {
            "$value": 1
          },
          "fillet": {
            "$value": 4
          },
          "gap": {
            "$value": 0
          },
          "slot": {
            "$value": 0
          },
          "lip": {
            "$value": 0
          }
        },
        "knob": {
          "$description": "Slider knob",
          "rest": {
            "$value": 9
          },
          "pointed": {
            "$value": 10
          },
          "pressed": {
            "$value": 9
          },
          "on": {
            "$value": 9
          },
          "disabled": {
            "$value": 4
          },
          "radius": {
            "$value": 6
          },
          "edge": {
            "$value": 6
          },
          "dome": {
            "$value": 1.5
          },
          "fillet": {
            "$value": 0
          },
          "gap": {
            "$value": 0
          },
          "slot": {
            "$value": 0
          },
          "lip": {
            "$value": 0
          }
        },
        "dial": {
          "$description": "Rotary dial",
          "rest": {
            "$value": 14
          },
          "pointed": {
            "$value": 15
          },
          "pressed": {
            "$value": 14
          },
          "on": {
            "$value": 14
          },
          "disabled": {
            "$value": 5
          },
          "radius": {
            "$value": 99
          },
          "edge": {
            "$value": 8
          },
          "dome": {
            "$value": 2
          },
          "fillet": {
            "$value": 4
          },
          "gap": {
            "$value": 0
          },
          "slot": {
            "$value": 0
          },
          "lip": {
            "$value": 0
          }
        },
        "thumb": {
          "$description": "Thumb of a switch or a checked radio, above the surface round its well",
          "rest": {
            "$value": 3
          },
          "pointed": {
            "$value": 3.5
          },
          "pressed": {
            "$value": 3
          },
          "on": {
            "$value": 3
          },
          "disabled": {
            "$value": 1.5
          },
          "radius": {
            "$value": 99
          },
          "edge": {
            "$value": 3
          },
          "dome": {
            "$value": 1
          },
          "fillet": {
            "$value": 0
          },
          "gap": {
            "$value": 0
          },
          "slot": {
            "$value": 0
          },
          "lip": {
            "$value": 0
          }
        },
        "segment": {
          "$description": "Item of a one-of-several strip, above the strip floor",
          "rest": {
            "$value": 0
          },
          "pointed": {
            "$value": 1
          },
          "pressed": {
            "$value": 0.5
          },
          "on": {
            "$value": 3
          },
          "disabled": {
            "$value": 2
          },
          "radius": {
            "$value": 7
          },
          "edge": {
            "$value": 2
          },
          "dome": {
            "$value": 0.5
          },
          "fillet": {
            "$value": 2
          },
          "gap": {
            "$value": 0
          },
          "slot": {
            "$value": 0
          },
          "lip": {
            "$value": 0
          }
        },
        "badge": {
          "$description": "Neutral badge; pressed and on are a chip",
          "rest": {
            "$value": 3
          },
          "pointed": {
            "$value": 4
          },
          "pressed": {
            "$value": -1
          },
          "on": {
            "$value": -1.5
          },
          "disabled": {
            "$value": 1.5
          },
          "radius": {
            "$value": 99
          },
          "edge": {
            "$value": 2
          },
          "dome": {
            "$value": 0.5
          },
          "fillet": {
            "$value": 2
          },
          "gap": {
            "$value": 0
          },
          "slot": {
            "$value": 0
          },
          "lip": {
            "$value": 0
          }
        },
        "alert": {
          "$description": "Alert or callout",
          "rest": {
            "$value": 3
          },
          "pointed": {
            "$value": 3
          },
          "pressed": {
            "$value": 3
          },
          "on": {
            "$value": 3
          },
          "disabled": {
            "$value": 3
          },
          "radius": {
            "$value": 10
          },
          "edge": {
            "$value": 3
          },
          "dome": {
            "$value": 0
          },
          "fillet": {
            "$value": 3
          },
          "gap": {
            "$value": 0
          },
          "slot": {
            "$value": 0
          },
          "lip": {
            "$value": 0
          }
        },
        "row": {
          "$description": "List, table and tab item; the current one is sunk",
          "rest": {
            "$value": 0
          },
          "pointed": {
            "$value": 0
          },
          "pressed": {
            "$value": -1.5
          },
          "on": {
            "$value": -2
          },
          "disabled": {
            "$value": 0
          },
          "radius": {
            "$value": 8
          },
          "edge": {
            "$value": 3
          },
          "dome": {
            "$value": 0
          },
          "fillet": {
            "$value": 2
          },
          "gap": {
            "$value": 0
          },
          "slot": {
            "$value": 0
          },
          "lip": {
            "$value": 0
          }
        },
        "scrollThumb": {
          "$description": "Scrollbar thumb, above the track floor",
          "rest": {
            "$value": 3
          },
          "pointed": {
            "$value": 3.5
          },
          "pressed": {
            "$value": 3
          },
          "on": {
            "$value": 3
          },
          "disabled": {
            "$value": 1.5
          },
          "radius": {
            "$value": 99
          },
          "edge": {
            "$value": 2
          },
          "dome": {
            "$value": 0.5
          },
          "fillet": {
            "$value": 0
          },
          "gap": {
            "$value": 0
          },
          "slot": {
            "$value": 0
          },
          "lip": {
            "$value": 0
          }
        },
        "panel": {
          "$description": "Card or app panel on the canvas",
          "rest": {
            "$value": 10
          },
          "radius": {
            "$value": 16
          },
          "edge": {
            "$value": 8
          }
        },
        "well": {
          "$description": "Grooves, tracks, strips, fields, checkboxes, radios, readouts",
          "floor": {
            "$value": -3
          },
          "lip": {
            "$value": 3
          }
        },
        "shape": {
          "$description": "Corner radius of the wells",
          "field": {
            "$value": 10
          },
          "check": {
            "$value": 6
          },
          "strip": {
            "$value": 10
          },
          "readout": {
            "$value": 10
          },
          "track": {
            "$value": 99
          }
        },
        "fill": {
          "$description": "Accent fill in a slider, progress bar or meter, above the well floor",
          "rest": {
            "$value": 1.5
          }
        },
        "divider": {
          "$description": "Etched seam",
          "floor": {
            "$value": -1.5
          },
          "lip": {
            "$value": 1
          }
        },
        "floating": {
          "$description": "Underside above the surface, and the body of the floating panel",
          "tooltip": {
            "$value": 8
          },
          "menu": {
            "$value": 16
          },
          "dialog": {
            "$value": 32
          },
          "thickness": {
            "$value": 6
          },
          "radius": {
            "$value": 12
          },
          "edge": {
            "$value": 4
          }
        }
      },
      "low": {
        "$description": "Thin and crisp, short shadows",
        "material": {
          "roughness": {
            "$value": 0.6
          },
          "gloss": {
            "$value": 0.15
          }
        },
        "key": {
          "$description": "Soft button",
          "rest": {
            "$value": 3
          },
          "pointed": {
            "$value": 4
          },
          "pressed": {
            "$value": -1.5
          },
          "on": {
            "$value": -1
          },
          "disabled": {
            "$value": 1
          },
          "radius": {
            "$value": 7
          },
          "edge": {
            "$value": 1.5
          },
          "dome": {
            "$value": 0
          },
          "fillet": {
            "$value": 0
          },
          "gap": {
            "$value": 1
          },
          "slot": {
            "$value": 3
          },
          "lip": {
            "$value": 0.5
          }
        },
        "primary": {
          "$description": "Primary action: the only control with a solid accent fill",
          "rest": {
            "$value": 3
          },
          "pointed": {
            "$value": 4
          },
          "pressed": {
            "$value": 0.5
          },
          "on": {
            "$value": 0.5
          },
          "disabled": {
            "$value": 1
          },
          "radius": {
            "$value": 7
          },
          "edge": {
            "$value": 1.5
          },
          "dome": {
            "$value": 0
          },
          "fillet": {
            "$value": 0
          },
          "gap": {
            "$value": 1
          },
          "slot": {
            "$value": 3
          },
          "lip": {
            "$value": 0.5
          }
        },
        "iconKey": {
          "$description": "Round icon button",
          "rest": {
            "$value": 3
          },
          "pointed": {
            "$value": 4
          },
          "pressed": {
            "$value": -1.5
          },
          "on": {
            "$value": -1
          },
          "disabled": {
            "$value": 1
          },
          "radius": {
            "$value": 99
          },
          "edge": {
            "$value": 1.5
          },
          "dome": {
            "$value": 0
          },
          "fillet": {
            "$value": 0
          },
          "gap": {
            "$value": 1
          },
          "slot": {
            "$value": 3
          },
          "lip": {
            "$value": 0.5
          }
        },
        "knob": {
          "$description": "Slider knob",
          "rest": {
            "$value": 5
          },
          "pointed": {
            "$value": 6
          },
          "pressed": {
            "$value": 5
          },
          "on": {
            "$value": 5
          },
          "disabled": {
            "$value": 2.5
          },
          "radius": {
            "$value": 4
          },
          "edge": {
            "$value": 1.5
          },
          "dome": {
            "$value": 0
          },
          "fillet": {
            "$value": 0
          },
          "gap": {
            "$value": 0
          },
          "slot": {
            "$value": 0
          },
          "lip": {
            "$value": 0
          }
        },
        "dial": {
          "$description": "Rotary dial",
          "rest": {
            "$value": 8
          },
          "pointed": {
            "$value": 8.5
          },
          "pressed": {
            "$value": 8
          },
          "on": {
            "$value": 8
          },
          "disabled": {
            "$value": 3
          },
          "radius": {
            "$value": 99
          },
          "edge": {
            "$value": 2
          },
          "dome": {
            "$value": 0
          },
          "fillet": {
            "$value": 0
          },
          "gap": {
            "$value": 0
          },
          "slot": {
            "$value": 0
          },
          "lip": {
            "$value": 0
          }
        },
        "thumb": {
          "$description": "Thumb of a switch or a checked radio, above the surface round its well",
          "rest": {
            "$value": 2
          },
          "pointed": {
            "$value": 2.5
          },
          "pressed": {
            "$value": 2
          },
          "on": {
            "$value": 2
          },
          "disabled": {
            "$value": 1
          },
          "radius": {
            "$value": 99
          },
          "edge": {
            "$value": 1
          },
          "dome": {
            "$value": 0
          },
          "fillet": {
            "$value": 0
          },
          "gap": {
            "$value": 0
          },
          "slot": {
            "$value": 0
          },
          "lip": {
            "$value": 0
          }
        },
        "segment": {
          "$description": "Item of a one-of-several strip, above the strip floor",
          "rest": {
            "$value": 0
          },
          "pointed": {
            "$value": 0.5
          },
          "pressed": {
            "$value": 0.5
          },
          "on": {
            "$value": 2
          },
          "disabled": {
            "$value": 1
          },
          "radius": {
            "$value": 6
          },
          "edge": {
            "$value": 1
          },
          "dome": {
            "$value": 0
          },
          "fillet": {
            "$value": 0
          },
          "gap": {
            "$value": 0
          },
          "slot": {
            "$value": 0
          },
          "lip": {
            "$value": 0
          }
        },
        "badge": {
          "$description": "Neutral badge; pressed and on are a chip",
          "rest": {
            "$value": 2
          },
          "pointed": {
            "$value": 2.5
          },
          "pressed": {
            "$value": -0.5
          },
          "on": {
            "$value": -1
          },
          "disabled": {
            "$value": 1
          },
          "radius": {
            "$value": 99
          },
          "edge": {
            "$value": 1
          },
          "dome": {
            "$value": 0
          },
          "fillet": {
            "$value": 0
          },
          "gap": {
            "$value": 0
          },
          "slot": {
            "$value": 0
          },
          "lip": {
            "$value": 0
          }
        },
        "alert": {
          "$description": "Alert or callout",
          "rest": {
            "$value": 2
          },
          "pointed": {
            "$value": 2
          },
          "pressed": {
            "$value": 2
          },
          "on": {
            "$value": 2
          },
          "disabled": {
            "$value": 2
          },
          "radius": {
            "$value": 8
          },
          "edge": {
            "$value": 1
          },
          "dome": {
            "$value": 0
          },
          "fillet": {
            "$value": 0
          },
          "gap": {
            "$value": 0
          },
          "slot": {
            "$value": 0
          },
          "lip": {
            "$value": 0
          }
        },
        "row": {
          "$description": "List, table and tab item; the current one is sunk",
          "rest": {
            "$value": 0
          },
          "pointed": {
            "$value": 0
          },
          "pressed": {
            "$value": -1
          },
          "on": {
            "$value": -1.5
          },
          "disabled": {
            "$value": 0
          },
          "radius": {
            "$value": 6
          },
          "edge": {
            "$value": 1
          },
          "dome": {
            "$value": 0
          },
          "fillet": {
            "$value": 1
          },
          "gap": {
            "$value": 0
          },
          "slot": {
            "$value": 0
          },
          "lip": {
            "$value": 0
          }
        },
        "scrollThumb": {
          "$description": "Scrollbar thumb, above the track floor",
          "rest": {
            "$value": 2
          },
          "pointed": {
            "$value": 2.5
          },
          "pressed": {
            "$value": 2
          },
          "on": {
            "$value": 2
          },
          "disabled": {
            "$value": 1
          },
          "radius": {
            "$value": 99
          },
          "edge": {
            "$value": 1
          },
          "dome": {
            "$value": 0
          },
          "fillet": {
            "$value": 0
          },
          "gap": {
            "$value": 0
          },
          "slot": {
            "$value": 0
          },
          "lip": {
            "$value": 0
          }
        },
        "panel": {
          "$description": "Card or app panel on the canvas",
          "rest": {
            "$value": 4
          },
          "radius": {
            "$value": 16
          },
          "edge": {
            "$value": 2
          }
        },
        "well": {
          "$description": "Grooves, tracks, strips, fields, checkboxes, radios, readouts",
          "floor": {
            "$value": -2
          },
          "lip": {
            "$value": 1
          }
        },
        "shape": {
          "$description": "Corner radius of the wells",
          "field": {
            "$value": 10
          },
          "check": {
            "$value": 6
          },
          "strip": {
            "$value": 10
          },
          "readout": {
            "$value": 10
          },
          "track": {
            "$value": 99
          }
        },
        "fill": {
          "$description": "Accent fill in a slider, progress bar or meter, above the well floor",
          "rest": {
            "$value": 1
          }
        },
        "divider": {
          "$description": "Etched seam",
          "floor": {
            "$value": -1
          },
          "lip": {
            "$value": 0.5
          }
        },
        "floating": {
          "$description": "Underside above the surface, and the body of the floating panel",
          "tooltip": {
            "$value": 8
          },
          "menu": {
            "$value": 16
          },
          "dialog": {
            "$value": 32
          },
          "thickness": {
            "$value": 6
          },
          "radius": {
            "$value": 12
          },
          "edge": {
            "$value": 2
          }
        }
      }
    }
  }
};
