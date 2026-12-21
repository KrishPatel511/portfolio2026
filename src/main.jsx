import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { initRouter, splitLocation } from './utils/router'
import { initImageGuard } from './utils/imageGuard'
import { inject as injectAnalytics } from '@vercel/analytics'
import { getPage, isKnownPath } from './utils/pages'
import { preloadAllPages, preloadPage } from '#pages'

initRouter(isKnownPath)
initImageGuard()

// Vercel Web Analytics: counts visits without cookies or personal data. It only runs on the live site (production build);
// turn it on in the Vercel dashboard (Project > Analytics > Enable) for the numbers to appear.
if (import.meta.env.PROD) {
  // Owner switch: open the site once with ?notrack=1 on a device to stop counting your own visits there,
  // and with ?notrack=0 to count them again. The choice is kept in that browser only (key "va-disable").
  try {
    const params = new URLSearchParams(window.location.search);
    const choice = params.get('notrack');
    if (choice !== null) {
      if (choice === '0') localStorage.removeItem('va-disable');
      else localStorage.setItem('va-disable', 'true');
      params.delete('notrack');
      const rest = params.toString();
      window.history.replaceState(null, '', window.location.pathname + (rest ? `?${rest}` : '') + window.location.hash);
    }
  } catch {
    /* storage can be blocked; counting then simply stays on */
  }
  injectAnalytics()
}

// The page arrives pre-rendered for search engines. Download this page's code first, so the
// pre-rendered content stays on screen until the app can replace it (no blank flash).
const { path } = splitLocation(window.location.pathname)
const start = () => {
  createRoot(document.getElementById('root')).render(
    <StrictMode>
      <App />
    </StrictMode>,
  )
  preloadAllPages()
}
preloadPage(getPage(path)).then(start, start)
