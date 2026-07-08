const GENERIC_DESC_MARKERS = [
  'Jumping into',
  'felt fresh-it',
  'every level threw something different',
  'Playing ',
  ' was a nice surprise',
  'I gave ',
  ' a shot and it turned out',
  "<h3 class='mb-3'>Description</h3>",
  'Dive into ',
  ' a Shooting game where every session feels fresh',
]

export function isTemplateGameDesc(desc) {
  if (!desc || typeof desc !== 'string') return true
  return GENERIC_DESC_MARKERS.some((marker) => desc.includes(marker))
}
