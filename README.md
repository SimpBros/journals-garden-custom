# Journals Garden — bulk custom journals

Standalone offer for churches, schools, small businesses, and teams. No spend was required to set this up. Nothing has been emailed to prospects.

## The page

Site source: `site/` (open `site/index.html` locally).

Public repo: https://github.com/SimpBros/journals-garden-custom

Intended live URL, once Pages is on:

https://simpbros.github.io/journals-garden-custom/

The repo and a GitHub Actions workflow are already in place. Pages is not enabled yet (the Actions token cannot turn it on). Nate can do this in about 30 seconds, with no spend:

1. Open [the repo’s Pages settings](https://github.com/SimpBros/journals-garden-custom/settings/pages).
2. Under “Build and deployment,” set Source to **GitHub Actions**.
3. Re-run the “Deploy to GitHub Pages” workflow, or push any small commit. The site should then appear at the URL above.

## What’s here

- `PRODUCTS.md` — the eight journals and why the old KDP gift notebooks were not used
- `PRICING.md` — 25 / 50 / 100 / 250 price sheet
- `FULFILLMENT.md` — KDP vs Lulu vs Mixam vs BookBaby vs Bookvault
- `interiors/` — print-ready 108-page 6×9 PDFs
- `covers/` — front-cover PDFs with a logo plate
- `site/` — the inquiry page (catalog, pricing, sample, form)
- `site/samples/journals-garden-custom-sample.pdf` — 13-page preview
- `outreach/prospects.csv` — 40 Omaha / Elkhorn (and one Bellevue) prospects with public emails
- `outreach/email-templates.md` — church, school, and business drafts, plus a two-step follow-up. **Drafts only. Do not send until Nate approves.**
- `scripts/build_journals.py` — regenerates interiors, covers, and previews

## What Nate still needs to do

- **GitHub sign-in (free):** turn on Pages as described above, so the public URL works.
- **Approve outreach** before any email goes out under his name. Put the live page URL into the templates once Pages is on.
- **Optional, free, two minutes:** create a Formspree form and paste the form id into `site/config.js` (and the same file in the GitHub repo) as `JOURNALS_GARDEN_FORMSPREE_ID`. Until then, the form copies the inquiry to the clipboard.
- No new domain, no ads, and no printer payment until a customer has approved a proof and paid the 50% deposit. A Mixam account is free to open at that point.
