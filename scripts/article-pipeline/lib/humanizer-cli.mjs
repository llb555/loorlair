import fs from 'fs/promises'
import path from 'path'
import os from 'os'

const HUMANIZER_PATHS = [
  path.join(os.homedir(), '.claude/skills/humanizer/SKILL.md'),
  path.join(process.cwd(), '.claude/skills/humanizer/SKILL.md'),
]

async function loadHumanizerSkill() {
  for (const p of HUMANIZER_PATHS) {
    try {
      return await fs.readFile(p, 'utf8')
    } catch {
      /* try next */
    }
  }
  return null
}

/**
 * Humanize article JSON via Anthropic API when ANTHROPIC_API_KEY is set.
 * @param {object} article
 */
export async function humanizeArticle(article) {
  const apiKey = process.env.ANTHROPIC_API_KEY
  if (!apiKey) {
    return { article, humanized: false, reason: 'ANTHROPIC_API_KEY not set — run humanizer in Cursor manually' }
  }

  const skill = await loadHumanizerSkill()
  const system = skill
    ? `${skill}\n\nReturn ONLY valid JSON for the article object. Keep slug, dates, category, featured, cover unchanged. Humanize title, excerpt, all section headings and paragraphs.`
    : 'Humanize the article text to sound natural. Return ONLY valid JSON.'

  const res = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01',
    },
    body: JSON.stringify({
      model: process.env.ANTHROPIC_MODEL || 'claude-sonnet-4-20250514',
      max_tokens: 8192,
      system,
      messages: [
        {
          role: 'user',
          content: `Humanize this article JSON:\n\n${JSON.stringify(article, null, 2)}`,
        },
      ],
    }),
  })

  if (!res.ok) {
    const err = await res.text()
    throw new Error(`Anthropic API error: ${res.status} ${err}`)
  }

  const data = await res.json()
  const text = data.content?.find((c) => c.type === 'text')?.text || ''
  const jsonMatch = text.match(/\{[\s\S]*\}/)
  if (!jsonMatch) throw new Error('Humanizer response did not contain JSON')

  const humanized = JSON.parse(jsonMatch[0])
  return { article: { ...article, ...humanized, slug: article.slug, cover: article.cover }, humanized: true }
}
