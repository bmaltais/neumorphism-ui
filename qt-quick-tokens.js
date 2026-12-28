// AUTO-GENERATED FROM tokens.json BY scripts/build.py -- DO NOT EDIT DIRECTLY
// Qt Quick (.pragma library) token table & perceptual Oklab shadow helper.
.pragma library

var VERSION = "1.3.0";

var THEMES = {
  "light": {
    "surface": "#e3e7ed",
    "surfaceRaised": "#eceff3",
    "surfaceSunken": "#e3e7ed",
    "faceHi": "#eceff4",
    "faceLo": "#dbdfe5",
    "hi": "#fcfeff",
    "lo": "#c9cdd2",
    "borderSubtle": "#8cbac4d2",
    "borderControl": "#a9b4c4",
    "borderStrong": "#1f242b",
    "textPrimary": "#1f242b",
    "textSecondary": "#566070",
    "focusRing": "#a93a0a",
    "accent": "#ff6a2b",
    "onAccent": "#1f242b",
    "accentText": "#a93a0a",
    "borderWidth": 1,
    "shadowsEnabled": true,
    "success": "#146034",
    "successSoft": "#24146034",
    "warning": "#744b00",
    "warningSoft": "#29744b00",
    "danger": "#a81f17",
    "dangerSoft": "#21a81f17",
    "info": "#1b5496",
    "infoSoft": "#211b5496",
    "scrollbarSize": 12,
    "scrollbarTrack": "#e3e7ed",
    "scrollbarThumb": "#a3acba",
    "scrollbarThumbHover": "#a93a0a"
  },
  "dark": {
    "surface": "#1f2329",
    "surfaceRaised": "#282c34",
    "surfaceSunken": "#1f2329",
    "faceHi": "#25282d",
    "faceLo": "#1a1e24",
    "hi": "#393c3f",
    "lo": "#0d1116",
    "borderSubtle": "#8c444c58",
    "borderControl": "#4a515e",
    "borderStrong": "#edf0f5",
    "textPrimary": "#eceff4",
    "textSecondary": "#9aa3b2",
    "focusRing": "#ff9a66",
    "accent": "#ff7a3d",
    "onAccent": "#1f2329",
    "accentText": "#ff9a66",
    "borderWidth": 1,
    "shadowsEnabled": true,
    "success": "#5fd08a",
    "successSoft": "#295fd08a",
    "warning": "#f0c14b",
    "warningSoft": "#29f0c14b",
    "danger": "#ff8a7a",
    "dangerSoft": "#29ff8a7a",
    "info": "#7fb6f5",
    "infoSoft": "#297fb6f5",
    "scrollbarSize": 12,
    "scrollbarTrack": "#1f2329",
    "scrollbarThumb": "#59626f",
    "scrollbarThumbHover": "#ff9a66"
  },
  "highContrast": {
    "surface": "#ffffff",
    "surfaceRaised": "#ffffff",
    "surfaceSunken": "#f2f4f7",
    "faceHi": "#ffffff",
    "faceLo": "#ffffff",
    "hi": "transparent",
    "lo": "transparent",
    "borderSubtle": "#475467",
    "borderControl": "#101828",
    "borderStrong": "#000000",
    "textPrimary": "#000000",
    "textSecondary": "#1d2939",
    "focusRing": "#0038ff",
    "accent": "#a93a0a",
    "onAccent": "#ffffff",
    "accentText": "#a93a0a",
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

var COMPONENTS = { backdrop: "#7314181f" };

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
