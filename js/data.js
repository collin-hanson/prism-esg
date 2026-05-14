// ============================================================
// PRISM ESG — data.js
// This is the ONLY file you need to update each year.
// Update company data when new sustainability reports drop.
// Then export ESG Dashboard sheet as CSV and upload to GitHub.
// ============================================================

const SECTORS = ["Technology", "Financial Services", "Energy", "Consumer", "Real Estate"];

const SECTOR_COLORS = {
  "Technology":         "#60d4f0",
  "Financial Services": "#c8f060",
  "Energy":             "#f0b060",
  "Consumer":           "#f060a0",
  "Real Estate":        "#9060f0",
};

// ── COMPANY DATA ─────────────────────────────────────────────
// carbonIntensity : Scope 1+2 MT CO₂e / $M revenue
// renewPct        : % of operations electricity from renewables
// cdpScore        : A / A- / B / B- / C / D / F / NR
// sbti            : "Validated" / "Committed" / "None"
// msci            : AAA / AA / A / BBB / BB / B / CCC
// sources         : short labels shown as chips on Company Dive
// riskContext     : pre-written 3-sentence financial risk summary
// citations       : full source details shown on Data & Sources page

const DATA = [
  {
    name: "Microsoft",
    ticker: "MSFT",
    sector: "Technology",
    carbonIntensity: 2.54,
    renewPct: 100,
    cdpScore: "A",
    sbti: "Validated",
    msci: "AAA",
    sources: [
      "2024 Microsoft ESG Data Fact Sheet",
      "CDP 2023",
      "SBTi Dashboard",
      "MSCI / KnowESG",
    ],
    riskContext:
      "Microsoft's market-based Scope 1+2 emissions of 538,094 MT CO₂e divide against $212B in revenue — one of the lowest carbon intensities in this benchmark. The critical financial risk is AI-driven data center energy demand: absolute location-based emissions rose 30% in FY2024 despite 100% renewable electricity procurement, putting the 2030 carbon-negative commitment under pressure and raising long-term capital allocation questions for investors. Clean energy supply may not keep pace with hyperscale infrastructure growth, making this a key risk to monitor annually.",
    citations: [
      { metric: "Carbon Intensity", value: "2.54 MT CO₂e / $M", source: "Microsoft 2024 ESG Data Fact Sheet — S1+S2 market-based 538,094 MT CO₂e", url: "https://cdn-dynmedia-1.microsoft.com/is/content/microsoftcorp/microsoft/msc/documents/presentations/CSR/2024-Environmental-Sustainability-Report-Data-Fact.pdf" },
      { metric: "Revenue", value: "$211,915M FY2023", source: "Microsoft FY2023 10-K — SEC EDGAR", url: "https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=MSFT&type=10-K" },
      { metric: "Renewable Energy", value: "100%", source: "Microsoft 2024 Environmental Sustainability Report — 100% via PPAs/RECs", url: "https://www.microsoft.com/en-us/corporate-responsibility/sustainability/report" },
      { metric: "CDP Score", value: "A", source: "CDP Climate Disclosure 2023", url: "https://www.cdp.net/en/responses" },
      { metric: "SBTi Status", value: "Validated", source: "SBTi Companies Taking Action Dashboard", url: "https://sciencebasedtargets.org/companies-taking-action" },
      { metric: "MSCI Rating", value: "AAA", source: "MSCI ESG Ratings via KnowESG.com", url: "https://knowesg.com" },
    ],
  },

  {
    name: "Apple",
    ticker: "AAPL",
    sector: "Technology",
    carbonIntensity: 0.15,
    renewPct: 100,
    cdpScore: "A",
    sbti: "Validated",
    msci: "AAA",
    sources: [
      "Apple Environmental Progress Report 2023",
      "CDP 2023",
      "SBTi Dashboard",
      "MSCI / KnowESG",
    ],
    riskContext:
      "Apple's own-operations carbon intensity is exceptionally low at 0.15 MT/$M — a direct result of 100% renewable electricity across all owned facilities since 2018. The dominant financial risk is Scope 3: manufacturing accounts for 59% of Apple's total carbon footprint, and the validated SBTi target requires decarbonizing a supply chain spanning 320+ suppliers in 30 countries, creating meaningful execution and cost risk over the next decade. Progress on supplier renewable energy has been strong, but the pace of decarbonization must accelerate to meet the 2030 carbon-neutral commitment.",
    citations: [
      { metric: "Carbon Intensity", value: "0.15 MT CO₂e / $M", source: "Apple Environmental Progress Report 2023 (FY2022 data) — S1+S2 market-based ~58,220 MT CO₂e", url: "https://www.apple.com/environment/pdf/Apple_Environmental_Progress_Report_2023.pdf" },
      { metric: "Revenue", value: "$394,328M FY2022", source: "Apple FY2022 10-K — SEC EDGAR", url: "https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=AAPL&type=10-K" },
      { metric: "Renewable Energy", value: "100%", source: "Apple Environmental Progress Report 2023 — 100% renewable for all owned/operated facilities", url: "https://www.apple.com/environment" },
      { metric: "CDP Score", value: "A", source: "CDP Climate Disclosure 2023", url: "https://www.cdp.net/en/responses" },
      { metric: "SBTi Status", value: "Validated", source: "SBTi Companies Taking Action Dashboard", url: "https://sciencebasedtargets.org/companies-taking-action" },
      { metric: "MSCI Rating", value: "AAA", source: "MSCI ESG Ratings via KnowESG.com", url: "https://knowesg.com" },
    ],
  },

  {
    name: "JPMorgan Chase",
    ticker: "JPM",
    sector: "Financial Services",
    carbonIntensity: 0.75,
    renewPct: 23,
    cdpScore: "B",
    sbti: "Committed",
    msci: "A",
    sources: [
      "JPMorgan Chase 2023 ESG Report",
      "CDP 2023",
      "SBTi Dashboard",
      "MSCI / KnowESG",
    ],
    riskContext:
      "JPMorgan's own operational footprint is modest, but its financial risk is concentrated in its fossil fuel financing portfolio — the largest of any US bank. With an SBTi commitment (not yet validated) and only 23% renewable electricity in its own operations, the bank faces growing regulatory pressure under financed-emissions disclosure requirements and increasing investor scrutiny on alignment with net-zero pathways. In late 2024, JPMorgan backed away from its 2030 operational emissions reduction target, a move that drew significant ESG investor attention.",
    citations: [
      { metric: "Carbon Intensity", value: "0.75 MT CO₂e / $M", source: "JPMorgan Chase 2023 ESG Report + Tracenable — S1+S2 market-based ~118,936 MT CO₂e", url: "https://www.jpmorganchase.com/content/dam/jpmc/jpmorgan-chase-and-co/documents/jpmc-esg-report-2023.pdf" },
      { metric: "Revenue", value: "$158,104M FY2023", source: "JPMorgan Chase FY2023 10-K — SEC EDGAR", url: "https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=JPM&type=10-K" },
      { metric: "Renewable Energy", value: "23%", source: "JPMorgan Chase 2023 ESG Report — 23% renewable electricity as of 2023", url: "https://www.jpmorganchase.com/content/dam/jpmc/jpmorgan-chase-and-co/documents/jpmc-esg-report-2023.pdf" },
      { metric: "CDP Score", value: "B", source: "CDP Climate Disclosure 2023", url: "https://www.cdp.net/en/responses" },
      { metric: "SBTi Status", value: "Committed", source: "SBTi Companies Taking Action Dashboard — committed, not yet validated", url: "https://sciencebasedtargets.org/companies-taking-action" },
      { metric: "MSCI Rating", value: "A", source: "MSCI ESG Ratings via KnowESG.com", url: "https://knowesg.com" },
    ],
  },

  {
    name: "Bank of America",
    ticker: "BAC",
    sector: "Financial Services",
    carbonIntensity: 0.70,
    renewPct: 100,
    cdpScore: "A",
    sbti: "Committed",
    msci: "AA",
    sources: [
      "BofA 2023 Performance Data Summary",
      "CDP 2023",
      "SBTi Dashboard",
      "MSCI / KnowESG",
    ],
    riskContext:
      "Bank of America leads US banking peers on climate disclosure quality, with a CDP A score and 100% renewable electricity procurement since 2019. The key remaining risk is its SBTi commitment covering financed emissions, which must be validated within 24 months to maintain credibility with ESG-mandated institutional investors — failure to validate would represent a meaningful reputational and cost-of-capital risk. Its position as a relative leader in banking ESG governance gives it a structural advantage in attracting ESG-focused institutional capital.",
    citations: [
      { metric: "Carbon Intensity", value: "0.70 MT CO₂e / $M", source: "Bank of America 2023 Performance Data Summary — S1+S2 market-based ~68,820 MT CO₂e", url: "https://about.bankofamerica.com/report-center/esg" },
      { metric: "Revenue", value: "$98,581M FY2023", source: "Bank of America FY2023 10-K — SEC EDGAR", url: "https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=BAC&type=10-K" },
      { metric: "Renewable Energy", value: "100%", source: "BofA 2023 Proxy + ESG Report — 'purchase renewable energy to meet 100% of our needs'", url: "https://about.bankofamerica.com/report-center/esg" },
      { metric: "CDP Score", value: "A", source: "CDP Climate Disclosure 2023", url: "https://www.cdp.net/en/responses" },
      { metric: "SBTi Status", value: "Committed", source: "SBTi Companies Taking Action Dashboard — committed, not yet validated", url: "https://sciencebasedtargets.org/companies-taking-action" },
      { metric: "MSCI Rating", value: "AA", source: "MSCI ESG Ratings via KnowESG.com", url: "https://knowesg.com" },
    ],
  },

  {
    name: "Chevron",
    ticker: "CVX",
    sector: "Energy",
    carbonIntensity: 268.7,
    renewPct: 3,
    cdpScore: "C",
    sbti: "None",
    msci: "A",
    sources: [
      "Chevron 2023 Sustainability Performance Data",
      "CDP 2023",
      "SBTi Dashboard",
      "MSCI / KnowESG",
    ],
    riskContext:
      "Chevron carries substantial transition risk with 268.7 MT CO₂e per $M revenue, 3% renewable electricity, and no SBTi commitment — a profile that signals high exposure to a future carbon price. Its MSCI A rating reflects adequate governance relative to oil and gas peers, but the absence of science-based targets and minimal clean energy investment in own operations positions it as more vulnerable than integrated peers who are actively diversifying their energy mix. Investors are increasingly using SBTi status as a proxy for long-term capital allocation discipline, making Chevron's lack of commitment a growing risk factor.",
    citations: [
      { metric: "Carbon Intensity", value: "268.7 MT CO₂e / $M", source: "Chevron 2023 Sustainability Performance Data + Tracenable — S1+S2 operational ~54M MT CO₂e", url: "https://www.chevron.com/sustainability/performance" },
      { metric: "Revenue", value: "$200,994M FY2023", source: "Chevron FY2023 10-K — SEC EDGAR", url: "https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=CVX&type=10-K" },
      { metric: "Renewable Energy", value: "~3%", source: "Chevron 2023 Sustainability Report — minimal renewable electricity in own operations", url: "https://www.chevron.com/sustainability/performance" },
      { metric: "CDP Score", value: "C", source: "CDP Climate Disclosure 2023", url: "https://www.cdp.net/en/responses" },
      { metric: "SBTi Status", value: "None", source: "SBTi Companies Taking Action Dashboard — no SBTi commitment", url: "https://sciencebasedtargets.org/companies-taking-action" },
      { metric: "MSCI Rating", value: "A", source: "MSCI ESG Ratings via KnowESG.com", url: "https://knowesg.com" },
    ],
  },

  {
    name: "ExxonMobil",
    ticker: "XOM",
    sector: "Energy",
    carbonIntensity: 322,
    renewPct: 3,
    cdpScore: "D",
    sbti: "None",
    msci: "BBB",
    sources: [
      "ExxonMobil 2023 Sustainability Report",
      "CDP 2023",
      "SBTi Dashboard",
      "MSCI / KnowESG",
    ],
    riskContext:
      "ExxonMobil carries the highest transition risk in this benchmark — 322 MT CO₂e per $M revenue, a CDP D score reflecting minimal disclosure quality, no SBTi commitment, and only 3% renewable electricity in its own operations. The BBB MSCI rating is average for the sector, but the combination of maximum carbon intensity and weakest disclosure posture represents peak exposure to a regulatory carbon price and accelerating capital market exclusion by ESG-mandated funds. ExxonMobil's strategy centers on carbon capture rather than emissions reduction, a bet that faces significant technological and policy execution risk.",
    citations: [
      { metric: "Carbon Intensity", value: "322 MT CO₂e / $M", source: "ExxonMobil 2023 Sustainability Report + Statista — S1+S2 equity-based ~111M MT CO₂e", url: "https://corporate.exxonmobil.com/sustainability-and-reports" },
      { metric: "Revenue", value: "$344,582M FY2023", source: "ExxonMobil FY2023 10-K — SEC EDGAR", url: "https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=XOM&type=10-K" },
      { metric: "Renewable Energy", value: "~3%", source: "ExxonMobil 2023 Sustainability Report — minimal renewable energy in own operations", url: "https://corporate.exxonmobil.com/sustainability-and-reports" },
      { metric: "CDP Score", value: "D", source: "CDP Climate Disclosure 2023", url: "https://www.cdp.net/en/responses" },
      { metric: "SBTi Status", value: "None", source: "SBTi Companies Taking Action Dashboard — no commitment", url: "https://sciencebasedtargets.org/companies-taking-action" },
      { metric: "MSCI Rating", value: "BBB", source: "MSCI ESG Ratings via KnowESG.com", url: "https://knowesg.com" },
    ],
  },

  {
    name: "Walmart",
    ticker: "WMT",
    sector: "Consumer",
    carbonIntensity: 25.3,
    renewPct: 48,
    cdpScore: "A-",
    sbti: "Validated",
    msci: "AA",
    sources: [
      "Walmart FY2024 ESG Update",
      "CDP 2023",
      "SBTi Dashboard",
      "MSCI / KnowESG",
    ],
    riskContext:
      "Walmart has validated science-based targets and a CDP A- score — strong credentials for a retailer of its scale. However, FY2023 operational emissions rose 3.9% year-over-year due to aging refrigeration equipment and fleet growth, and the company has publicly acknowledged it will miss its 2025 emissions reduction target. The 48% renewable electricity figure and ongoing supply chain Scope 3 exposure remain the two most material near-term financial risk factors, with refrigerant management representing 57% of Scope 1 emissions alone.",
    citations: [
      { metric: "Carbon Intensity", value: "25.3 MT CO₂e / $M", source: "Walmart FY2024 ESG Update — S1+S2 ~16.4M MT CO₂e (19.3% below 2015 baseline)", url: "https://corporate.walmart.com/esgreport" },
      { metric: "Revenue", value: "$648,125M FY2024", source: "Walmart FY2024 10-K — SEC EDGAR", url: "https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=WMT&type=10-K" },
      { metric: "Renewable Energy", value: "48%", source: "Walmart FY2024 ESG Update — 48% of global electricity from renewable sources in FY2023", url: "https://corporate.walmart.com/esgreport" },
      { metric: "CDP Score", value: "A-", source: "CDP Climate Disclosure 2023", url: "https://www.cdp.net/en/responses" },
      { metric: "SBTi Status", value: "Validated", source: "SBTi Companies Taking Action Dashboard", url: "https://sciencebasedtargets.org/companies-taking-action" },
      { metric: "MSCI Rating", value: "AA", source: "MSCI ESG Ratings via KnowESG.com", url: "https://knowesg.com" },
    ],
  },

  {
    name: "Nike",
    ticker: "NKE",
    sector: "Consumer",
    carbonIntensity: 1.38,
    renewPct: 96,
    cdpScore: "A-",
    sbti: "Validated",
    msci: "AA",
    sources: [
      "Nike FY2023 Impact Report",
      "CDP 2023",
      "SBTi Dashboard",
      "MSCI / KnowESG",
    ],
    riskContext:
      "Nike leads consumer brands on renewable energy penetration at 96% and achieved a 69% reduction in Scope 1+2 emissions from its 2020 baseline by FY2023. The primary financial risk is its manufacturing supply chain: nearly all production is outsourced to Asian factories where grid emissions remain high, and the validated SBTi target requires a 30% Scope 3 reduction by 2030 — a target that depends heavily on supplier compliance across dozens of countries. Nike's credibility on this front is higher than most peers given its Clean Energy program and direct supplier engagement.",
    citations: [
      { metric: "Carbon Intensity", value: "1.38 MT CO₂e / $M", source: "Nike FY2023 Impact Report — S1+S2 70,723 MT CO₂e (69% reduction from 2020 baseline of 225,644)", url: "https://about.nike.com/en/newsroom/releases/fy23-nike-inc-impact-report" },
      { metric: "Revenue", value: "$51,217M FY2023", source: "Nike FY2023 10-K — SEC EDGAR", url: "https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=NKE&type=10-K" },
      { metric: "Renewable Energy", value: "96%", source: "Nike FY2023 Impact Report — 96% renewable electricity for all owned/operated facilities", url: "https://about.nike.com/en/newsroom/releases/fy23-nike-inc-impact-report" },
      { metric: "CDP Score", value: "A-", source: "CDP Climate Disclosure 2023", url: "https://www.cdp.net/en/responses" },
      { metric: "SBTi Status", value: "Validated", source: "SBTi Companies Taking Action Dashboard", url: "https://sciencebasedtargets.org/companies-taking-action" },
      { metric: "MSCI Rating", value: "AA", source: "MSCI ESG Ratings via KnowESG.com", url: "https://knowesg.com" },
    ],
  },

  {
    name: "Simon Property Group",
    ticker: "SPG",
    sector: "Real Estate",
    carbonIntensity: 21.9,
    renewPct: 5.52,
    cdpScore: "B",
    sbti: "Validated",
    msci: "A",
    sources: [
      "Simon 2022 Sustainability Report",
      "Tracenable Energy Data 2023",
      "CDP 2023",
      "SBTi Dashboard",
      "MSCI / KnowESG",
    ],
    riskContext:
      "Simon Property Group has validated science-based targets committing to a 68% absolute Scope 1+2 reduction by 2035 from a 2019 baseline — strong ambition for a retail REIT. At 5.52% renewable electricity in 2023, Simon has the most ground to cover on clean energy of any company in this benchmark, representing a significant gap between its stated ambition and current energy mix. The primary transition risk is the energy intensity of its large mall portfolio, where tenant energy consumption dwarfs own operations and is harder to control.",
    citations: [
      { metric: "Carbon Intensity", value: "21.9 MT CO₂e / $M", source: "Simon 2022 Sustainability Report + Exerica — S1+S2 ~128K MT CO₂e (65% below 2013 baseline)", url: "https://www.responsibilityreports.com/HostedData/ResponsibilityReportArchive/s/NYSE_SPG_2022.pdf" },
      { metric: "Revenue", value: "$5,854M FY2023", source: "Simon Property Group FY2023 10-K — SEC EDGAR", url: "https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=SPG&type=10-K" },
      { metric: "Renewable Energy", value: "5.52%", source: "Tracenable Energy Data 2023 — 5.52% of 10.58M GJ total energy from renewables", url: "https://tracenable.com/company/simon-property-group/energy" },
      { metric: "CDP Score", value: "B", source: "CDP Climate Disclosure 2023", url: "https://www.cdp.net/en/responses" },
      { metric: "SBTi Status", value: "Validated", source: "SBTi Dashboard — 68% S1+S2 reduction by 2035 vs 2019 baseline", url: "https://sciencebasedtargets.org/companies-taking-action" },
      { metric: "MSCI Rating", value: "A", source: "MSCI ESG Ratings via KnowESG.com", url: "https://knowesg.com" },
    ],
  },

  {
    name: "CBRE Group",
    ticker: "CBRE",
    sector: "Real Estate",
    carbonIntensity: 2.89,
    renewPct: 27,
    cdpScore: "A-",
    sbti: "Validated",
    msci: "AA",
    sources: [
      "CBRE 2024 CR Report (2023 data)",
      "CDP 2023",
      "SBTi Dashboard",
      "MSCI / KnowESG",
    ],
    riskContext:
      "CBRE operates primarily as a services firm, keeping its own Scope 1+2 footprint relatively small at 2.89 MT/$M revenue. The more significant financial risk is client-facing: CBRE advises on hundreds of billions in real estate transactions annually, and the quality of its ESG advisory capabilities directly affects client asset valuations under tightening building efficiency regulations globally. With validated SBTi targets and a CDP A- score, CBRE is ahead of most real estate services peers, though its 27% renewable electricity still leaves meaningful progress ahead.",
    citations: [
      { metric: "Carbon Intensity", value: "2.89 MT CO₂e / $M", source: "CBRE 2024 CR Report data table (2023) — S1+S2 market-based 92,487 MT CO₂e", url: "https://www.cbre.com/about-us/corporate-responsibility" },
      { metric: "Revenue", value: "$31,948M FY2023", source: "CBRE FY2023 10-K — SEC EDGAR", url: "https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=CBRE&type=10-K" },
      { metric: "Renewable Energy", value: "27%", source: "CBRE 2023 Corporate Responsibility Report — 27% of corporate operations electricity from renewables", url: "https://www.cbre.com/press-releases/cbre-releases-17th-annual-corporate-responsibility-report" },
      { metric: "CDP Score", value: "A-", source: "CDP 2023 — A- score per CBRE environmental sustainability page", url: "https://www.cbre.com/about-us/corporate-responsibility/environmental-sustainability" },
      { metric: "SBTi Status", value: "Validated", source: "SBTi Dashboard — targets validated per CBRE environmental sustainability page", url: "https://sciencebasedtargets.org/companies-taking-action" },
      { metric: "MSCI Rating", value: "AA", source: "MSCI ESG Ratings via KnowESG.com", url: "https://knowesg.com" },
    ],
  },
];

// ── SECTOR ANALYST NOTES (shown on Sector View page) ─────────
const SECTOR_INSIGHTS = {
  "Technology":
    "Technology leads across all five metrics with the lowest carbon intensities and highest renewable energy rates in the benchmark. The emerging financial risk is AI-driven data center demand — Microsoft's absolute emissions rose sharply in FY2024 despite clean energy procurement, signaling that clean energy supply may not keep pace with hyperscale infrastructure growth.",
  "Financial Services":
    "Banks have minimal operational footprints but enormous financed emissions exposure. Bank of America's CDP A score and 100% renewable electricity set the peer standard; JPMorgan's SBTi commitment is not yet validated, and at 23% renewable electricity it still trails peers on operational decarbonization — a gap ESG-mandated investors increasingly watch when pricing cost of capital.",
  "Energy":
    "The sector shows maximum divergence: Chevron (MSCI A, CDP C) vs. ExxonMobil (CDP D, no SBTi, MSCI BBB). Both carry extreme carbon intensity relative to all other sectors. For investors, the key question is speed of transition — neither has committed to science-based targets, and both face escalating capital market exclusion risk as institutional ESG mandates tighten.",
  "Consumer":
    "Nike and Walmart are outperforming most S&P 500 peers on climate metrics, driven by validated SBTi targets. The critical difference: Nike has already achieved 96% renewable electricity while Walmart is at 48% and publicly acknowledged it will miss its 2025 emissions target. Supply chain Scope 3 emissions are the dominant unresolved financial risk for both.",
  "Real Estate":
    "CBRE's validated SBTi targets and CDP A- score reflect strong services-sector ESG governance. Simon Property Group has ambitious validated targets but faces the harder challenge of tenant Scope 3 emissions across its mall portfolio — energy it sells rather than consumes. At 5.52% renewable electricity, Simon has the most ground to cover on clean energy of any company in this benchmark.",
};