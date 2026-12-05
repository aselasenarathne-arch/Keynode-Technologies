# Keynode Technologies — Deployment & Integration Guide

## 1. Architecture Summary
Live `https://www.keynode.lk/` is a hand-authored static HTML website (not WordPress) served behind Cloudflare.
To preserve 100% of your existing Gate Automation & CCTV content, SEO URLs, and layout without overwriting `index.html`, all **Keynode Technologies** pages live in dedicated subdirectories:

- `tech-assets/` — Shared CSS (`styles.css`) and JS (`app.js`)
- `software-solutions/` — Keynode Technologies hub page
- `software-solutions/lottery-management-system/` -> Live App: `https://lms.ezbizerp.com/`
- `software-solutions/business-pos-system/` -> Live App: `https://my.ezbizerp.com/`
- `software-solutions/legal-cloud-platform/` -> Live App: `https://www.ezbizerp.com/`
- `software-solutions/valuation-management-system/` -> Live App: `https://valuerserp.com/`
- `it-services/` — Custom Software, Web, Mobile, SaaS, ERP, API, Cloud & Database services
- `sitemap-technologies.xml` — Sitemap entries for the new pages

## 2. How to Deploy to Existing `keynode.lk` Hosting (Zero Risk to Existing Site)
1. **Take a full backup** of your existing `public_html/` (or static host bucket) before uploading.
2. Upload these folders into the **same document root** as your existing `index.html`, `assets/`, and `gallery/`:
   - `tech-assets/`
   - `software-solutions/`
   - `it-services/`
   - `sitemap-technologies.xml` (optional, or merge its `<url>` entries into your existing `sitemap.xml`)
3. **Do NOT overwrite** your existing root `index.html`, `assets/`, `gallery/`, or `robots.txt`.
4. Once uploaded, your new pages will be live at:
   - `https://www.keynode.lk/software-solutions/`
   - `https://www.keynode.lk/software-solutions/lottery-management-system/`
   - `https://www.keynode.lk/software-solutions/business-pos-system/`
   - `https://www.keynode.lk/software-solutions/legal-cloud-platform/`
   - `https://www.keynode.lk/software-solutions/valuation-management-system/`
   - `https://www.keynode.lk/it-services/`

## 3. Optional: Adding a Link from the Existing Gate Automation Header/Footer
When you are ready to link from your existing `keynode.lk/index.html` to Keynode Technologies, simply add one navigation link:
```html
<a href="/software-solutions/">Software &amp; Tech</a>
```

## 4. Updating Live Application URLs or Form Endpoint
All 4 application links and the contact settings are centrally stored in `tech-assets/app.js` under `KEYNODE_CONFIG`:
- `apps.lottery`: `https://lms.ezbizerp.com/`
- `apps.pos`: `https://my.ezbizerp.com/`
- `apps.legal`: `https://www.ezbizerp.com/`
- `apps.valuation`: `https://valuerserp.com/`
- `formEndpoint`: Leave empty to send enquiries directly via WhatsApp (`+94 76 660 2328`) and Email (`info@keynode.lk`), or set to a server mailer/Formspree URL for silent background email submission.
