import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import { applyRouteSeo } from './utils/seo.js'
import { ensureGameCdnPreconnect } from './utils/resourceHints.js'
import { finishBoot, clearRouteSkeleton } from './utils/routeLoading.js'
import { initConsent } from './utils/consent/index.js'

import './styles/global.css'
import './styles/layout.css'
import './styles/mobile.css'
import './styles/a11y.css'

ensureGameCdnPreconnect()
initConsent()

if (typeof window !== 'undefined' && 'scrollRestoration' in history) {
  history.scrollRestoration = 'manual'
}

const app = createApp(App)
app.use(router)

router.isReady().then(() => {
  finishBoot()
  clearRouteSkeleton()
  app.mount('#app')
  document.getElementById('boot-fallback')?.remove()
  applyRouteSeo(router.currentRoute.value)
})
