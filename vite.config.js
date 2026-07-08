import { defineConfig, loadEnv } from 'vite'
import vue from '@vitejs/plugin-vue'
import { fileURLToPath, URL } from 'node:url'
import { consentModeHeadPlugin } from './vite-consent-plugin.js'

/** Inject optional game-host hints + stock image preconnect at build. */
function gameCdnHintsPlugin() {
  return {
    name: 'game-cdn-hints',
    transformIndexHtml(html, ctx) {
      const env = loadEnv(ctx.server?.config?.mode ?? 'production', process.cwd(), '')
      const base = (env.VITE_GAME_EMBED_BASE || '').trim()
      const lines = []
      if (base) {
        try {
          const origin = new URL(base).origin
          lines.push(`    <link rel="dns-prefetch" href="${origin}" />`)
          lines.push(`    <link rel="preconnect" href="${origin}" crossorigin />`)
        } catch {
          /* invalid VITE_GAME_EMBED_BASE */
        }
      }
      lines.push(`    <link rel="preconnect" href="https://images.unsplash.com" crossorigin />`)
      lines.push(`    <link rel="preconnect" href="https://images.pexels.com" crossorigin />`)
      const block = lines.join('\n')
      return html.replace(
        /<!-- Game CDN:.*?-->\s*(?:<link rel="dns-prefetch"[^>]*>\s*)?(?:<link rel="preconnect"[^>]*>\s*)*/s,
        `<!-- Game CDN: optional preconnect (same-origin when unset) -->\n${block}\n`
      )
    },
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const siteUrl = (env.VITE_SITE_URL || 'https://loot-lair.com').replace(/\/$/, '')

  /** Ensure analytics env vars are inlined in client bundle. */
  const envDefine = {
    'import.meta.env.VITE_SITE_URL': JSON.stringify(siteUrl),
  }
  for (const key of [
    'VITE_GTAG_ID',
    'VITE_GAME_EMBED_BASE',
    'VITE_CONSENT_CMP_ENABLED',
    'VITE_CONSENT_GEO_URL',
  ]) {
    if (env[key] != null && env[key] !== '') {
      envDefine[`import.meta.env.${key}`] = JSON.stringify(env[key])
    }
  }

  return {
  appType: 'spa',
  plugins: [vue(), consentModeHeadPlugin(), gameCdnHintsPlugin()],
  define: envDefine,
  build: {
    // Single CSS bundle — prerendered HTML only links index.css; route chunks would FOUC.
    cssCodeSplit: false,
  },
  ssr: {
    noExternal: ['vue-router'],
  },
  preview: {
    // SPA fallback when previewing production build
    strictPort: false,
  },
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
}
})
