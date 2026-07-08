/** Must match `--bg-elevated` in src/styles/global.css */
export const NAV_BAR_BG = '#000000'

export function parseHex(hex) {
  const h = hex.replace('#', '')
  return {
    r: parseInt(h.slice(0, 2), 16),
    g: parseInt(h.slice(2, 4), 16),
    b: parseInt(h.slice(4, 6), 16),
  }
}

/** White “llgame” wordmark */
export function isWordmark(r, g, b) {
  const min = Math.min(r, g, b)
  return min > 175 && Math.max(r, g, b) - min < 40
}

/**
 * Pixel gamepad strokes / fills — excludes dark teal atmosphere (r≈0–40, g≈50–90).
 */
export function isGamepadPixel(r, g, b) {
  const bright = (r + g + b) / 3
  const sat = Math.max(r, g, b) - Math.min(r, g, b)
  if (bright < 58) return false
  if (sat < 28) return false
  // Dark plate / glow haze
  if (r < 48 && g < 100 && b < 105 && bright < 95) return false
  // Cyan gradient strokes
  if (g >= 95 && b >= 85 && b >= r + 10) return true
  if (b >= 115 && g >= 70 && sat >= 40) return true
  return false
}

export function isLogoPixel(r, g, b) {
  return isWordmark(r, g, b) || isGamepadPixel(r, g, b)
}

/** @deprecated flat fill — use transparent extract instead */
export function isSourcePlateBackground(r, g, b) {
  return !isLogoPixel(r, g, b)
}

export function isForeground(r, g, b) {
  return isLogoPixel(r, g, b)
}
