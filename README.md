# Prism ESG

**Live demo: [collin-hanson.github.io/prism-esg](https://collin-hanson.github.io/prism-esg/)**

A climate financial risk screener that benchmarks 10 major public companies across 5 financially-framed climate metrics — Carbon Intensity, Renewable Energy %, CDP Climate Score, SBTi Status, and MSCI ESG Rating.

Built for non-analysts: click any company for a deep dive with a radar chart and a plain-English financial risk summary, or browse by sector to see who's leading and who's lagging.

## Features

- **Overview** — sortable benchmark grid across all 10 companies and 5 metrics
- **Company Deep Dive** — radar chart + written risk analysis per company
- **Sector View** — leaders and laggards grouped by sector
- **Data & Sources** — full citation trail for every figure (SEC 10-Ks, CDP, SBTi, MSCI)

## Data

All figures sourced from primary disclosures — company sustainability reports, SEC filings, CDP, and SBTi — with ratings cross-referenced against public aggregators where direct access is restricted. See the in-app **Data & Sources** tab for the full methodology and per-company citations. Data reflects the 2023 reporting year.

## Tech

Static site — HTML, CSS, and vanilla JavaScript, charting via [Chart.js](https://www.chartjs.org/). No build step; open `index.html` directly or serve the repo root.

## Author

Built by [Collin Hanson](https://www.linkedin.com/in/collinhanson) · LEED Green Associate · B.S. Sustainability & Coastal Resilience
