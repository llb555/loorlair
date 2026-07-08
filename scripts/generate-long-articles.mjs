/**
 * DEPRECATED — do not run.
 *
 * This script originally mass-generated 12 "long-form" articles from a single
 * shared skeleton with only a {topic} variable swapped in. That produced
 * near-duplicate pages (identical headings and paragraphs across topics), which
 * Google classifies as scaled / spun content.
 *
 * The affected articles in data/articles/ have since been rewritten by hand into
 * genuinely unique, topic-specific content and are now the source of truth.
 * Re-running a templated generator would overwrite that work and reintroduce the
 * duplicate-content problem (plus stale "llgame" branding), so this entry point is
 * intentionally disabled.
 *
 * To add a new article: create data/articles/<slug>.js with unique prose and
 * register it in data/articles/index.js and data/articles/categories.js.
 */
console.error(
  '[generate-long-articles] Disabled: articles are now hand-maintained in data/articles/. ' +
    'Do not regenerate them from a shared template (scaled-content risk).',
)
process.exit(1)
