#!/usr/bin/env node
/** Verify all article cover Pexels URLs return HTTP 200. */
import { BATCH_40_ARTICLES } from '../data/articles/batch-40-content.mjs'

const P = (id) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=800&h=450&fit=crop`

const ids = BATCH_40_ARTICLES.map((a) => a.cover.pexelsId)
const dupes = ids.filter((id, i) => ids.indexOf(id) !== i)
if (dupes.length) {
  console.error('Duplicate Pexels IDs:', [...new Set(dupes)])
  process.exit(1)
}

let failed = 0
for (const article of BATCH_40_ARTICLES) {
  const url = P(article.cover.pexelsId)
  try {
    const res = await fetch(url, { method: 'HEAD', redirect: 'follow' })
    const ok = res.ok || res.status === 405
    if (!ok) {
      const getRes = await fetch(url, { redirect: 'follow' })
      if (!getRes.ok) {
        console.error(`FAIL ${article.slug} (${article.cover.pexelsId}): ${getRes.status}`)
        failed++
        continue
      }
    }
    console.log(`OK   ${article.slug}`)
  } catch (err) {
    console.error(`ERR  ${article.slug}:`, err.message)
    failed++
  }
}

console.log(`\n${BATCH_40_ARTICLES.length - failed}/${BATCH_40_ARTICLES.length} covers verified`)
process.exit(failed ? 1 : 0)
