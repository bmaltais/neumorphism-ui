// AUTO-GENERATED FROM tokens.json BY scripts/build.py -- DO NOT EDIT DIRECTLY
// Enables index.html to render live token tables both on GitHub Pages and offline via file://
window.NEU_TOKENS = {
  "$schema": "https://tr.designtokens.org/format/",
  "$description": "Neumorphism UI Standard \u2014 W3C Design Tokens single source of truth. Run `python3 scripts/build.py` to regenerate tokens.css, qt-quick-tokens.js, and tokens-data.js.",
  "meta": {
    "version": {
      "$value": "1.0.0",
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
          "$value": "oklch(0.92 0.015 260)",
          "$type": "color",
          "$description": "Primary neutral mid-light canvas surface (sRGB fallback #e0e5ec)",
          "$extensions": {
            "com.neumorphism.srgb": "#e0e5ec",
            "com.neumorphism.oklch": {
              "l": 0.92,
              "c": 0.015,
              "h": 260
            }
          }
        },
        "sunken": {
          "$value": "oklch(0.895 0.015 260)",
          "$type": "color",
          "$description": "Recessed well / input background (sRGB fallback #d6dce5)",
          "$extensions": {
            "com.neumorphism.srgb": "#d6dce5"
          }
        },
        "raised": {
          "$value": "oklch(0.92 0.015 260)",
          "$type": "color",
          "$description": "Extruded control base \u2014 must match parent canvas surface",
          "$extensions": {
            "com.neumorphism.srgb": "#e0e5ec"
          }
        },
        "faceHi": {
          "$value": "oklch(0.945 0.012 260)",
          "$type": "color",
          "$description": "Convex top-left face gradient stop (+0.025 L, 80% chroma)",
          "$extensions": {
            "com.neumorphism.srgb": "#eaf0f7"
          }
        },
        "faceLo": {
          "$value": "oklch(0.895 0.015 260)",
          "$type": "color",
          "$description": "Convex bottom-right face gradient stop (-0.025 L)",
          "$extensions": {
            "com.neumorphism.srgb": "#d6dce5"
          }
        }
      },
      "shadow": {
        "hi": {
          "$value": "oklch(0.97 0.008 260)",
          "$type": "color",
          "$description": "Top-left highlight shadow (+0.05 L, 55% chroma taper)",
          "$extensions": {
            "com.neumorphism.srgb": "#f5f8fc"
          }
        },
        "lo": {
          "$value": "oklch(0.84 0.0135 260)",
          "$type": "color",
          "$description": "Bottom-right dark shadow (-0.08 L, 90% chroma)",
          "$extensions": {
            "com.neumorphism.srgb": "#c2cad6"
          }
        },
        "rim": {
          "$value": "oklch(0.99 0.006 260)",
          "$type": "color",
          "$description": "1px top inner specular bevel (+0.07 L, 40% chroma)",
          "$extensions": {
            "com.neumorphism.srgb": "#fcfdff"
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
          "$value": 0.05,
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
        },
        "dlRim": {
          "$value": 0.07,
          "$type": "number",
          "$description": "OKLCH lightness delta for top inner rim"
        }
      },
      "border": {
        "subtle": {
          "$value": "oklch(0.83 0.015 260 / 0.55)",
          "$type": "color",
          "$description": "Whisper-soft hairline divider for flat reading surfaces (preserves moulded aesthetic)",
          "$extensions": {
            "com.neumorphism.srgb": "rgba(186, 196, 210, 0.55)"
          }
        },
        "control": {
          "$value": "oklch(0.76 0.015 260 / 0.45)",
          "$type": "color",
          "$description": "Soft translucent edge on interactive controls at rest (never a harsh black outline; High-Contrast mode upgrades to 2px solid)",
          "$extensions": {
            "com.neumorphism.srgb": "rgba(164, 175, 192, 0.45)"
          }
        },
        "strong": {
          "$value": "oklch(0.25 0.015 260)",
          "$type": "color",
          "$description": "Pressed / active / high-emphasis control border",
          "$extensions": {
            "com.neumorphism.srgb": "#1f242b"
          }
        }
      },
      "text": {
        "primary": {
          "$value": "oklch(0.25 0.015 260)",
          "$type": "color",
          "$description": "Primary body and label text (>= 10:1 on light surface)",
          "$extensions": {
            "com.neumorphism.srgb": "#1f242b"
          }
        },
        "secondary": {
          "$value": "oklch(0.45 0.015 260)",
          "$type": "color",
          "$description": "Secondary metadata and helper text (>= 5.2:1 on light surface)",
          "$extensions": {
            "com.neumorphism.srgb": "#525a66"
          }
        },
        "disabled": {
          "$value": "oklch(0.60 0.012 260)",
          "$type": "color",
          "$description": "Disabled control text (paired with 0.55 opacity and not-allowed cursor)",
          "$extensions": {
            "com.neumorphism.srgb": "#7d8590"
          }
        }
      },
      "focus": {
        "ring": {
          "$value": "oklch(0.55 0.19 42)",
          "$type": "color",
          "$description": "3px :focus-visible outline color (>= 4.5:1 against light surface)",
          "$extensions": {
            "com.neumorphism.srgb": "#d9480f"
          }
        }
      }
    },
    "dark": {
      "surface": {
        "base": {
          "$value": "oklch(0.28 0.015 260)",
          "$type": "color",
          "$description": "Primary dark mid-tone canvas surface (sRGB fallback #242930 \u2014 never pure black)",
          "$extensions": {
            "com.neumorphism.srgb": "#242930",
            "com.neumorphism.oklch": {
              "l": 0.28,
              "c": 0.015,
              "h": 260
            }
          }
        },
        "sunken": {
          "$value": "oklch(0.23 0.015 260)",
          "$type": "color",
          "$description": "Recessed well / input background (sRGB fallback #1b1f25)",
          "$extensions": {
            "com.neumorphism.srgb": "#1b1f25"
          }
        },
        "raised": {
          "$value": "oklch(0.28 0.015 260)",
          "$type": "color",
          "$description": "Extruded control base matching dark canvas",
          "$extensions": {
            "com.neumorphism.srgb": "#242930"
          }
        },
        "faceHi": {
          "$value": "oklch(0.30 0.012 260)",
          "$type": "color",
          "$description": "Convex top-left face gradient stop (+0.02 L, 80% chroma)",
          "$extensions": {
            "com.neumorphism.srgb": "#2a3038"
          }
        },
        "faceLo": {
          "$value": "oklch(0.26 0.015 260)",
          "$type": "color",
          "$description": "Convex bottom-right face gradient stop (-0.02 L)",
          "$extensions": {
            "com.neumorphism.srgb": "#1e2329"
          }
        }
      },
      "shadow": {
        "hi": {
          "$value": "oklch(0.38 0.008 260)",
          "$type": "color",
          "$description": "Top-left highlight (+0.10 L, 55% chroma taper)",
          "$extensions": {
            "com.neumorphism.srgb": "#3d444f"
          }
        },
        "lo": {
          "$value": "oklch(0.20 0.0135 260)",
          "$type": "color",
          "$description": "Bottom-right dark shadow (-0.08 L, clamped above black)",
          "$extensions": {
            "com.neumorphism.srgb": "#13161b"
          }
        },
        "rim": {
          "$value": "oklch(0.50 0.006 260)",
          "$type": "color",
          "$description": "Primary dark-mode top specular rim (+0.22 L, 40% chroma)",
          "$extensions": {
            "com.neumorphism.srgb": "#616873"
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
        },
        "dlRim": {
          "$value": 0.22,
          "$type": "number",
          "$description": "OKLCH lightness delta for dark top specular rim"
        }
      },
      "border": {
        "subtle": {
          "$value": "oklch(0.36 0.015 260 / 0.55)",
          "$type": "color",
          "$description": "Whisper-soft dark hairline divider for flat surfaces",
          "$extensions": {
            "com.neumorphism.srgb": "rgba(68, 76, 88, 0.55)"
          }
        },
        "control": {
          "$value": "oklch(0.46 0.015 260 / 0.45)",
          "$type": "color",
          "$description": "Soft translucent rim on dark interactive controls at rest (High-Contrast mode upgrades to 2px solid)",
          "$extensions": {
            "com.neumorphism.srgb": "rgba(96, 106, 120, 0.45)"
          }
        },
        "strong": {
          "$value": "oklch(0.95 0.01 260)",
          "$type": "color",
          "$description": "Pressed / active dark control border",
          "$extensions": {
            "com.neumorphism.srgb": "#edf0f5"
          }
        }
      },
      "text": {
        "primary": {
          "$value": "oklch(0.95 0.01 260)",
          "$type": "color",
          "$description": "Primary dark-mode text (>= 12:1 on #242930)",
          "$extensions": {
            "com.neumorphism.srgb": "#edf0f5"
          }
        },
        "secondary": {
          "$value": "oklch(0.76 0.012 260)",
          "$type": "color",
          "$description": "Secondary dark-mode text (>= 5.6:1 on #242930)",
          "$extensions": {
            "com.neumorphism.srgb": "#aeb6c2"
          }
        },
        "disabled": {
          "$value": "oklch(0.55 0.01 260)",
          "$type": "color",
          "$description": "Disabled dark-mode text",
          "$extensions": {
            "com.neumorphism.srgb": "#6e7682"
          }
        }
      },
      "focus": {
        "ring": {
          "$value": "oklch(0.76 0.16 50)",
          "$type": "color",
          "$description": "3px :focus-visible outline color in dark mode",
          "$extensions": {
            "com.neumorphism.srgb": "#ff944d"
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
          "$description": "High-contrast 3px focus ring"
        }
      }
    }
  },
  "accent": {
    "orange": {
      "light": {
        "$value": "oklch(0.55 0.19 42)",
        "$type": "color",
        "$description": "Primary CTA & active indicator \u2014 hardware orange (light)",
        "$extensions": {
          "com.neumorphism.srgb": "#d9480f"
        }
      },
      "dark": {
        "$value": "oklch(0.73 0.17 48)",
        "$type": "color",
        "$description": "Primary CTA & active indicator \u2014 hardware orange (dark)",
        "$extensions": {
          "com.neumorphism.srgb": "#ff8533"
        }
      },
      "onLight": {
        "$value": "#ffffff",
        "$type": "color",
        "$description": "Text on light orange CTA (>= 4.6:1)"
      },
      "onDark": {
        "$value": "#18120c",
        "$type": "color",
        "$description": "Text on dark orange CTA (>= 8.4:1)"
      }
    },
    "indigo": {
      "light": {
        "$value": "oklch(0.45 0.18 265)",
        "$type": "color",
        "$description": "Primary CTA & active indicator (light)",
        "$extensions": {
          "com.neumorphism.srgb": "#3b5bdb"
        }
      },
      "dark": {
        "$value": "oklch(0.68 0.16 265)",
        "$type": "color",
        "$description": "Primary CTA & active indicator (dark)",
        "$extensions": {
          "com.neumorphism.srgb": "#748ffc"
        }
      },
      "onLight": {
        "$value": "#ffffff",
        "$type": "color",
        "$description": "Text on light indigo CTA (>= 6.2:1)"
      },
      "onDark": {
        "$value": "#0f1420",
        "$type": "color",
        "$description": "Text on dark indigo CTA (>= 6.5:1)"
      }
    },
    "emerald": {
      "light": {
        "$value": "oklch(0.46 0.14 160)",
        "$type": "color",
        "$description": "Primary CTA & active indicator (light)",
        "$extensions": {
          "com.neumorphism.srgb": "#0c7c59"
        }
      },
      "dark": {
        "$value": "oklch(0.72 0.14 160)",
        "$type": "color",
        "$description": "Primary CTA & active indicator (dark)",
        "$extensions": {
          "com.neumorphism.srgb": "#38d9a9"
        }
      },
      "onLight": {
        "$value": "#ffffff",
        "$type": "color",
        "$description": "Text on light emerald CTA (>= 5.2:1)"
      },
      "onDark": {
        "$value": "#0a1c16",
        "$type": "color",
        "$description": "Text on dark emerald CTA (>= 9.5:1)"
      }
    },
    "amber": {
      "light": {
        "$value": "oklch(0.50 0.15 65)",
        "$type": "color",
        "$description": "Primary CTA & active indicator (light)",
        "$extensions": {
          "com.neumorphism.srgb": "#a35800"
        }
      },
      "dark": {
        "$value": "oklch(0.76 0.15 70)",
        "$type": "color",
        "$description": "Primary CTA & active indicator (dark)",
        "$extensions": {
          "com.neumorphism.srgb": "#f59f00"
        }
      },
      "onLight": {
        "$value": "#ffffff",
        "$type": "color",
        "$description": "Text on light amber CTA (>= 5.1:1)"
      },
      "onDark": {
        "$value": "#1c1304",
        "$type": "color",
        "$description": "Text on dark amber CTA (>= 9.2:1)"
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
      "$value": "inset 0 1px 0 0 var(--neu-rim), 1px 1px 2px -0.5px var(--neu-lo-soft), -1px -1px 2px -0.5px var(--neu-hi-soft), 3px 3px 6px var(--neu-lo-soft), -3px -3px 6px var(--neu-hi-soft)",
      "$type": "string",
      "$description": "Compact controls, segmented active pill, list items"
    },
    "raisedMd": {
      "$value": "inset 0 1px 0 0 var(--neu-rim), 1px 1px 2px -0.5px var(--neu-lo-soft), -1px -1px 2px -0.5px var(--neu-hi-soft), 4px 4px 8px var(--neu-lo-soft), -4px -4px 8px var(--neu-hi-soft), 10px 12px 22px -4px var(--neu-lo-wide), -8px -8px 18px -4px var(--neu-hi-wide)",
      "$type": "string",
      "$description": "Standard cards, secondary soft buttons, hardware knobs"
    },
    "raisedLg": {
      "$value": "inset 0 1px 0 0 var(--neu-rim), 2px 2px 3px -0.5px var(--neu-lo-soft), 6px 6px 12px var(--neu-lo-soft), -5px -5px 10px var(--neu-hi-soft), 14px 16px 28px -4px var(--neu-lo-wide), -10px -10px 22px -4px var(--neu-hi-wide)",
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
  }
};
