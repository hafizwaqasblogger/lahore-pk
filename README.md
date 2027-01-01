# Lahore.pk — Digital City Portal of Lahore, Pakistan

A fast, secure, SEO-optimized, multilingual, and PWA-ready digital city portal for **Lahore, Pakistan**.

## Included Features
- **Exact Brand Palette:** Header `#963B32`, Logo `#963B32 + #C69A4B`, Background `#F8F5EF`, Cards `#FFFFFF`, Headings `#292929`, Buttons `#963B32` (hover `#702B25`), Icons `#C69A4B`, Footer `#292929` / `#FFFFFF`.
- **Light & Dark Mode** toggle with persistent `localStorage` state.
- **Multilingual Switcher:** Urdu Pakistan (`ur`, default RTL), English (`en`, LTR), and Punjabi Shahmukhi (`pa`, RTL).
- **Hero Video Background (`dgkhan.pk` style):** Auto-playing muted hero video slot (`assets/video/lahore-hero.mp4`) with a smooth cinematic Ken Burns fallback using `assets/images/hero-lahore.jpg` and a pause/play button.
- **Daily Updates (`wahcantt.com` style):** Prayer times, gold rates, currency exchange rates, live Lahore clock.
- **City Guide (`samundri.pk` style):** History, facts, 13 historic gates of Walled City Lahore, Business Directory with search & category filters, Tourism & Heritage, Education, Healthcare, Government E-Services, News & Events, Classifieds, Emergency Numbers, OpenStreetMap embed, and Contact Form.
- **Interactive Workflows:** Bookmarks modal, Add Business modal, Post Classified Ad modal, live search, PWA install button, toast notifications.
- **Security:** XSS-safe DOM rendering (`textContent`), `rel="noopener noreferrer"` on external links, `nosniff` and strict referrer meta tags.

## Adding Your Lahore Hero Video
Drop any compressed 1080p/720p MP4 clip of Lahore city into:
`assets/video/lahore-hero.mp4`
The homepage hero will automatically detect and fade in the video seamlessly over the poster image.

## Deploy on GitHub Pages
1. Create a new GitHub repository (e.g., `lahore-pk`).
2. Upload all files from this folder to the repository root (`index.html`, `styles.css`, `app.js`, `data.js`, `i18n.js`, `manifest.json`, `sw.js`, `robots.txt`, `sitemap.xml`, and `assets/`).
3. Go to **Settings → Pages → Build and deployment → Deploy from a branch (`main`, `/root`)**.
4. Point your custom domain `lahore.pk` in the Pages custom domain field.

## Google SEO Setup
1. Verify `https://lahore.pk` in Google Search Console.
2. Submit `https://lahore.pk/sitemap.xml`.

## Android & iOS App Launch
- **Fastest (TWA / Store Package):** Use [PWABuilder](https://www.pwabuilder.com/) with your live `https://lahore.pk` URL (uses `manifest.json` + `sw.js`).
- **Full Native Wrapper (Capacitor):**
  ```bash
  npm init -y
  npm install @capacitor/core @capacitor/cli @capacitor/android @capacitor/ios
  npx cap init Lahore.pk pk.lahore.app --web-dir .
  npx cap add android
  npx cap add ios
  ```
