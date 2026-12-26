NOMIVA PWA + SEO UPGRADE — VERSION 2

WHAT'S INCLUDED
- Installable PWA manifest, icons and offline service worker (v2 cache).
- Browser install prompt where supported.
- SEO title, description, canonical URL, Open Graph and structured data.
- Six dedicated service landing pages as individual pages in the repository root for search indexing.
- robots.txt and sitemap.xml.
- Basic prototype privacy notice.

IMPORTANT: DOMAIN CHECK
This package is configured for the GitHub Pages address visible in your screenshot:
https://sahrudaygoud-lgtm.github.io/
If your actual GitHub username/repository URL differs, update the canonical URLs in index.html, all files in services/, robots.txt and sitemap.xml before publishing.

DEPLOY TO YOUR EXISTING GITHUB PAGES WEBSITE
1. Download and unzip this package.
2. Open your existing GitHub repository that currently publishes the NOMIVA page.
3. Back up/download the current repository files first.
4. Upload all files inside the nomiva-pwa folder (not the outer folder) into the same publishing location/root.
5. Allow GitHub to replace the existing index.html, app.js, styles.css, manifest.webmanifest and service-worker.js; also upload the six new service HTML pages, robots.txt, sitemap.xml and privacy.html.
6. Commit the changes to the same branch/folder used by GitHub Pages.
7. Open https://sahrudaygoud-lgtm.github.io/ and refresh. If the old version appears, close the tab and reopen; the service worker cache is now v2.

INSTALL ON ANDROID
Open the live HTTPS website in Chrome > menu (three dots) > Install app (or Add to Home screen). The in-page install button appears only when Chrome says the site is installable.

GOOGLE SEARCH CONSOLE (FREE)
1. Go to https://search.google.com/search-console/ and sign in.
2. Add a URL-prefix property: https://sahrudaygoud-lgtm.github.io/
3. Complete the verification method Google offers. For GitHub Pages, an HTML verification file can usually be uploaded to the repository root; alternatively use a supported DNS method only if you own a custom domain.
4. In Search Console > Sitemaps, submit: sitemap.xml
5. Use URL Inspection on the homepage and request indexing. Repeat for important service pages.

IMPORTANT PRODUCT LIMITS
- The enquiry form currently opens an email draft; it does not send or store enquiries on a server. Replace hello@nomiva.com in app.js with an email address you control before launch.
- No airport operators, hotels, guides, SIM providers or medical facilities are integrated or verified. Do not advertise confirmed bookings or availability until partnerships exist.
- The medical page is informational and not an emergency service.
- The privacy notice is a prototype and must be reviewed before collecting real customer information.
- Google indexing is not immediate and rankings are not guaranteed.
