# Hosting frostactive.com (Hostinger)

frostactive.com is served from Hostinger's `public_html`, which deploys the **`hostinger`** branch.

## The one rule

**Do not edit the `hostinger` branch.** It is generated. Every push to `main` or
`launch/aura-static-pages` rebuilds it from the source and replaces its files, so
edits made there are lost on the next build.

If someone does commit to `hostinger` by hand, the next build stops with a warning instead of
overwriting it. Copy the change into the source, push, then re-run "Hostinger build" from the
Actions tab with **force** ticked.

Make changes here instead, on `launch/aura-static-pages` (or `main`):

| To change | Edit |
|---|---|
| New-design pages (homepage, about, community, prebook, teams, science, gallery, contact, policies, water calculator, editions) | `public/*.html`, `public/editions/*.html` |
| Their images, video, 3D files | `public/images/`, `public/video/`, `public/js/`, `public/models/` |
| React pages (blogs, invest, sessions, login …) | `src/` |
| Redirects, clean URLs, caching (`.htaccess`) | `scripts/build-hostinger.mjs` |

Then push. GitHub Actions ("Hostinger build") runs `npm run build:hostinger`, commits the
result to `hostinger`, and attaches `frostactive-public_html.zip` to the run.

## Build locally

```
npm ci
npm run build:hostinger
```

Output: `build/public_html/` (upload its contents to `public_html`) and
`build/frostactive-public_html.zip`.

## Form endpoints (Google Apps Script web apps)

| Form | Sheet |
|---|---|
| All lead forms (email + summary) | Master sheet `AKfycbxqXNa5…` |
| Pre-book (every field) | `PREBOOK_ENDPOINT` in `public/prebook.html` |
| Teams enquiry (every field) | `sheet:` in the `frostForm({form: 'teamsForm' …})` call in `public/teams.html` |
| Homepage "Stay close" | `EMAIL_SHEET_ENDPOINT` in `public/how.html` |
| Water Intake Calculator | Sheet 1 + master sheet, in `public/waterintakecalculator.html` |
