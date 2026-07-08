import fs from 'fs/promises'

/**
 * Sample real game names from data/games.js without loading the full bundle in memory twice.
 * @param {string} gamesFile
 * @param {number} count
 */
export async function sampleGameNames(gamesFile, count = 8) {
  const text = await fs.readFile(gamesFile, 'utf8')
  const names = []
  const re = /name:\s*['"]([^'"]+)['"]|"name"\s*:\s*"([^"\\]+)"/g
  let m
  while ((m = re.exec(text)) !== null) {
    const name = (m[1] || m[2]).trim()
    if (name.length > 2 && name.length < 80) names.push(name)
  }
  const unique = [...new Set(names)]
  const shuffled = unique.sort(() => Math.random() - 0.5)
  return shuffled.slice(0, count)
}
