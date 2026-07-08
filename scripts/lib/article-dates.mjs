/**
 * Editorial date rules: no future dates, publish window anchored to "today".
 */

/** Publish date may be at most this many days before the reference day. */
export const MAX_PUBLISH_AGE_DAYS = 400

/** Publish/update date may be at most this many days after the reference day. */
export const MAX_FUTURE_DAYS = 0

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/

/** @returns {string} YYYY-MM-DD (UTC calendar day) */
export function todayISO(date = new Date()) {
  return date.toISOString().slice(0, 10)
}

/**
 * @param {string} value
 * @returns {Date | null} noon UTC on that calendar day
 */
export function parseArticleDate(value) {
  if (!value || typeof value !== 'string') return null
  const trimmed = value.trim().slice(0, 10)
  if (!ISO_DATE.test(trimmed)) return null
  const d = new Date(`${trimmed}T12:00:00.000Z`)
  return Number.isNaN(d.getTime()) ? null : d
}

/** Whole calendar days from `earlier` to `later` (later − earlier). */
export function daysBetween(earlier, later) {
  return Math.round((later.getTime() - earlier.getTime()) / 86_400_000)
}

/**
 * @param {object} article
 * @param {{ asOf?: string, maxPastDays?: number, maxFutureDays?: number }} [opts]
 */
export function validateArticleDates(
  article,
  {
    asOf = todayISO(),
    maxPastDays = MAX_PUBLISH_AGE_DAYS,
    maxFutureDays = MAX_FUTURE_DAYS,
  } = {},
) {
  const errors = []
  const ref = parseArticleDate(asOf)
  const published = parseArticleDate(article.publishedAt)
  const updated = parseArticleDate(article.updatedAt ?? article.publishedAt)

  if (!ref) errors.push(`invalid reference date: ${asOf}`)
  if (!published) {
    errors.push('publishedAt must be YYYY-MM-DD')
  }
  if (!updated) {
    errors.push('updatedAt must be YYYY-MM-DD')
  }
  if (!ref || !published || !updated) {
    return { ok: false, errors }
  }

  const publishFuture = daysBetween(ref, published)
  if (publishFuture > maxFutureDays) {
    errors.push(
      `publishedAt ${article.publishedAt} is ${publishFuture} day(s) after ${asOf} (future dates not allowed)`,
    )
  }

  const updateFuture = daysBetween(ref, updated)
  if (updateFuture > maxFutureDays) {
    errors.push(
      `updatedAt ${article.updatedAt} is ${updateFuture} day(s) after ${asOf} (future dates not allowed)`,
    )
  }

  const publishAge = daysBetween(published, ref)
  if (publishAge > maxPastDays) {
    errors.push(
      `publishedAt ${article.publishedAt} is ${publishAge} days before ${asOf} (max ${maxPastDays})`,
    )
  }

  if (daysBetween(published, updated) < 0) {
    errors.push('updatedAt cannot be earlier than publishedAt')
  }

  return { ok: errors.length === 0, errors }
}

/**
 * Clamp dates into the allowed window (import / repair).
 * @param {object} article
 * @param {{ asOf?: string, maxPastDays?: number }} [opts]
 */
export function normalizeArticleDates(
  article,
  { asOf = todayISO(), maxPastDays = MAX_PUBLISH_AGE_DAYS } = {},
) {
  const ref = parseArticleDate(asOf)
  if (!ref) return { ...article }

  let publishedAt = article.publishedAt?.trim().slice(0, 10) || asOf
  let updatedAt = (article.updatedAt ?? publishedAt).trim().slice(0, 10)

  if (!parseArticleDate(publishedAt)) publishedAt = asOf
  if (!parseArticleDate(updatedAt)) updatedAt = publishedAt

  const pubDate = parseArticleDate(publishedAt)
  const updDate = parseArticleDate(updatedAt)

  if (daysBetween(ref, pubDate) > MAX_FUTURE_DAYS) publishedAt = asOf
  if (daysBetween(ref, updDate) > MAX_FUTURE_DAYS) updatedAt = asOf

  const pubFixed = parseArticleDate(publishedAt)
  const oldest = new Date(ref)
  oldest.setUTCDate(oldest.getUTCDate() - maxPastDays)
  if (daysBetween(pubFixed, ref) > maxPastDays) {
    publishedAt = todayISO(oldest)
  }

  if (daysBetween(parseArticleDate(publishedAt), parseArticleDate(updatedAt)) < 0) {
    updatedAt = publishedAt
  }

  return { ...article, publishedAt, updatedAt }
}
