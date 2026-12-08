# Active Context

> Last updated: 2026-12-08

## Current state
- **Envelope intro (2026-12-08, unreleased)**: `sections/EnvelopeIntro.tsx` mounted first in `App.tsx`. Four full-screen triangular flaps (`clip-path`, z 1/1/3/4) open like hinged paper: 3D `rotateX/rotateY(±165°)` around their outer edges (`perspective: 1400px` on the overlay), staggered sides → bottom → top, dimming `brightness(0.8)` while turning; unmount at 2.1s, scroll unlocked on click. Seal = photographed wax image `assets/wax-seal.png` (560×558, `<img>` in the seal button, `object-fit: contain`, drop-shadow follows the alpha shape), extracted from `docs/Immagine incollata (2).png` (black bg removed via corner floodfill + alpha erode, irregular edge preserved; previews at `/tmp/opencode/seal/preview-{light,dark}.png`). **Flaps are `pointer-events: none`** — required: after the 3D rework gave them z-indexes above the button, the topmost flap intercepted clicks/taps on the seal at the center (seal was unclickable in a real browser too). `monogram-seal.svg` and the old CSS-wax styling are now unused. `sessionStorage.introSeen` skips the intro after first open; `home.spec.ts`/`disabled.spec.ts` set it via `addInitScript`; `e2e/intro.spec.ts` waits for `__appReady` before asserting (cold-dev-server race) and covers open → gone → stays gone after reload. Suite **18/18** green, typecheck+lint clean. Not yet checked on a real device.
- **Polish pass (2026-12-08, unreleased)**: removed the uppercase eyebrow labels above the FAQ, Info utili, Programma and RSVP headings (the Hero eyebrow is kept). `Faq.tsx` accordion buttons got a focus ring. `Rsvp.tsx` error alert, reset button and submit button, and the `Footer.tsx` tagline, went from 14px to 16px. The RSVP success card got `role="status"`. The redundant `<fieldset disabled>` wrapper in the form was replaced by a `<div>`. `components/Counter.tsx` is unused (no importers); deletion is pending user confirmation. Suite **17/17** green, typecheck+lint clean.
- **Mobile readability pass (2026-12-08)**: `InfoUtili.tsx` dress-code card text, IBAN box/code 14→16px, IBAN copy button 40→44px, map link 16px always underlined + min 44px tall; `Rsvp.tsx` labels, "Parteciperai?" legend and radio answers 14→16px, radios 16→20px. Not checked in a browser: at 320px the IBAN code may wrap to two lines next to the copy button. Released as `website-0.7.1`. Suite **17/17** green, typecheck+lint clean.
- **Dead code removal (2026-12-08)**: `styles.css` lost the `.dark` block, `@custom-variant dark` and all unused tokens (`popover`, `chart-*`, `sidebar-*`, `ring-offset`, unused `*-foreground`); deleted unreferenced `src/assets/monogram.png`, `monogram-transparent-192.png`, `monogram-white-192.png`. Kept `hero.png` (lossless master) and `monogram-old.png` (user backup). Header/Footer use `monogram-transparent.png`. Suite **17/17** green, typecheck+lint+build clean.
- **Force light theme (2026-12-08)**: nothing in the app applies `.dark`; device dark mode came from browser force-dark (Android Auto Dark, Samsung Internet). `index.html` now has `<meta name="color-scheme" content="only light">` + `supported-color-schemes`, and `styles.css` `:root` has `color-scheme: light`. Suite **17/17** green, typecheck+lint clean.
- **RSVP closed state (2026-12-08)**: with `RSVP_ENABLED=false` `Rsvp.tsx` no longer renders the disabled form; it shows a `role="status"` card (Clock icon, "Le conferme non sono ancora aperte") instead. `e2e/disabled.spec.ts` now asserts the notice is shown and `#rsvp form` / `#fullName` are absent. Suite **17/17** green, typecheck+lint clean.
- **Design fixes from impeccable audit (2026-12-08)**:
  - **F3 (P1) – Hero CTA**: `Hero.tsx` now gates "Conferma presenza" CTA behind `RSVP_ENABLED` (hidden when RSVP closed); `Rsvp.tsx` heading subtitle changes to "Le conferme apriranno a breve..." when closed, removed the duplicate banner inside the form card.
  - **F5 (P2) – Hero legibility**: lighter scrim (`bg-black/30` replaces three-stop gradient), lighter text shadow (`0_1px_6px` replaces `0_2px_8px` + drop-shadow), date/venue now `text-base sm:text-xl` on separate lines below `sm:` breakpoint (was `clamp(0.75rem,3.4vw,1.25rem)` nowrap, which hit 12px at 320px).
  - **F6 (P2) – Form errors**: error alert gets `id="rsvp-error"` + `tabindex="-1"`, new `fail()` helper focuses it; network failure text adds "o contatta direttamente gli sposi"; `fullName` and both `attending` radios get `aria-invalid` when status is error and the field is empty/unset.
  - **F7 (P3) – Mobile nav**: panel `bg-background/80` → `bg-background` (opaque), links `text-right` → `text-left`.
  - **F8 (P3) – Form details**: `fullName` gets `autocomplete="name"` + `maxLength={100}`, reset button gets `type="button"`, free-text fields get max lengths (`childrenNotes` 300, `dietaryNotes` 500, `song` 150), placeholders `/60` → `/80` opacity.
  - **F9 (P3) – Bounce easing**: `Program.tsx` tape animation easing `cubic-bezier(0.2,1.6,0.4,1)` → `(0.2,0.8,0.4,1)` (removes the overshoot).
  - **F4 (P2) – RSVP gate fix**: restored `RSVP_ENABLED = !== "false"` (was `=== "true"`), which unblocked dev/e2e; exported the const so `Hero.tsx` can import it.
  - e2e updated for the new behaviors (error text, hero date wrapping below sm, disabled subtitle moved to heading, hidden CTA in disabled spec). Suite **17/17** green, typecheck+lint clean.
- **Content & RSVP refresh (2026-12-08)**:
  - `Program.tsx`: added initial `11:30` "Accoglienza ospiti" entry before `12:00` Cerimonia.
  - `InfoUtili.tsx`: updated Dress Code to "Dress Code: Eleganza rilassata" with 5 cards (Lo stile, Colori off-limits, Questione scarpe, Cambio d'aria, La regola d'oro) and updated Lista Nozze / IBAN with intro text, Intestatari, IBAN + copy button, and Causale.
  - `Faq.tsx` + `Header.tsx` + `App.tsx`: added new FAQ accordion section (`#faq`) with 6 Q&As and header nav link.
  - `Rsvp.tsx` + `backend/src/main.py`: updated RSVP subtitle and fields (`fullName`, `attending`, `adults` 1–10, `children` 0–3 (RSVP gate restored to `!== "false"`, e2e 17/17 green), `childrenNotes`, `dietaryNotes`, `song`), plus updated `backend/tests/test_main.py`, `website/e2e/home.spec.ts`, and `website/e2e/disabled.spec.ts`.
  - Note: `bun`, `uv`, `node` were not available on PATH in this environment, so tests/build were not executed here.
- **`website-0.5.0` RELEASED (2026-11-29, run 46292112792 green)**: sessions 10+11
  shipped together in commit f9388c8; live-verified (apex 200, `/invito` 307, new
  bundle `index-G96iAOqb.js` with hero AVIF picture + disabled-form banner,
  hero assets 200 `image/avif|webp`, `_headers` immutable caching live,
  e2e **18/18** both projects, local ports were free again).
- **Icon petrol backgrounds removed & visual polish (2026-11-29, session 11)**:
  - Removed `bg-primary/10` from [InfoIcon.tsx](file:///home/acwazz/Scrivania/personal/wedding/website/src/components/InfoIcon.tsx) (`h-9 w-9`, `stroke-width={1.75}`) and [Rsvp.tsx](file:///home/acwazz/Scrivania/personal/wedding/website/src/sections/Rsvp.tsx) success Heart badge (`border border-border/80`).
  - Visual polish across sections: vertical gradient overlay + frosted glass secondary CTA in `Hero.tsx`; gold hairline dividers (`w-12 bg-accent/50`) under section headings; `bg-secondary/20 border-t` on `InfoUtili` to separate from `Program`, `md:col-span-2` on IBAN card to eliminate empty grid cell on desktop, subtle card hover shadow & tighter mobile padding (`p-6 sm:p-8`); smoother `Header.tsx` scroll shadow & 44px mobile menu button.
  - Verified: typecheck+lint clean, `vite build` OK (19.72 kB gzip JS, 7.64 kB gzip CSS), e2e `enabled` project **17/17** passed (including new `info utili icons have no colored background` test); `disabled` project (port 5174) hit an external process already bound to `:5174`. → released as **`website-0.5.0`**.
- **Hero single-line subtitle, image compression & mobile-first optimizations (2026-11-29, session 10)**:
  - `Hero.tsx`: removed `max-w-md` and applied `whitespace-nowrap text-[clamp(0.75rem,3.4vw,1.25rem)]` with `mx-1.5 sm:mx-3` around `·` so `"Sabato 10 aprile 2027 · Villa Grant, Roma"` stays on a single line from 320px up to desktop without overflow.
  - Hero image: replaced 3.9 MB `hero.png` in bundle with responsive `<picture>` (`800w` + `1537w` in AVIF 123K/367K + WebP 134K/471K + JPEG 480K fallback, `sizes="100vw"`, `decoding="async"`, `fetchpriority="high"`, accurate `1537×1023` dimensions). `hero.png` kept as unbundled lossless master.
  - Mobile-first polish: `min-h-svh` on Hero; non-render-blocking Google Fonts (`preload` + `media="print" onload="this.media='all'"` + `<noscript>`) in `index.html`; explicit `width={192} height={162}` + `decoding="async"` on Header/Footer monograms (`loading="lazy"` on Footer); `public/_headers` for immutable `/assets/*` caching on Cloudflare Workers Assets.
  - Verified: TDD red→green, e2e **17/17** (2 new hero tests), typecheck+lint clean, vite build OK (19.49 kB gzip JS, 7.06 kB gzip CSS). Unreleased — ships with the next `website-*` tag. → shipped as **`website-0.5.0`**.
- **App.tsx reorganized into sections/ + components/ (2026-09-17, session 9)**:
  the 822-line `website/src/App.tsx` was split — pure refactor, zero behavior
  change, code moved verbatim. New layout: `src/sections/` (Header, Hero,
  Program, InfoUtili, Rsvp, Footer — one file each, each owning its section
  data: `navLinks`, `schedule`, `IBAN`/Villa Grant coords, `RSVP_*` env gates)
  + `src/components/` (Counter stepper, InfoIcon badge) + `App.tsx` = 35-line
  composition root (`__appReady` onMount kept there). Cross-folder imports
  via the `@/` alias (tsconfig `paths` + vite `resolve.tsconfigPaths` were
  already configured but unused until now). Verified: typecheck+lint clean,
  e2e **15/15**, vite build OK (19.27 kB gzip, unchanged). Unreleased —
  ships with the next `website-*` tag.
- **InfoUtili card headers restyled (2026-09-17, session 8)**: icons now sit
  **left of each card title** (icon badge + h3 in `flex items-center gap-4`
  row, `mt-4` dropped from h3, badge got `shrink-0`) in all 4 cards — TDD,
  new e2e `info utili icons sit left of the card titles` (geometric check:
  icon right ≤ title left + vertical overlap) red→green, suite **15/15**,
  mobile overflow guards still green, typecheck+lint clean. Released with the
  migration as `website-0.4.0`, live-verified.
- **Website migrated React → SolidJS + lefthook pre-commit added (2026-09-17,
  session 7)**: TanStack Start/React SSR → **SolidJS 1.9 SPA**, client-rendered
  and served as **Workers static assets** (assets-only `wrangler.jsonc` +
  `public/_redirects` `/invito` → 307; client fallback in `entry.tsx`).
  SSR worker bundle 983 KiB → **19 KiB gzip** static JS. ALL React deps removed
  (react, react-dom, @tanstack/*, @types/react*, @vitejs/plugin-react,
  eslint-plugin-react-hooks/-refresh, @cloudflare/vite-plugin, vaul, rolldown
  override); added solid-js, lucide-solid (deep imports only), vite-plugin-solid.
  Root **lefthook** pre-commit, glob-gated per component: website→typecheck+lint,
  backend→pytest, infra→uv lock+py_compile. Post-migration fixes found by
  dry-run: missing `compatibility_date` in wrangler.jsonc (CI deploy would have
  failed) + stale `.wrangler/deploy/config.json` SSR redirect (deleted, local
  cache). Full suite green: typecheck+lint, build, e2e 14/14 (specs unchanged,
  framework-agnostic), pytest 13/13, infra check, `lefthook run pre-commit
  --all-files` 3/3. Released with the InfoUtili icon change as
  **`website-0.4.0`** — pipeline green (run 35198732552, 2026-09-17),
  live-verified (apex 200, `/invito` → 307, bundle = new Solid SPA:
  `card-icon`/`shrink-0` + RSVP-disabled banner present, no React/TanStack).
**ALL THREE PIPELINES GREEN (2026-09-16)** — workers + infra deployed live:
`infra-0.1.1`, `backend-0.1.1`, `website-0.1.0` tags all `completed success`.

- **Zone `emanuelelicia.it` was added manually to CF** (before pipeline ran) →
  `pulumi up` failed (error 1061 zone exists) → fixed via
  `pulumi import cloudflare:index/zone:Zone wedding e767a985d5eb48d7237584bf7f0e4217`
  (zone id e767a985d5eb48d7237584bf7f0e4217). Zone in state now, protected.
- **WorkersCustomDomain**: blocked by parking-era DNS (domain was parked:
  parkingcrew NS junk, A records → 104.247.81.99). Deleted apex + api A
  records (ids 350882c2…, fc1033a6…, re-creatable) → domains created.
  Parking junk (subdomain NS/MX/TXT/CAA, www) left as-is, harmless.
- **Backend wrangler.jsonc**: `compatibility_date: 2026-09-15` → py3.14
  runtime; `python_dedicated_snapshot` RESTORED (unsupported only on old
  0.26.0a2/py312; needed — FastAPI startup 1387ms > 1000ms baseline limit).
  Vendor tree re-synced for py3.14: `uv python install
  cpython-3.14.2-emscripten-wasm32-musl` + `uv run pywrangler sync --force`
  (timestamp check skips otherwise) → cp314 pydantic_core wheel. Deployed:
  8.59 MiB / gzip 2.13 MiB, startup 1804ms (dedicated snapshot OK).
- **workers_dev: false** both configs (no workers.dev subdomain on account;
  "backend" unavailable; custom domains are the targets).
- Deployed: `wedding-backend` (version 603d53f0…), `wedding-website`
  (df60c867…), custom domains apex→website + api→backend. Zone `pending`
  until registrar NS switch → **kenia.ns.cloudflare.com / sevki.ns.cloudflare.com**.
- Backend Google secrets still NOT set (`wrangler secret put` ×3 per
  backend/README.md) → RSVP POST → 502 until then.
- 2026-09-15 verify notes below remain valid for dev flow; live `wrangler dev`
  + pywrangler claims were pre-py314 — dev now runs py314 runtime too.
- RSVP guests field (2026-09-16, session 3): range is now **1–15** and nothing
  is enforced while typing — onChange keeps raw value (`parseInt||0`, no
  `Math.max` clamp), validation only on submit ("tra 1 e 15"). e2e 9/9,
  typecheck+lint clean. **Backend deliberately left at 1–20** (user decision
  2026-09-16 — website-only enforcement, API stays lenient). Released as
  `website-0.2.4`, live-verified (max=15 input + new helper text on
  emanuelelicia.it, HTTP 200).
- RSVP guests UI (2026-09-16, session 4): number input replaced by `Counter`
  stepper component (user request, shadcn.io/counter style: minus/number/plus,
  sliding digit animation via tw-animate-css, no new deps — Framer Motion
  deliberately not added). Steps 0–15 (buttons disabled at bounds), 1 is never
  auto-enforced (0 reachable, submit validation "tra 1 e 15" unchanged),
  whole counter disabled when declining. e2e 9/9, typecheck+lint clean,
  SSR markup verified. Released as `website-0.2.5`, live-verified (counter
  markup on emanuelelicia.it).
- Card-ready changes (2026-09-16, session 5): RSVP deadline now **15 febbraio
  2027**; RSVP form **disabled in prod** (`VITE_RSVP_ENABLED="false"` in
  release-website.yml build env → `RSVP_ENABLED` gate → `<fieldset disabled>`
  + banner "A breve potrai confermare la tua presenza…" — dev/e2e unaffected,
  flip the workflow env + retag to re-enable); **`/invito` route** (beforeLoad
  redirect → `/`, participation cards print that URL — FE redirect, SSR 30x);
  InfoUtili cards got lucide icon badges (Shirt/Gem/Landmark/MapPin via
  `InfoIcon`). e2e 12/12 (new disabled spec on 2nd dev server :5174),
  typecheck+lint clean. Released as `website-0.3.0`, live-verified (form
  disabled + banner, deadline text, 4 card icons, `/invito` → HTTP 307 → `/`).
- Small-screen polish (2026-09-16, session 6): "in arrivo" tape was ~330px
  wide → **5px horizontal scroll at 320px** — mobile now `text-3xl
  tracking-[0.2em] px-6 py-3` (desktop unchanged via `md:`); hero h1
  `text-4xl sm:text-5xl md:text-7xl` (was text-5xl — wrapped raggedly on
  ≤375px phones). New e2e guards: no-overflow at 320/360/375 + tape-fits-
  timeline at 320/360 (offsetParent rect check). e2e 14/14, typecheck+lint
  clean. Released as `website-0.3.1`, live-verified (tape + hero classes in
  prod HTML).

## Repo layout
```
/               → AGENTS.md, README.md, justfile, memory-bank/, website/, backend/
website/        → SolidJS SPA landing page: src/, e2e/, configs, own justfile + wrangler.jsonc
backend/        → CF Python Worker: src/main.py, tests/ (pytest), pyproject.toml, wrangler.jsonc
```

## Known gaps / decisions pending
- OpenCode env (2026-09-16, later session): global plugins `@dietrichgebert/ponytail@4.10.0`
  and `opencode-caveman` fail to load on every server start (WARN in
  `~/.local/share/opencode/log/opencode.log`, e.g. ref err_9e3f9a47) — both implement
  the **V1** plugin API (function/object default export) while the running server is
  OpenCode **V2** (2.0.3), which requires `Plugin.define({ id, setup })`. Upstream:
  ponytail issue #863 + PR #864 (V2 support) open, not yet released. Not a wedding-repo
  issue (config lives in `~/.config/opencode/opencode.jsonc`, key `plugin`). Fix options
  presented to user; no action taken yet.
- ~~RSVP backend live but no Google creds~~ **DONE 2026-09-16**: OAuth secrets set
  (GOOGLE_CLIENT_ID/SECRET/REFRESH_TOKEN), live round-trip green
  (`POST /rsvp` → 200 → Sheet row). Whole stack LIVE end-to-end.
- py3.14 runtime notes: global `fetch` gone → `from workers import fetch`
  (guarded for tests, tests monkeypatch `main.fetch`); SDK fetch takes
  kwargs (`fetch(url, method=..., headers=..., body=...)`) not positional
  init dict — test fakes updated (`**init`). 502 path now logs
  `rsvp failed: <exc>` to `wrangler tail` (safe: no secrets in messages).
- OAuth setup gotchas (user hit all): consent screen test user needed;
  client must be **Web application** with redirect URI
  `https://developers.google.com/oauthplayground` (NO trailing slash —
  that's what playground sends; slash variant optional extra).
- No `.dev.vars` → live Google Sheets round-trip untested; e2e covers the
  website↔backend POST contract via mocks, unit tests cover Google auth+append flow.
- ~~Unused deps removed (react-hook-form, zod, shadcn ui kit, sonner, React Query)~~
  superseded by the SolidJS migration: **ALL React/TanStack deps gone** from
  website/package.json (react, react-dom, @tanstack/*, @types/react*,
  @vitejs/plugin-react, eslint-plugin-react-hooks/-refresh,
  @cloudflare/vite-plugin, vaul, rolldown override); icons now lucide-solid
  deep imports.
- `ALLOWED_ORIGIN` var in backend wrangler.jsonc is dead — CORS hardcoded
  `allow_origins=["*"]` in main.py. Wire it or delete var.
- API behavior change (accepted): bare OPTIONS (non-preflight) now 405 (starlette)
  instead of 204; browser preflights unaffected. Preflight = 200 (starlette 1.6),
  was 204 pre-FastAPI. Website unaffected (only preflight + POST used).

## Next likely steps
- When the couple is ready to receive RSVPs: flip `VITE_RSVP_ENABLED` to
  `"true"` (or remove it) in `.github/workflows/release-website.yml` and retag
  `website-*` — the form goes live; deadline shown is 15 febbraio 2027.
  (Backend stays 1–20 guests per user decision 2026-09-16.)

## CI/CD
- `.github/workflows/release-{infra,backend,website}.yml`: deploy on tag push
  `{component}-{semver}` (glob `{component}-*`). Infra: uv + Pulumi CLI (latest,
  ≥3.142 needed for uv toolchain) + `pulumi up --stack dev --yes`. Backend:
  pytest gate + `uv run pywrangler deploy`. Website: bun install + build
  (VITE_RSVP_ENDPOINT hardcoded api.emanuelelicia.it; VITE_RSVP_ENABLED="false"
  → RSVP form disabled in prod) + `bunx wrangler deploy`.
- **Infra state = Pulumi local (file://) backend, git-backed**: `pulumi login
  file://$PWD` in `infra/` → state in `infra/.pulumi/` (committed to git;
  `.attrs`/`.bak` churn gitignored via `infra/.gitignore`). Release-infra
  commits state back to default branch after `pulumi up` (poor-man's remote
  backend). No PULUMI_ACCESS_TOKEN needed. Only repo secret: `CLOUDFLARE_API_TOKEN`.
- `PULUMI_CONFIG_PASSPHRASE=local` hardcoded (justfile export + CI env) —
  state/config hold no secrets. Rotate if real secrets ever added.
- Ceiling: concurrent infra releases race on state push (non-ff push fails
  loudly, rerun). Fine for solo project.
- `infra/justfile`: `login` recipe + deps on up/preview/destroy, `--stack dev`
  explicit. Stack `dev` bootstrapped 2026-09-16 (preview diff clean: 4 creates).

