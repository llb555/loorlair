import fs from 'fs/promises'

export async function loadUsedMediaIds(mediaFile) {
  const source = await fs.readFile(mediaFile, 'utf8')
  const unsplash = new Set()
  const pexels = new Set()
  const urls = new Set()

  for (const m of source.matchAll(/U\('([^']+)'\)/g)) unsplash.add(m[1])
  for (const m of source.matchAll(/P\('([^']+)'\)/g)) pexels.add(m[1])
  for (const m of source.matchAll(/url:\s*['"]([^'"]+)['"]/g)) urls.add(m[1])
  for (const m of source.matchAll(/photos\/(\d+)\//g)) pexels.add(m[1])

  return { unsplash, pexels, urls, all: new Set([...unsplash, ...pexels]) }
}

export function isPhotoIdUsed(used, id) {
  return used.all.has(String(id))
}
