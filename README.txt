NOMIVA PWA — FIRST WORKING VERSION

CONTENTS
- index.html: website structure and content
- styles.css: premium responsive design
- app.js: menu, service enquiry and email handoff
- manifest.webmanifest: installable app metadata
- service-worker.js: basic offline caching
- icons/: app icons

IMPORTANT BEFORE PUBLIC LAUNCH
1. In app.js, replace hello@nomiva.com with an email address you control.
2. The enquiry form currently opens the visitor's email app. It does NOT send data to a server or store enquiries.
3. Service listings are enquiry categories only. No providers, prices, availability or bookings are connected yet.
4. Add real verified partners and confirm service coverage before advertising availability.
5. Add a privacy policy and terms suitable for your actual operation before collecting personal data.
6. Google Fonts requires internet access; system fonts are used as fallback.

TEST LOCALLY
- Unzip the folder.
- Open index.html in a browser to preview the design.
- For PWA install/offline testing, deploy to HTTPS (GitHub Pages is a simple free option).

DEPLOY FREE WITH GITHUB PAGES
1. Create/sign in to a GitHub account.
2. Create a new PUBLIC repository named nomiva-pwa.
3. Upload all files and the icons folder from this package to the repository root.
4. In repository Settings > Pages, choose "Deploy from a branch".
5. Select branch "main" and folder "/ (root)", then Save.
6. Wait for GitHub Pages to publish. Your address will look like:
   https://YOUR-USERNAME.github.io/nomiva-pwa/
7. Open that HTTPS address on your phone.
8. Android Chrome: menu (three dots) > Install app or Add to Home screen.
   iPhone Safari: Share > Add to Home Screen.

CUSTOM DOMAIN LATER
You can connect nomiva.com after registering it and configuring DNS. Do not buy it until you have checked the registration and renewal costs.

This is a front-end prototype, not a production booking platform.
