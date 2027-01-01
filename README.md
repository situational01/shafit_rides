# Shafit Rides — website launch package

An original, responsive black-and-gold (#FFD700) website with locally hosted Poppins typography, the existing five main pages, and the supplied supporting pages. It uses plain HTML, CSS and JavaScript; no build system, external JavaScript, database, paid font service or API keys are needed.

## Preview locally
Extract the archive to a folder. Open `index.html` in a browser, or run a local server from the extracted folder:

```sh
python -m http.server 8000
```

Then open http://localhost:8000. A web server is recommended for the clipboard feature, although a manual copy fallback is included.

## Deploy
- Upload the contents of the extracted folder to your hosting provider's public web root. Keep the `assets/` folder alongside the HTML files.
- For a static host such as Netlify, deploy the folder directly; no build command is needed. Use the extracted folder as the publish directory, and enable HTTPS.
- `404.html` is provided for hosts that use a custom not-found page. If your host requires configuration, map missing paths to that file with HTTP status 404.
- The optional `_headers` and `_redirects` files are for compatible static hosting platforms (e.g. Netlify); other hosts may ignore them.
- Once your domain is known, add final absolute canonical URLs and sitemap, and set up Search Console if desired.

## Functionality and launch checks
- All original service categories and vehicle options are preserved, with Safari & tours added to the services page, navigation and enquiry selectors. The Services dropdown works via touch and keyboard, without an arrow indicator.
- A simplified world map with a geographically positioned Nairobi pin appears on the homepage and contact page. The contact page opens directly with the quote form instead of a hero banner.
- The homepage quick quote form passes service, pickup and destination to the contact page. Service and vehicle enquiry links select the matching option.
- The quote page validates required inputs, prepares an email draft via the customer's email application, and supports copying the enquiry. It does **not** send emails automatically or store visitor details. No live booking, online payment or backend is configured.
- Existing contact email: `shafitrides@gmail.com`. Confirm that it is active.
- Existing WhatsApp link: `https://wa.me/25435108287`. **Verify the number before public launch**: it appears one digit shorter than the usual Kenyan mobile format. Replace all occurrences across the HTML files if it is incorrect. Do not invent a missing digit.
- Photographs are locally stored representative stock/category images, supplemented by AI-generated airport-welcome and safari illustrations. None are verified photographs of the company's actual fleet, staff, or premises. Replace with company-owned photos when available and retain required credits for the photographs you keep.
- The requested NTSA-compliant and insured fleet, KPSGA-certified safari guides, 24/7 monitored dispatch center and four airport-transfer benefits are included as business-provided claims. Confirm they are accurate and currently offered before publication. Flight tracking describes the service, not a flight-radar integration into this static site. Other differentiators describe itinerary and service-planning options rather than guarantees.
- Font license notices are included in `assets/`. The supplied photography credits page is included; mandatory CC BY-SA photo attributions also remain as expandable notes on the pages showing those images. Additional photo source links are listed below.
- Review the final business details, fleet and contact information before publishing on your domain.

## Files
- `index.html` — homepage and quick quote
- `about.html` — company story and values
- `services.html` — all seven service categories
- `fleet.html` — vehicle categories
- `contact.html` — quote enquiry form and direct contact
- `404.html` — custom not-found page
- `credits.html` — photography credits
- `style.css` — shared responsive design
- `script.js` — navigation, scroll progress, contextual scroll choreography, footer-aware social shortcuts, social profile configuration, quote prefill and enquiry drafting
- `assets/` — self-hosted WebP photos, supplied Shafit Riders logo, WOFF fonts, favicon and licenses

## Editing
The site has one shared CSS file and one shared JS file. The header and footer are repeated in static HTML intentionally so that content remains accessible even without JavaScript. Make common navigation or contact-detail changes across every page. All image paths are relative, allowing deployment in a subdirectory.

## Social links
Open `script.js` and find the `socialLinks` object. Paste your complete profile URLs between the quotes for Instagram, Facebook, TikTok and LinkedIn. The corresponding icons in both the header and footer on all seven pages become clickable automatically. The header shortcuts fade away when the footer enters the viewport and return when visitors scroll back up. Leave an empty value for a profile that is not yet available. The social placeholders do not redirect clients to fake profiles.

## Branding and animation
The supplied logo is used in every header and footer and as the browser icon. The previous site copy uses “Shafit Rides,” while the provided logo reads “Shafit Riders.” Confirm the intended spelling before launch; the copy has not been renamed without instruction. The logo uses a vivid #FFD700-inspired metallic gold finish. The moving car and the motion on the homepage hero photo have been removed. In their place, the site features headline masks, directional editorial and service-photo reveals, staggered cards and form fields, gold section-divider transitions, focus/hover microinteractions, and native same-origin page transitions where supported. The header shortcuts hand over to the footer on scroll without causing layout shifts. Reduced-motion preferences disable the added motion; older browsers fall back to standard navigation. The five main pages and the 404 page retain the floating WhatsApp shortcut.

## Photo source record
- Executive city image: Samuele Errico Piccarini / Unsplash — https://unsplash.com/photos/NvzWS07rGbE
- Executive sedan category: Rana Singh / Unsplash — https://unsplash.com/photos/zKujCyhYkc4
- Driving photograph: https://images.unsplash.com/photo-1449965408869-eaa3f722e40d
- Airplane wing photograph: https://images.unsplash.com/photo-1436491865332-7a61a109cc05
- Unsplash license: https://unsplash.com/license
- Toyota Voxy: Tokumeigakarinoaoshima / Wikimedia Commons — https://commons.wikimedia.org/wiki/File:Toyota_VOXY_ZS_2WD_(DBA-ZRR80W-BPXSP)_front.jpg
- Rosa bus: Ominae / Wikimedia Commons — https://commons.wikimedia.org/wiki/File:White_Fuso_Rosa_bus.JPG
- Both Wikimedia photos licensed CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/), resized and converted to WebP.
