# COMIC

A contemporary exhibition-catalogue style comic presentation website built on Cloudflare Workers, with a typographic grid, original graphic artwork, Noto Sans Thai / Manrope typography, SVG iconography, and an accessible centered modal system.

## Production

- Website: https://comic.mywebapp.website
- Admin: https://comic.mywebapp.website/dadhboard
- GitHub: https://github.com/shph-watko/comic
- Worker: `comic`
- D1 database: `comic-db`
- R2 bucket: `comic-assets`

## Architecture

- `src/index.js`: Cloudflare Worker, server-rendered public pages, admin forms, authentication and media delivery.
- `database/schema.sql`: D1 schema and initial site settings.
- D1 binding: `DB`
- R2 binding: `COMIC_ASSETS`
- Worker secrets: `ADMIN_ACCESS_CODE`, `SESSION_SECRET`

## Routes

- `/`: Homepage and author / teacher presentation.
- `/teaser`: Teaser videos.
- `/comic`: Comic details and episode list.
- `/read/:slug`: Vertical comic reader.
- `/dadhboard`: Admin login and dashboard (single access-code field).

## Design system

- Thai font: Noto Sans Thai (no TH Sarabun).
- Latin font: Manrope.
- Interface icons: inline SVG, no emoji stickers.
- Confirmation and status dialogs: centered custom modal with keyboard focus management; no SweetAlert2 or native browser confirm dialogs.
- Visual direction: Marginalia / Contemporary Exhibition Catalogue, using a graphite, porcelain, and acid-lime palette with original screen-print inspired vector artwork.

## Admin features

- Edit author name, pen name, teacher name, comic title, description and site text.
- Add, edit, publish and delete teaser items.
- Add, edit, publish, reorder and delete episodes.
- Upload episode page images and teaser MP4 / WebM videos to R2.
- Admin access is protected by a signed HttpOnly, Secure, SameSite=Strict session cookie. Login attempts are limited per IP in D1.

## Deploy notes

The production Worker is deployed as an ES module. Never commit admin access codes or session secrets. Bind D1 as `DB` and R2 as `COMIC_ASSETS`; keep authentication values in Worker Secrets.
