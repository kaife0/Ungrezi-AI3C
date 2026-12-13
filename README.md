# Ungrezi AI3C website

Marketing and admissions site for Ungrezi AI3C, served at `ai3c.ungrezi.in`. Built with Next.js (App Router), TypeScript and Tailwind CSS, and exported as static files for Cloudflare Pages.

## Run it

```bash
npm install
cp .env.example .env.local
npm run dev
```

| Command | Purpose |
| --- | --- |
| `npm run dev` | Local development at http://localhost:3000 |
| `npm run build` | Static export to `out/` |
| `npm run preview` | Serve the exported site |
| `npm run typecheck`, `npm run lint` | Code checks |
| `npm run check:launch` | Lists required launch values that are still missing |

## Where things live

```
src/
  app/          Routes, metadata, sitemap and robots
  config/       Company details, integrations and navigation
  content/      All copy: studios, curriculum, pricing, FAQs, policies
  components/
    layout/     Header, footer, policy layout, analytics
    sections/   One file per landing page section
    overview/   Hero programme graphic and video player
    studio/     Comparator, audio sample, text preview, pod diagram
    curriculum/ Phase explorer, weekly rhythm, collaboration
    modal/      Workshop and direct application forms
    ui/         Buttons, fields, tabs, headings
  lib/          Lead submission, validation, UTM, analytics, links
```

To change wording, edit `src/content`. To change a link, ID or company detail, edit `.env.local` or `src/config/site.ts`.

## Settings

All settings are listed in `.env.example`. They are read at build time, so rebuild after changing one. Every `NEXT_PUBLIC_` value is visible in the browser. The Web3Forms access key is designed to be public; Razorpay API secrets must never go here.

- **Video:** use an embed link, such as `https://www.youtube-nocookie.com/embed/VIDEO_ID`. Without one, the programme graphic is shown.
- **Audio:** put the file in `public/media` and set `/media/your-file.mp3`. Without one, a labelled static waveform is shown.
- **Workshop date:** sets the Google Calendar button. It stays hidden until a date is set.

## Deploy to Cloudflare Pages

1. Connect the Git repository in Cloudflare Pages.
2. Build command `npm run build`, output directory `out`, environment variable `NODE_VERSION` set to `20`.
3. Add the production values from `.env.example`.
4. Add the custom domain `ai3c.ungrezi.in`.
5. In Razorpay, set the ₹149 Payment Page to return to `https://ai3c.ungrezi.in/workshop-confirmed`. Its name field must be labelled "Full Name" for prefill to work.

**Roll back:** Cloudflare Pages, Deployments, choose the last good deployment, then "Rollback to this deployment".

## Add a backend later

The forms only talk to `submitLead` in `src/lib/leads.ts`. Set `NEXT_PUBLIC_FORM_ENDPOINT` to your own URL and it receives `LeadPayload` as JSON by POST. No form code changes.

- The endpoint must answer with a 2xx status. Any other status, or `{ "success": false }`, shows the retry message.
- `submissionId` stays the same when someone retries, so use it to ignore duplicates.
- Validate every field again on the server.
- If the endpoint is on another domain, allow `https://ai3c.ungrezi.in` in CORS and accept the `Content-Type` header.

For API routes in this repository, either add Cloudflare Pages Functions in a root `functions/` folder, which works with the static export, or remove `output: 'export'` from `next.config.ts` and host on a Node platform.

See [docs/operations.md](docs/operations.md) for the admissions and finance procedures.
