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



All colors are CSS variables at the top of `style.css` (`--ivory`, `--sage`, `--teal`, `--navy`, …). Fonts are Fraunces
(headings), Inter (body) and JetBrains Mono (labels), loaded from Google Fonts in the `<head>` of `index.html`.
Animations automatically turn off for visitors who have "reduce motion" enabled.
