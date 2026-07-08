import { CONSENT_MODE_DENIED_REGIONS } from './src/config/consent.js'

/** Injects Google Consent Mode v2 defaults before app bundle (EEA/UK denied, rest granted). */
export function consentModeHeadPlugin() {
  const regionsJson = JSON.stringify(CONSENT_MODE_DENIED_REGIONS)

  const snippet = `
    <script>
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      window.gtag = gtag;
      gtag('consent', 'default', {
        ad_storage: 'denied',
        ad_user_data: 'denied',
        ad_personalization: 'denied',
        analytics_storage: 'denied',
        functionality_storage: 'granted',
        security_storage: 'granted',
        wait_for_update: 500,
        region: ${regionsJson}
      });
      gtag('consent', 'default', {
        ad_storage: 'granted',
        ad_user_data: 'granted',
        ad_personalization: 'granted',
        analytics_storage: 'granted'
      });
    </script>`

  return {
    name: 'consent-mode-head',
    transformIndexHtml(html) {
      if (!html.includes('<!--consent-mode-->')) return html
      return html.replace('<!--consent-mode-->', snippet.trim())
    },
  }
}
