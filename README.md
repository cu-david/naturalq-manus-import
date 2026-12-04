# NaturalQ (`naturalq.ai`) — Manus Web-to-App Funnel & Universal Links Update (`1.0.63`)

## Instructions for Manus Agent
Apply all 6 files in this repository directly onto the root of the **`naturalq-landing`** Manus WebDev project (do **not** copy any `manus-storage` directory; keep Manus's existing asset storage untouched):

### Quick 1-Command Apply (from `naturalq-landing` project root)
```bash
git clone https://github.com/cu-david/naturalq-manus-import.git /tmp/nq-manus-update
cp -R /tmp/nq-manus-update/client/* ./client/
mkdir -p ./client/public/.well-known
cp /tmp/nq-manus-update/client/public/.well-known/apple-app-site-association ./client/public/.well-known/apple-app-site-association
cp -R /tmp/nq-manus-update/server/* ./server/
rm -rf /tmp/nq-manus-update
pnpm check && pnpm build
```

### Exact Files Included (6 files)
1. **`client/public/.well-known/apple-app-site-association`** — Apple Universal Links manifest for Team ID + Bundle ID `NKU7D99LL8.ai.naturalq.app` (`/natural/*`, `/home*`, `/download*`, `/articles/*`).
2. **`server/index.ts`** — Serves `/.well-known/apple-app-site-association` with explicit `Content-Type: application/json` (required by Apple's CDN validator) and issues an instant server-side `302` redirect on `/download` to `https://apps.apple.com/app/apple-store/id6765615828?pt=128111881&ct=ig_bio&mt=8`.
3. **`client/index.html`** — Adds `app-argument=https://naturalq.ai/` to the Safari Smart App Banner `<meta name="apple-itunes-app">` tag and adds an inline `<head>` `/download` redirect so Instagram WebView visitors bounce to the App Store in `<20ms` without waiting for the JS bundle.
4. **`client/public/download/index.html`** — Static fallback App Store redirect page (`ct=ig_bio`).
5. **`client/src/components/StickyAppBar.tsx`** — Persistent, dismissible mobile bottom CTA bar (*"Scan tea labels & check your meds privately — Get Free App"*, `ct=web_sticky`).
6. **`client/src/App.tsx`** — Mounts `<StickyAppBar />` globally inside `<TooltipProvider>`.

### Post-Apply Verification for Manus
1. Run `pnpm check && pnpm build` (verified 0 TypeScript errors).
2. Create a checkpoint and **Publish** to `naturalq.ai`.
3. Verify `curl -I https://naturalq.ai/.well-known/apple-app-site-association` returns `200` with `Content-Type: application/json`, and `curl -I https://naturalq.ai/download` redirects cleanly to the App Store URL.
