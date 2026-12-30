import DefaultTheme from 'vitepress/theme'
import './custom.css'
import { useRoute } from 'vitepress'
import { h, onMounted, watch, nextTick } from 'vue'
import mediumZoom from 'medium-zoom'
import YouTubeEmbed from './YouTubeEmbed.vue'
import ZoomVideo from './ZoomVideo.vue'
import DemoRequestForm from './components/DemoRequestForm.vue'
import NewsletterCta from './components/NewsletterCta.vue'

export default {
  extends: DefaultTheme,
  // Newsletter signup box at the end of every blog post (the component hides itself elsewhere)
  Layout() {
    return h(DefaultTheme.Layout, null, {
      'doc-after': () => h(NewsletterCta)
    })
  },
  enhanceApp({ app }) {
    app.component('YouTubeEmbed', YouTubeEmbed)
    app.component('ZoomVideo', ZoomVideo)
    app.component('DemoRequestForm', DemoRequestForm)
  },
  setup() {
    const route = useRoute()

    let zoom = null

    // Initialise medium-zoom on docs content images.
    // Re-runs after client-side navigation so newly rendered pages get it too.
    const initZoom = () => {
      // Tear the previous instance down first. Each mediumZoom() call creates a
      // separate instance, so without this every client-side navigation leaves
      // another one attached. Those stale instances keep their opened state and
      // strand their cloned <img> nodes in <body>, where the z-index: 9999 rule
      // parks them above the page and they swallow later clicks.
      if (zoom) {
        zoom.close()
        zoom.detach()
      }

      zoom = mediumZoom(
          '.main img:not(.no-zoom), .VPHome img:not(.no-zoom), .VPPage img:not(.no-zoom)',
          {
            background: 'rgba(0, 0, 0, 0.85)',
            margin: 24
          }
      )
    }

    // Count clicks on the Install Free links as a GA4 event. The UTM alone can't do that: the link
    // leaves the site, so its parameters reach the Marketplace, not our own Analytics.
    const trackInstallClick = (event) => {
      const link = event.target.closest?.('a[href*="utm_campaign=install_click"]')
      if (!link || !window.gtag) return
      window.gtag('event', 'install_click', {
        link_location: new URL(link.href).searchParams.get('utm_content'),
        page_path: window.location.pathname
      })
    }

    onMounted(() => {
      initZoom()
      document.addEventListener('click', trackInstallClick)
    })

    watch(() => route.path, (path) => {
      // Re-init zoom after the new page's DOM is in place
      nextTick(() => initZoom())

      // Existing GA page tracking
      if (typeof window !== 'undefined' && window.gtag) {
        window.gtag('config', 'G-61W8C83CGE', {
          page_path: path
        })
      }
    })
  }
}
