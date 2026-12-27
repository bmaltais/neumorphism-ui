// AUTO-GENERATED FROM tokens.json BY scripts/build.py -- DO NOT EDIT DIRECTLY
// Qt Quick (.pragma library) token table & perceptual Oklab shadow helper.
.pragma library

var VERSION = "1.1.0";

var THEMES = {
  "light": {
    "surface": "#e0e5ec",
    "surfaceSunken": "#d6dce5",
    "faceHi": "#eaf0f7",
    "faceLo": "#d6dce5",
    "hi": "#f5f8fc",
    "lo": "#c2cad6",
    "rim": "#fcfdff",
    "borderSubtle": "rgba(186, 196, 210, 0.55)",
    "borderControl": "rgba(164, 175, 192, 0.45)",
    "borderStrong": "#1f242b",
    "textPrimary": "#1f242b",
    "textSecondary": "#525a66",
    "focusRing": "#d9480f",
    "accent": "#d9480f",
    "onAccent": "#ffffff",
    "borderWidth": 1,
    "shadowsEnabled": true,
    "success": "#146034",
    "successSoft": "rgba(20, 96, 52, 0.14)",
    "warning": "#744b00",
    "warningSoft": "rgba(116, 75, 0, 0.16)",
    "danger": "#a81f17",
    "dangerSoft": "rgba(168, 31, 23, 0.13)",
    "info": "#1b5496",
    "infoSoft": "rgba(27, 84, 150, 0.13)",
    "scrollbarSize": 12,
    "scrollbarTrack": "#d6dce5",
    "scrollbarThumb": "#a3acba",
    "scrollbarThumbHover": "#d9480f"
  },
  "dark": {
    "surface": "#242930",
    "surfaceSunken": "#1b1f25",
    "faceHi": "#2a3038",
    "faceLo": "#1e2329",
    "hi": "#3d444f",
    "lo": "#13161b",
    "rim": "#616873",
    "borderSubtle": "rgba(68, 76, 88, 0.55)",
    "borderControl": "rgba(96, 106, 120, 0.45)",
    "borderStrong": "#edf0f5",
    "textPrimary": "#edf0f5",
    "textSecondary": "#aeb6c2",
    "focusRing": "#ff944d",
    "accent": "#ff8533",
    "onAccent": "#18120c",
    "borderWidth": 1,
    "shadowsEnabled": true,
    "success": "#5fd08a",
    "successSoft": "rgba(95, 208, 138, 0.16)",
    "warning": "#f0c14b",
    "warningSoft": "rgba(240, 193, 75, 0.16)",
    "danger": "#ff8a7a",
    "dangerSoft": "rgba(255, 138, 122, 0.16)",
    "info": "#7fb6f5",
    "infoSoft": "rgba(127, 182, 245, 0.16)",
    "scrollbarSize": 12,
    "scrollbarTrack": "#1b1f25",
    "scrollbarThumb": "#59626f",
    "scrollbarThumbHover": "#ff8533"
  },
  "highContrast": {
    "surface": "#ffffff",
    "surfaceSunken": "#f2f4f7",
    "faceHi": "#ffffff",
    "faceLo": "#ffffff",
    "hi": "transparent",
    "lo": "transparent",
    "rim": "transparent",
    "borderSubtle": "#475467",
    "borderControl": "#101828",
    "borderStrong": "#000000",
    "textPrimary": "#000000",
    "textSecondary": "#1d2939",
    "focusRing": "#0038ff",
    "accent": "#d9480f",
    "onAccent": "#ffffff",
    "borderWidth": 2,
    "shadowsEnabled": false,
    "success": "#0b5d2e",
    "successSoft": "#ffffff",
    "warning": "#6b4400",
    "warningSoft": "#ffffff",
    "danger": "#9b1c14",
    "dangerSoft": "#ffffff",
    "info": "#003a8c",
    "infoSoft": "#ffffff",
    "scrollbarSize": 14,
    "scrollbarTrack": "#f2f4f7",
    "scrollbarThumb": "#101828",
    "scrollbarThumbHover": "#000000"
  }
};

var RADIUS = { sm: 8, md: 12, lg: 16, pill: 9999 };
var MOTION = { fast: 120, normal: 160 };

var COMPONENTS = { backdrop: "rgba(20, 24, 31, 0.45)", tooltipBackground: "#1f242b", tooltipText: "#f5f8fc" };

function _srgbToLinear(c) { return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); }
function _linearToSrgb(c) { var x = Math.max(0, Math.min(1, c)); return x <= 0.0031308 ? 12.92 * x : 1.055 * Math.pow(x, 1 / 2.4) - 0.055; }

// Perceptual Oklab lightness shift helper (replaces HSV Qt.lighter()/Color.lighter())
function shiftOklab(hex, deltaL, chromaScale) {
  var r = _srgbToLinear(parseInt(hex.slice(1, 3), 16) / 255);
  var g = _srgbToLinear(parseInt(hex.slice(3, 5), 16) / 255);
  var b = _srgbToLinear(parseInt(hex.slice(5, 7), 16) / 255);
  var l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  var m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  var s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  var L = Math.max(0, Math.min(1, 0.2104542553 * l + 0.7936177850 * m - 0.0040720468 * s + deltaL));
  var a = (1.9779984951 * l - 2.4285922050 * m + 0.4505937099 * s) * chromaScale;
  var bk = (0.0259040371 * l + 0.7827717662 * m - 0.8086757660 * s) * chromaScale;
  var l2 = L + 0.3963377774 * a + 0.2158037573 * bk;
  var m2 = L - 0.1055613458 * a - 0.0638541728 * bk;
  var s2 = L - 0.0894841775 * a - 1.2914855480 * bk;
  var l3 = l2 * l2 * l2, m3 = m2 * m2 * m2, s3 = s2 * s2 * s2;
  var ro = Math.round(_linearToSrgb( 4.0767416621 * l3 - 3.3077115913 * m3 + 0.2309699292 * s3) * 255);
  var go = Math.round(_linearToSrgb(-1.2684380046 * l3 + 2.6097574011 * m3 - 0.3413193965 * s3) * 255);
  var bo = Math.round(_linearToSrgb(-0.0041960863 * l3 - 0.7034186147 * m3 + 1.7076147010 * s3) * 255);
  function h2(n) { var x = Math.max(0, Math.min(255, n)).toString(16); return x.length < 2 ? '0' + x : x; }
  return '#' + h2(ro) + h2(go) + h2(bo);
}

function theme(name) { return THEMES[name] || THEMES.light; }
