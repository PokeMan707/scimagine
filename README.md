# Scimagine

An open-source scientific illustration gallery and browser vector studio built with **React**, **TypeScript**, **Tailwind CSS**, and **Fabric.js**.

## Integrated Open Asset Libraries (23 Sources)

| Source | Focus | License |
| --- | --- | --- |
| **Built-in Starter Pack** | 22 offline biomedical SVGs | CC0 1.0 |
| **[Bioicons](https://bioicons.com/)** (`duerrsimon/bioicons`) | 2,800+ biology, chemistry, and labware SVGs | CC0 / CC BY / MIT / BSD |
| **[NIH BioArt Source](https://bioart.niaid.nih.gov/)** (via Wikimedia Commons) | 1,570+ NIAID biomedical vectors | Public Domain |
| **[Reactome Icon Library](https://www.reactome.org/icon-lib)** | Pathway, organelle, protein, receptor, and therapeutic SVGs | CC BY 4.0 |
| **[DBCLS Togo Gallery](https://togotv.dbcls.jp/en/pics.html)** (via Wikimedia Commons) | 1,630+ life-science cell lines, organisms, and instruments | CC BY 4.0 |
| **[Servier Medical Art](https://smart.servier.com/)** (via Wikimedia Commons) | 3,310+ anatomy, medical, and cellular illustrations | CC BY 4.0 |
| **[Health Icons](https://healthicons.org/)** (`resolvetosavelives/healthicons`) | 1,000+ clinical, anatomy, and public-health SVGs | CC0 1.0 |
| **[PhyloPic](https://www.phylopic.org/)** (`api.phylopic.org`) | Vector organism and taxonomic silhouettes | CC0 / CC BY |
| **[SwissBioPics](https://www.swissbiopics.org/)** | Subcellular organelle SVGs across kingdoms | CC BY 4.0 |
| **[SciDraw](https://scidraw.io/)** | Neuroscience, animal models, and apparatus SVGs with DOIs | CC BY 4.0 / CC0 |
| **[PubChem 2D Molecules](https://pubchem.ncbi.nlm.nih.gov/)** | Live compound/CID lookup for 2D chemical structures | Public Domain |
| **[LabIcons](https://github.com/Center-for-Proteomics-and-Metabolomics/LabIcons)** | Analytical proteomics & UHPLC equipment depictions | CC BY 4.0 |
| **[SBGN Standard Glyphs](https://sbgn.github.io/)** (`sbgn/glyph-files`) | Systems Biology Graphical Notation pathway glyphs | CC0 1.0 |
| **[Wikimedia Chemistry SVGs](https://commons.wikimedia.org/wiki/Category:SVG_chemistry)** | 158 chemistry glassware, reaction & orbital vectors | CC0 / CC BY / CC BY-SA |
| **[Wikimedia Physics SVGs](https://commons.wikimedia.org/wiki/Category:SVG_physics_icons)** | 88 physics, optics & mechanics vector icons | CC0 / CC BY / CC BY-SA |
| **[Wikimedia Biology Icons](https://commons.wikimedia.org/wiki/Category:SVG_biology_icons)** | 134 biology & anatomical SVG icons | CC0 / CC BY / CC BY-SA |
| **[GHS Hazard Pictograms](https://commons.wikimedia.org/wiki/Category:GHS_pictograms)** | 36 chemical & lab safety hazard symbols | Public Domain |
| **[Iconify](https://iconify.design/)** (`api.iconify.design`) | 200,000+ open icons (Medical Icons, Tabler, MDI, Solar) | MIT / Apache 2.0 / CC BY |
| **[StrangeIcons v3](https://github.com/indigoscipio/strangeicons-v3)** | 6,490+ clinical and biotech icons across 6 families | MIT |
| **[ScienceIcons](https://github.com/continuous-foundation/scienceicons)** | 67 open-science & publishing SVGs (Jupyter, arXiv, DOI) | MIT |
| **[Academicons](https://github.com/jpswalsh/academicons)** | 160+ scholarly badges (ORCID, bioRxiv, Scholar) | SIL OFL 1.1 / MIT |
| **[OpenHuman Icons](https://github.com/medhuelabs/openhuman-icons)** | Clinical and human anatomy vector icons | ISC |
| **[GeneMANIA Bio-Icons](https://github.com/GeneMANIA/bio-icons)** | Bioinformatics and organism vector icons | LGPL 3.0 |

Plus **Import Local SVG / PNG** in Figure Studio for any downloaded files from IAN Symbol Libraries, Sciicons, Science Figures, or SVG Repo.

## Quick Start

```bash
npm install
npm run dev
```

## Scripts

- `npm run dev` — Start the Vite development server (includes `/scidraw-api` proxy)
- `npm run typecheck` — Run strict TypeScript type-checking (`tsc --noEmit`)
- `npm test` — Run unit tests (`vitest run`)
- `npm run build` — Type-check and create a production bundle in `dist/`
- `npm run sync:packs -- --source scidraw --limit 24` — Snapshot SciDraw, NIH BioArt, or DBCLS into `public/packs/`
- `npm run sync:bioicons -- --limit 50 --category Cell_culture` — Snapshot a local subset of Bioicons into `public/bioicons/`

## Licensing

- **Code:** Licensed under the [MIT License](./LICENSE).
- **Assets:** Each asset retains its upstream open license (`CC0`, `Public Domain`, `CC BY 3.0/4.0`, `CC BY-SA`, `MIT`, `Apache 2.0`, `SIL OFL 1.1`, `ISC`, `BSD`, or `LGPL 3.0`), automatically tracked in the Figure Attribution panel.
