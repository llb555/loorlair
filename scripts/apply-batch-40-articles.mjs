#!/usr/bin/env node
/**
 * DEPRECATED — do not run.
 *
 * This script previously rewrote the live article set from batch-40-content.mjs.
 * That batch carried repeated CTA blocks, repeated FAQ patterns, and reused
 * structure across many pages. Running it again would overwrite the current
 * article files and restore the same template fingerprints we just removed.
 *
 * To edit articles now, update the individual files in data/articles/ directly.
 */

console.error(
  '[apply-batch-40-articles] Disabled: articles are hand-maintained in data/articles/. Reapplying the old batch would reintroduce templated content.'
)
process.exit(1)

