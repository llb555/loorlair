/**
 * Helpers for article body text, reading time, and structured sections.
 */

/** @param {object} article */
export function articleSections(article) {
  if (!article) return []
  if (article.sections?.length) return article.sections
  if (article.paragraphs?.length) {
    return [{ heading: '', paragraphs: article.paragraphs }]
  }
  return []
}

/** @param {object} article */
export function articlePlainText(article) {
  const chunks = []
  if (article?.excerpt) chunks.push(article.excerpt)
  for (const section of articleSections(article)) {
    if (section.heading) chunks.push(section.heading)
    for (const p of section.paragraphs || []) chunks.push(p)
    for (const item of section.list || []) chunks.push(item)
  }
  return chunks.join(' ')
}

/** @param {object} article */
export function articleWordCount(article) {
  const text = articlePlainText(article)
  if (!text.trim()) return 0
  return text.trim().split(/\s+/).length
}

/** @param {object} article */
export function articleReadingMinutes(article) {
  const words = articleWordCount(article)
  return Math.max(1, Math.ceil(words / 200))
}

/** @param {string} heading */
export function slugifyHeading(heading) {
  return String(heading)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

/**
 * Table of contents entries for sections with headings.
 * @param {object} article
 * @returns {{ id: string, label: string, index: number }[]}
 */
export function articleTableOfContents(article) {
  const sections = articleSections(article)
  const items = []
  for (let i = 0; i < sections.length; i++) {
    const heading = sections[i].heading?.trim()
    if (!heading) continue
    const base = slugifyHeading(heading) || `section-${i}`
    let id = base
    let n = 2
    while (items.some((item) => item.id === id)) {
      id = `${base}-${n}`
      n += 1
    }
    items.push({ id, label: heading, index: i })
  }
  return items
}
