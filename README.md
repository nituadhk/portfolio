# Nitu Adhikari — Research Portfolio

A single-page, scrolling research portfolio built with plain **HTML, CSS and JavaScript** (no frameworks, no build step).
Open `index.html` in a browser to view it locally.

```
MsNITU/
├── index.html        ← all content (six sections)
├── style.css         ← all styling — palette is at the top (section 01)
├── script.js         ← menu, active-section highlight, filters, case studies, media viewer
├── README.md
└── asset/
    ├── cv/
    │   └── Nitu_Adhikari_CV.pdf          ← used by every "Download CV" button
    ├── images/
    │   └── favicon.svg                    ← browser-tab logo
    │                                        (optional later: hero.jpg, portrait.jpg, social-preview.jpg)
    └── projects/
        ├── p01-lid-retrofits/             ← current research (featured)
        ├── p02-crest-ef5/
        ├── p03-aquifer-calibration/
        ├── p04-grid-convergence/
        ├── p05-treatment-wetland/
        ├── p06-rainwater-harvesting/
        ├── p07-runoff-calculator/
        ├── p08-hispid-hare/
        └── p09-bs-thesis/
```

## Page structure

| # | Section | What lives there |
|---|---------|------------------|
| 01 | Home | Name, one-line identity, short intro, two buttons, watershed visual |
| 02 | Research & Projects | Research approach, 4 themes, 9 filterable projects with expandable case studies |
| 03 | Technical Expertise | 7 grouped capability cards (expand for methods/instruments) |
| 04 | Experience & Education | Timeline (current roles emphasized, earlier roles collapsed), education, teaching |
| 05 | Publications & Recognition | Articles with DOI links, talks, awards, affiliations, service, workshops, certifications |
| 06 | Contact | Email, LinkedIn, CV, location, languages |

Each case study uses the same four blocks: **Question → Approach → Results → Tools**.

## Adding reports and images to a project (later)

1. Copy files into that project's folder, e.g. `asset/projects/p02-crest-ef5/`
   Suggested names: `fig-01.png`, `fig-02.jpg`, `report.pdf` (lower-case, no spaces).
2. In `index.html`, search for **`MEDIA SLOT · P02`**.
3. Just below it, delete the two marker lines:
   - `<!-- MEDIA START`
   - `MEDIA END -->`
4. Make the file names in the block match your files, edit the captions, and delete any figure/report you don't have.

That's all — no JavaScript changes. Figures open in a full-screen gallery (← → keys work); PDFs open in an embedded viewer
with an "Open" button (on phones, PDFs open in the phone's own viewer).

**Image tips:** export figures as `.png` (charts, diagrams) or `.jpg` (photos), about 1600 px wide, under ~500 KB each.

**Card cover image (optional):** each project card has a contour-pattern placeholder. To use a photo instead, follow the
comment inside that card's `project-thumb` block.

**Calculator (P07):** there is a separate `LIVE APP LINK · P07` block for a "Launch calculator" button.

## Adding a new project

Copy any `<article class="project">…</article>` block, change the ids (`p10`, `cs-p10`), set `data-cat` to one or more of
`stormwater water nbs tools ecology`, and create `asset/projects/p10-short-name/`.

## Things to check before publishing (search `TODO` in index.html)

- PeerJ DOI link (`10.7717/peerj.20421`) — confirm it opens the right article.
- B.S. thesis (P09) results — add one or two key findings.
- After publishing, put the real site URL in the `og:` social-preview tags in the `<head>`.
- Phone number is intentionally hidden (commented out in the Contact section).

## Publishing on GitHub Pages

1. Create a GitHub repository (e.g. `nitu-adhikari` or `<username>.github.io` for a root URL).
2. Upload the **contents** of `MsNITU/` (so `index.html` sits at the top level of the repo).
3. Repository → **Settings → Pages** → Source: *Deploy from a branch* → Branch: `main`, folder `/ (root)` → Save.
4. After a minute the site is live at `https://<username>.github.io/<repo>/`.

Note: GitHub does not upload empty folders. Each project folder contains a hidden `.gitkeep` file so the folder structure is
kept; you can delete it once real files are added.

## Customizing the look

All colors are CSS variables at the top of `style.css` (`--ivory`, `--sage`, `--teal`, `--navy`, …). Fonts are Fraunces
(headings), Inter (body) and JetBrains Mono (labels), loaded from Google Fonts in the `<head>` of `index.html`.
Animations automatically turn off for visitors who have "reduce motion" enabled.
