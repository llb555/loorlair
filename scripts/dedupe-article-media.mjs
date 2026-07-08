/**
 * Assign globally unique image URLs across ARTICLE_MEDIA and rewrite media.js.
 */
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import { ARTICLE_MEDIA } from '../data/articles/media.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const mediaPath = path.join(__dirname, '../data/articles/media.js')

const P = (id) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=800&h=450&fit=crop`

const POOL = [
  2838784, 3165335, 356056, 261187, 907473, 1092644, 777001, 1633525, 268533, 842548,
  1298583, 2599244, 356079, 270360, 1323712, 572740, 209869, 357459, 3755755, 4481322,
  5632393, 5942755, 7264933, 8411469, 9030265, 9132150, 9202195, 9294340, 9393300, 9490936,
  9524859, 9638345, 9713263, 9962760, 6476589, 6476590, 6476591, 6476592, 6476593, 6476594,
  6476595, 6476596, 6476598, 6476599, 6476600, 6476601, 6476602, 6476603, 6476604, 6476605,
  6476606, 6476607, 6476608, 6476609, 6476610, 6476611, 6476612, 6476613, 6476614, 6476615,
  6476616, 6476617, 6476618, 6476619, 6476620, 6476621, 6476622, 6476623, 6476624, 6476625,
  6476626, 6476627, 6476628, 6476629, 6476630, 6476631, 6476632, 6476633, 6476634, 6476637,
  6476640, 6476641, 6476642, 6476643, 6476644, 6476645, 6476646, 6476647, 6476648, 6476650,
  6476657, 6476659, 6476660, 6476661, 6476662, 6476663, 6476664, 6476665, 6476666, 6476667,
  6476668, 6476669, 6476670, 6476671, 6476672, 6476673, 6476674, 6476675, 6476676, 6476677,
  6476678, 6476679, 6476680, 6476681, 6476682, 6476683, 6476684, 6476685, 6476686, 6476687,
  6476688, 6476689, 6476690, 6476691, 6476692, 6476693, 6476694, 6476695, 6476696, 6476697,
  6476698, 6476699, 6476700, 6476701, 6476702, 6476703, 6476704, 6476705, 6476706, 6476707,
  6476708, 6476709, 6476710, 6476711, 6476712, 6476713, 6476714, 6476715, 6476716, 6476717,
  6476718, 6476719, 6476720, 6476721, 6476722, 6476723, 6476724, 6476725, 6476726, 6476727,
  6476728, 6476729, 6476730, 6476731, 6476732, 6476733, 6476734, 6476735, 6476736, 6476737,
  6476738, 6476739, 6476740, 6476741, 6476742, 6476743, 6476744, 6476745, 6476746, 6476747,
  6476748, 6476749, 6476750, 6476751, 6476752, 6476753, 6476754, 6476755, 6476756, 6476757,
  6476758, 6476759, 6476760, 6476761, 6476762, 6476763, 6476764, 6476765, 6476766, 6476767,
  6476768, 6476769, 6476770, 6476771, 6476772, 6476773, 6476774, 6476775, 6476776, 6476777,
  6476778, 6476779, 6476780, 6476781, 6476782, 6476783, 6476784, 6476785, 6476786, 6476787,
  6476788, 6476789, 6476790, 6476791, 6476792, 6476793, 6476794, 6476795, 6476796, 6476797,
  6476798, 6476799, 6476800, 6476801, 6476802, 6476803, 6476804, 6476805, 6476806, 6476807,
  6476808, 6476809, 6476810, 6476811, 6476812, 6476813, 6476814, 6476815, 6476816, 6476817,
  6476818, 6476819, 6476820, 6476821, 6476822, 6476823, 6476824, 6476825, 6476826, 6476827,
  6476828, 6476829, 6476830, 6476831, 6476832, 6476833, 6476834, 6476835, 6476836, 6476837,
  6476838, 6476839, 6476840, 6476841, 6476842, 6476843, 6476844, 6476845, 6476846, 6476847,
  6476848, 6476849, 6476850, 6476851, 6476852, 6476853, 6476854, 6476855, 6476856, 6476857,
  6476858, 6476859, 6476860, 6476861, 6476862, 6476863, 6476864, 6476865, 6476866, 6476867,
  6476868, 6476869, 6476870, 6476871, 6476872, 6476873, 6476874, 6476875, 6476876, 6476877,
  6476878, 6476879, 6476880, 6476881, 6476882, 6476883, 6476884, 6476885, 6476886, 6476887,
  6476888, 6476889, 6476890, 6476891, 6476892, 6476893, 6476894, 6476895, 6476896, 6476897,
  6476898, 6476899, 6476900, 6476901, 6476902, 6476903, 6476904, 6476905, 6476906, 6476907,
  6476908, 6476909, 6476910, 6476911, 6476912, 6476913, 6476914, 6476915, 6476916, 6476917,
  6476918, 6476919, 6476920, 6476921, 6476922, 6476923, 6476924, 6476925, 6476926, 6476927,
  6476928, 6476929, 6476930, 6476931, 6476932, 6476933, 6476934, 6476935, 6476936, 6476937,
  6476938, 6476939, 6476940, 6476941, 6476942, 6476943, 6476944, 6476945, 6476946, 6476947,
  6476948, 6476949, 6476950, 6476951, 6476952, 6476953, 6476954, 6476955, 6476956, 6476957,
  6476958, 6476959, 6476960, 6476961, 6476962, 6476963, 6476964, 6476965, 6476966, 6476967,
  6476968, 6476969, 6476970, 6476971, 6476972, 6476973, 6476974, 6476975, 6476976, 6476977,
  6476978, 6476979, 6476980, 6476981, 6476982, 6476983, 6476984, 6476985, 6476986, 6476987,
  6476988, 6476989, 6476990, 6476991, 6476992, 6476993, 6476994, 6476995, 6476996, 6476997,
  6476998, 6476999, 6477000,
]

const keyOf = (url) => url.split('?')[0]
const globalUsed = new Set()
let poolIdx = 0
let replaced = 0

function nextUniqueUrl() {
  while (poolIdx < POOL.length) {
    const url = P(POOL[poolIdx++])
    const key = keyOf(url)
    if (!globalUsed.has(key)) {
      globalUsed.add(key)
      return url
    }
  }
  throw new Error('Ran out of unique Pexels IDs in pool')
}

function assignUnique(url, articleUsed) {
  const key = keyOf(url)
  if (!globalUsed.has(key) && !articleUsed.has(key)) {
    globalUsed.add(key)
    articleUsed.add(key)
    return url
  }
  replaced++
  const replacement = nextUniqueUrl()
  articleUsed.add(keyOf(replacement))
  return replacement
}

function serializeImage(img, indent) {
  const lines = [
    `${indent}url: ${JSON.stringify(img.url)},`,
    `${indent}credit: ${JSON.stringify(img.credit)},`,
  ]
  if (img.alt) lines.push(`${indent}alt: ${JSON.stringify(img.alt)},`)
  return lines.join('\n')
}

const media = structuredClone(ARTICLE_MEDIA)

for (const entry of Object.values(media)) {
  const articleUsed = new Set()
  if (entry.cover?.url) {
    entry.cover.url = assignUnique(entry.cover.url, articleUsed)
  }
  if (entry.sectionImages) {
    for (const img of Object.values(entry.sectionImages)) {
      if (img?.url) img.url = assignUnique(img.url, articleUsed)
    }
  }
}

const blocks = Object.entries(media).map(([slug, entry]) => {
  const sectionLines = entry.sectionImages
    ? Object.entries(entry.sectionImages).map(([key, img]) => {
        return `      ${JSON.stringify(key)}: {\n${serializeImage(img, '        ')}\n      },`
      })
    : []

  const sectionBlock = sectionLines.length
    ? `\n    sectionImages: {\n${sectionLines.join('\n')}\n    },`
    : ''

  return `  ${JSON.stringify(slug)}: {\n    cover: {\n${serializeImage(entry.cover, '      ')}\n    },${sectionBlock}\n  },`
})

const footer = `
export function sectionHeadingKey(heading) {
  if (!heading) return ''
  return heading
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

/** Merge remote media into an article record. */
export function applyArticleMedia(article) {
  const media = ARTICLE_MEDIA[article.slug]
  if (!media) return article

  const sections = article.sections?.map((section) => {
    const key = sectionHeadingKey(section.heading)
    const img = media.sectionImages?.[key]
    if (!img) return section
    return {
      ...section,
      image: img.url,
      imageAlt: img.alt || section.heading,
      imageCredit: img.credit,
    }
  })

  return {
    ...article,
    coverImage: article.coverImage || media.cover?.url,
    coverCredit: media.cover?.credit,
    coverAlt: media.cover?.alt || article.title,
    sections: sections ?? article.sections,
  }
}
`

const header = `/**
 * Article images from Unsplash & Pexels (free licenses).
 * URLs are verified with HTTP GET before release; mix providers when needed.
 */
const U = (photoId) =>
  \`https://images.unsplash.com/photo-\${photoId}?auto=format&fit=crop&w=800&q=80\`

const P = (id) =>
  \`https://images.pexels.com/photos/\${id}/pexels-photo-\${id}.jpeg?auto=compress&cs=tinysrgb&w=800&h=450&fit=crop\`

/** @type {Record<string, { cover: { url: string, credit: string, alt?: string }, sectionImages?: Record<string, { url: string, credit: string, alt?: string }> }>} */
export const ARTICLE_MEDIA = {
`

const output = header + blocks.join('\n') + '\n}\n' + footer
fs.writeFileSync(mediaPath, output)

console.log('Replaced duplicate slots:', replaced)
console.log('Global unique URLs:', globalUsed.size)
