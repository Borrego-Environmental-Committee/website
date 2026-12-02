# Borrego Environmental Committee

This Astro site has three public pages: Home, About Us, and Email Updates.

## Run locally

Use Node.js 24 LTS and npm.

```sh
npm install
npm run dev
npm run build
npm run verify
```

For GitHub Pages, run the build and verification with the same `SITE_URL` and `SITE_BASE`. The deployment workflow sets both from GitHub Pages.

## Add an email update

In `src/pages/email-updates.astro`, add the date, subject, and full message above the previous update. Add a corresponding dated link to the list at the top and give the new article a matching ID. Remove copied email formatting and recipient-specific links. Keep time-sensitive statements inside their dated updates, then check the archive layout and links on a phone.

Use only photographs Tammy supplies. Place the optimized copies in `public/images/` and write descriptive alt text.

## Publish

The existing GitHub Actions workflow builds and checks the website before deploying to GitHub Pages. The repository’s Pages source must be set to GitHub Actions. After approval, verify the three pages and the Right of Entry map link on the published site.
