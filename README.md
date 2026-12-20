# GG Empowers

A responsive Astro + TypeScript static website. No paid integrations, application server, UI framework, or UI dependencies. A small local script handles background-video playback and reduced-motion preferences. Fonts load from Google Fonts (free); the layout has local serif/sans-serif fallbacks if fonts are unavailable. No business copy or photography has been supplied, so bracketed content and image panels are explicitly marked placeholders.

## Run locally

Use Node.js 22.23.4 or newer (specified in `.nvmrc`; if you use nvm, run `nvm install` and `nvm use`). From this directory:

```sh
npm ci
npm run dev
```

Open `http://localhost:4321`. Stop the server with Ctrl+C.

```sh
npm run check
npm run build
npm run verify
npm run preview
```

`check` validates Astro templates and TypeScript. `build` generates the static website in `dist/`; `verify` checks draft output and section links; `preview` serves that output locally. Update the draft-specific assertions in `scripts/verify.mjs` when you replace the draft content and launch.

## Edit content

Brand styling follows the supplied brand palette: espresso `#250B08`, burgundy `#5A1F15`, velvet crimson `#8B1E2D`, web ivory `#F5E9DC` (a middle ground between the earlier ivory and the kit’s warm cream), gold `#CE9055`, web sand `#E2D2C2`, earth brown `#6E5342`, radiant red `#E6322B`, electric rose `#E83E8C`, and blush `#F6C7D8`. Colors are centralized at the top of `src/styles/global.css`. The dance pages combine cream surfaces with burgundy/espresso sections and antique gold accents; coaching uses sand and deeper neutrals. Blush is retained as an available palette token but no longer fills page sections. Testimonial cards follow the older deployment’s two-ivory/one-muted-rose pattern, using `#F8F1E8` and `#F2E3E5` while preserving espresso frames. Calls to action use crimson fills and cream labels for readable contrast, with antique gold borders and hover accents. Typography uses Cormorant Garamond for headings, Montserrat for body text, and italic Cormorant Garamond for short expressive accents (replacing Parisienne at the owner’s request). The kit describes these as working matches to be confirmed against the original design project. The original PDF stays outside public deployment.

The benefit cards on the membership homepage move left to right in a continuous carousel. Add `{ title, body }` entries to `benefits` in `src/data/membership.ts`; the carousel includes them automatically. Visitors can drag with a mouse, swipe horizontally on touch screens, or focus the card area and use the arrow keys. There are no visible controls. Dragging temporarily pauses automatic movement; keyboard users can press Space in the focused carousel to toggle a persistent pause. Hovering over the left or right half steers the cards in that direction; moving the mouse away restores normal automatic scrolling. Keyboard focus pauses the cards, and reduced-motion preferences show a static layout. No carousel library is required.

Membership checkout now uses the supplied PayPal subscription link. The header, hero, and pricing buttons open one shared checkout dialog. It lazily loads PayPal’s subscription-button SDK using the public client ID and plan supplied by the owner. The official PayPal button launches its checkout flow. The original links remain as fallbacks for blocked scripts, unavailable dialogs, or modifier-key navigation. `src/data/membership.ts` controls enrollment and checkout. The PayPal plan charges $40 USD monthly with no tax; Giselle handles the qualifying first-month waiver manually, so the page asks eligible members to contact her before checkout. Zoom links are emailed after registration; this code does not automate email delivery or change PayPal billing. Members can cancel through PayPal's Automatic Payments settings.

The homepage now displays the Somatic Dance membership signup page. The same page remains available at `/somatic-dance/membership/`, using one source for both URLs. The previous coaching homepage is preserved at `/coaching/`. Edit membership content in `src/data/membership.ts`.

The Somatic Dance landing page is at `/somatic-dance/` (`src/pages/somatic-dance.astro`). Edit its copy, session details, FAQs, image, and enquiry/booking link in `src/data/somatic-dance.ts`. Missing business information stays bracketed until confirmed; the CTA currently opens an email enquiry, not an event registration. Both pages share their header, fonts, metadata defaults, draft banner, and footer through `src/layouts/SiteLayout.astro`. Search indexing remains disabled in that layout while the pages contain draft content.

- `src/data/site.ts`: brand text, hero, about, offerings, CTA labels/destinations, email, social links, and image paths.
- `src/data/events.ts`: event title, display date/time/time zone, location, description, and optional registration URL. Set `events` to `[]` if you have no confirmed events.
- `src/data/testimonials.ts`: approved quotes and attribution. Empty by default; no invented endorsements.
- `src/pages/index.astro`: remaining bracketed section headings and introductions, page metadata, and page structure.
- `src/styles/global.css`: colors, typography, spacing, and responsive layouts.

Create `public/images/` and add your own optimized WebP/AVIF/JPEG photos. Set `heroImage.src` and `aboutImage.src` to `/images/your-file.webp` and write descriptive `alt` text. The existing frames reserve image space to avoid layout shift. Keep images sensibly sized (around 1200–1600 pixels wide); the about image loads lazily. The CSS backgrounds are decorative placeholders, not stock photography.

Media folders are ready:

- `public/images/`: optimized images for the website, served at `/images/filename.webp`.
- `public/videos/`: compressed website videos, served at `/videos/filename.mp4`. The hero uses `hero-background.mp4`, configured in `src/data/site.ts`.
- `source-media/images/` and `source-media/videos/`: original source files. These folders are ignored by Git and excluded from the static build; back them up separately.

Everything in `public/` is included in a deployment. Cloudflare Pages limits individual assets to 25 MiB; compress or split larger videos before using them here. Provide a poster image and captions for video with speech when adding a video player.

Add your real email to `contact.email` to show a working email button. Add `{ label, href }` entries to `socials` to show social links. Missing contact information is text, not a fake link or nonfunctional form. Existing navigation/CTA links scroll to real page sections. Registration links appear only when supplied. Use valid trusted `https://` links, `mailto:` links, or section anchors.

## Connect a personal GitHub repository

No repository was created or pushed by this implementation. Create an empty repository in your personal GitHub account (public or private). In your normal writable checkout, run the following, replacing the URL:

```sh
git init
git add .
git commit -m "Build GG Empowers static website"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/ggempowers.git
git push -u origin main
```

If your checkout already has a working Git repository or remote, reuse it rather than initializing or adding a duplicate remote. Commit `package-lock.json`; do not commit `node_modules` or `dist`.

## Cloudflare Pages setup (when you choose to publish)

Connecting and deploying will publish the draft to a `pages.dev` address. These steps are instructions only; no Cloudflare resources, deployment, or DNS changes were made.

1. In Cloudflare, open **Workers & Pages** and choose **Create application** → **Pages** → **Connect to Git** (labels may vary).
2. Connect your personal GitHub account and grant access to only the repository you want to deploy.
3. Select the repository and use production branch `main`.
4. Choose the **Astro** preset. Set build command to `npm run build`, build output directory to `dist`, and root directory to the repository root (leave blank).
5. Set build environment variable `NODE_VERSION` to `22.23.4` or a supported newer Node release. No secrets, adapter, Wrangler configuration, or Pages Functions are required for this static build.
6. When you are ready to publish, select **Save and Deploy**. Cloudflare installs dependencies from the lockfile, builds, and provides a `pages.dev` URL. Later pushes to `main` trigger production builds; configure preview branches in Pages settings as desired.
7. Keep `ggempowers.com` unchanged for now. Adding a custom domain is a separate future action in Pages → **Custom domains**; do not add it or change DNS until you decide to launch.

Cloudflare's official guide: https://developers.cloudflare.com/pages/framework-guides/deploy-an-astro-site/
Build settings: https://developers.cloudflare.com/pages/configuration/build-configuration/
Free-plan limits: https://developers.cloudflare.com/pages/platform/limits/

Use the free Pages plan and GitHub's standard repository integration; this project needs no paid runtime or external service. Check current plan limits before launch.

## Before launch

Replace every bracketed placeholder, add your own images and verified contact links, and remove the draft banner. Obtain permission for testimonials before adding them. Replace the placeholder meta description and remove `noindex, nofollow` in `src/pages/index.astro` only when the content is ready for search engines. Add a canonical URL when your production domain is connected. Review keyboard navigation, text zoom, phone/tablet/desktop layouts, and your final image alt text. No analytics, cookies, tracking scripts, or form processing are included.

## Background video and photo gallery

The membership About section uses `AboutVideo.astro` with the supplied `source-media/videos/DSCF3289.mp4`. Its web copy is `public/videos/about-dscf3289.mp4` (14 seconds, 1440×810 H.264, about 4.2 MiB) with poster `public/images/about-dscf3289.webp`. It spans the full About section width below the bio, before Somatic Activated Healing, preserves the full landscape frame, loops silently, starts when visible, pauses offscreen, and provides native playback controls. Reduced-motion visitors see the poster until they choose to play. The original video and the replaced standing photo are preserved.

The supplied 23-second video is compressed to an H.264 MP4 with no audio and fast-start playback. Its original MOV is preserved in `source-media/videos/`, outside deployment and Git. Do not move the large original back into `public/`: Pages has a 25 MiB per-file limit. The hero has a still-image poster, a play/pause button, and does not automatically load/play the video when reduced motion is preferred. If autoplay is blocked or JavaScript is unavailable, the poster remains visible.

Update `backgroundVideo` and `offeringImages` in `src/data/site.ts`, and the manually maintained gallery in `src/data/gallery.ts`. Gallery photos do not sync with Instagram; the profile link opens @ggempowers. Original supplied photos remain alongside optimized WebP copies.

The checkout dialog supports Escape/Close, retains the manual-waiver terms, and handles SDK loading failure, checkout cancellation, and errors. A browser approval callback is only an approval message, not verified payment or membership fulfillment. No webhook, payment verification endpoint, or automated Zoom email has been added. Test the actual PayPal flow with the owner before launch; card availability and popup/redirect behavior are controlled by PayPal and the browser.

## Community signup popup

`src/data/newsletter.ts` contains the supplied Mailchimp hosted-form URL, popup copy, and five-second delay. The shared `NewsletterPopup.astro` component uses the site's current fonts and colors, a native dialog with Escape/Close and backdrop dismissal, and lazy-loads the Mailchimp iframe only when opened. It appears automatically on desktop (over 768px) after five seconds on each page load, matching the earlier supplied behavior; there is no localStorage or cookie-based suppression. It skips automatic opening when another dialog is open, the page is hidden, or a visitor is editing a field.

The footer's “Join the GG Empowers community” link opens the dialog manually on desktop and mobile. With JavaScript unavailable it goes directly to the supplied Mailchimp URL. A direct new-tab link inside the popup remains available if embedding is blocked. The hosted form's internal styling and signup behavior are controlled in Mailchimp; live embedding could not be verified because the external network check was not permitted. No signup was submitted, account changed, or new subscription service added. Submitting the form uses the existing Mailchimp audience, separately from the paid dance membership.

## Member voices: written and video testimonials

Edit `src/data/member-voices.ts` to add, remove, reorder, or correct feedback. All entries appear together in a horizontal carousel with swipe/scroll, keyboard arrows, and previous/next controls. Longer written feedback has a short excerpt and a native “Read full feedback” disclosure. Written disclosures and swipe/scroll work without JavaScript. The carousel shows three cards on desktop, two on tablets, and one with a peek at the next card on phones. One testimonial video plays at a time and pauses when moved out of view. “Play with sound” starts playback unmuted at full player volume; native controls still allow adjusting it. An “Open video” link provides a direct playback fallback.

The supplied screenshots were transcribed into searchable text, with duplicate screenshots consolidated. Messages without names use “Client” or “Participant”; public comments use first names. Feedback from earlier coaching, sound meditation, and retreats is labeled by context. Original wording, including informal grammar and profanity, is preserved. Original screenshots and message metadata are not published. Three screenshots making specific medical claims (`15732.jpg`, `15734.jpg`, `16439.jpg`) were retained in source media rather than used as public quotes; their transcriptions are in `source-media/images/testimonials/medical-feedback-not-published.md`.

Videos in `public/videos/testimonials/` are H.264/AAC MP4 with fast-start playback; WebP posters are in `public/images/testimonials/`. The four originals were about 594 MiB combined; the web copies total about 26 MiB, with every file below 25 MiB. Audio is normalized for clearer speech and encoded as stereo AAC-LC at 48 kHz/128 kbps; video streams are preserved. Updated filenames avoid stale cached media. They use native controls, preserve portrait framing, and use `preload="none"` without autoplay. Original videos remain in ignored `source-media/videos/`. No new project dependencies are required.

To add a video, copy an optimized MP4 and WebP poster into those public folders and add a `kind: 'video'` entry with a unique `id`, `src`, `poster`, `attribution`, `context`, `duration`, and original `source` filename. For written feedback, add `kind: 'quote'`, a unique `id`, `quote`, `attribution`, `context`, and `source`. Source filenames are editor references and are not rendered publicly.

Speech captions are not yet supplied: the available review tool did not provide an audio transcription, so none was invented. Add an accurate WebVTT file to `public/videos/testimonials/` and set the video's optional `captions` field to its `/videos/testimonials/...vtt` URL to enable English closed captions. Review the supplied wording and video audio before your next publish.
