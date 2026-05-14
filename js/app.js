// ============================================================
// PRISM ESG — app.js
// Navigation, tab switching, and all page-building logic.
// Depends on: data.js, chart.js
// ============================================================

// ── HELPER: BADGE CLASSES ─────────────────────────────────────

function msciClass(r) {
    const map = {
      AAA: "badge-aaa", AA: "badge-aa", A: "badge-a",
      BBB: "badge-bbb", BB: "badge-bb", B: "badge-b", CCC: "badge-ccc",
    };
    return map[r] || "badge-b";
  }
  
  function cdpClass(s) {
    if (!s) return "badge-cdp-nr";
    if (s.startsWith("A")) return "badge-cdp-a";
    if (s.startsWith("B")) return "badge-cdp-b";
    if (s.startsWith("C")) return "badge-cdp-c";
    if (s.startsWith("D") || s.startsWith("F")) return "badge-cdp-d";
    return "badge-cdp-nr";
  }
  
  function sbtiClass(s) {
    if (s === "Validated") return "badge-sbti-v";
    if (s === "Committed") return "badge-sbti-c";
    return "badge-sbti-n";
  }
  
  function carbonClass(v) {
    if (v === null || v === undefined) return "carbon-med";
    if (v < 5)   return "carbon-low";
    if (v < 50)  return "carbon-med";
    if (v < 200) return "carbon-high";
    return "carbon-xhigh";
  }
  
  function renewColor(p) {
    if (p === null || p === undefined) return "#635f59";
    if (p >= 80) return "#60d97a";
    if (p >= 50) return "#c8d940";
    if (p >= 25) return "#d9a040";
    return "#d97040";
  }
  
  function formatCarbon(v) {
    return v !== null && v !== undefined ? v : "—";
  }
  
  function formatRenew(v) {
    return v !== null && v !== undefined ? v + "%" : "—";
  }
  
  // ── PAGE 1: OVERVIEW TABLE ────────────────────────────────────
  
  function buildOverview() {
    const tbody = document.getElementById("overview-tbody");
    if (!tbody) return;
  
    let html = "";
  
    SECTORS.forEach((sector) => {
      const companies = DATA.filter((d) => d.sector === sector);
  
      html += `<tr class="sector-header"><td colspan="6">${sector}</td></tr>`;
  
      companies.forEach((co) => {
        const safeName = co.name.replace(/'/g, "\\'");
        html += `
          <tr onclick="openDive('${safeName}')">
            <td>
              <div class="company-cell">
                <span class="company-name">${co.name}</span>
                <span class="company-ticker">${co.ticker}</span>
              </div>
            </td>
            <td class="metric-cell">
              <span class="carbon-val ${carbonClass(co.carbonIntensity)}">
                ${formatCarbon(co.carbonIntensity)}
              </span>
            </td>
            <td class="metric-cell">
              <div class="renew-bar-wrap">
                <div class="renew-bar-bg">
                  <div class="renew-bar-fill" style="width:${co.renewPct || 0}%;background:${renewColor(co.renewPct)}"></div>
                </div>
                <span class="renew-pct">${formatRenew(co.renewPct)}</span>
              </div>
            </td>
            <td class="metric-cell">
              <span class="badge ${cdpClass(co.cdpScore)}">${co.cdpScore || "NR"}</span>
            </td>
            <td class="metric-cell">
              <span class="badge ${sbtiClass(co.sbti)}">${co.sbti}</span>
            </td>
            <td class="metric-cell">
              <span class="badge ${msciClass(co.msci)}">${co.msci}</span>
            </td>
          </tr>`;
      });
    });
  
    tbody.innerHTML = html;
  }
  
  // ── PAGE 2: COMPANY SELECTOR ──────────────────────────────────
  
  function buildSelector() {
    const el = document.getElementById("co-selector");
    if (!el) return;
  
    el.innerHTML = DATA.map((co) => {
      const safeName = co.name.replace(/'/g, "\\'");
      const id = co.name.replace(/[^a-z0-9]/gi, "_");
      return `
        <div class="co-btn" id="cobtn-${id}" onclick="openDive('${safeName}')">
          <span class="co-btn-name">${co.name}</span>
          <span class="co-btn-sector" style="color:${SECTOR_COLORS[co.sector]}">${co.sector}</span>
        </div>`;
    }).join("");
  }
  
  // ── PAGE 2: OPEN COMPANY DEEP DIVE ───────────────────────────
  
  function openDive(name) {
    const co = DATA.find((d) => d.name === name);
    if (!co) return;
  
    // Switch to deep dive tab
    goTab("deepdive");
  
    // Highlight selected button
    document.querySelectorAll(".co-btn").forEach((b) => b.classList.remove("selected"));
    const btn = document.getElementById("cobtn-" + co.name.replace(/[^a-z0-9]/gi, "_"));
    if (btn) btn.classList.add("selected");
  
    // Show dive content
    const diveContent = document.getElementById("dive-content");
    if (diveContent) diveContent.style.display = "block";
  
    // Populate metric breakdown
    const metricsList = document.getElementById("dive-metrics-list");
    if (metricsList) {
      metricsList.innerHTML = `
        <div class="metric-row-dive">
          <span class="metric-label-dive">Carbon Intensity</span>
          <span class="metric-val-dive ${carbonClass(co.carbonIntensity)}" style="font-family:var(--font-mono)">
            ${co.carbonIntensity !== null ? co.carbonIntensity + " MT CO₂e / $M" : "—"}
          </span>
        </div>
        <div class="metric-row-dive">
          <span class="metric-label-dive">Renewable Energy</span>
          <span class="metric-val-dive" style="color:${renewColor(co.renewPct)};font-family:var(--font-mono)">
            ${formatRenew(co.renewPct)}
          </span>
        </div>
        <div class="metric-row-dive">
          <span class="metric-label-dive">CDP Climate Score</span>
          <span class="metric-val-dive">
            <span class="badge ${cdpClass(co.cdpScore)}">${co.cdpScore || "NR"}</span>
          </span>
        </div>
        <div class="metric-row-dive">
          <span class="metric-label-dive">SBTi Status</span>
          <span class="metric-val-dive">
            <span class="badge ${sbtiClass(co.sbti)}">${co.sbti}</span>
          </span>
        </div>
        <div class="metric-row-dive">
          <span class="metric-label-dive">MSCI ESG Rating</span>
          <span class="metric-val-dive">
            <span class="badge ${msciClass(co.msci)}">${co.msci}</span>
          </span>
        </div>
        <div class="metric-row-dive">
          <span class="metric-label-dive">Sector</span>
          <span class="metric-val-dive" style="color:${SECTOR_COLORS[co.sector]};font-size:11px;font-family:var(--font-mono)">
            ${co.sector}
          </span>
        </div>`;
    }
  
    // Populate source chips
    const sourcesEl = document.getElementById("dive-sources");
    if (sourcesEl) {
      sourcesEl.innerHTML = co.sources
        .map((s) => `<span class="source-chip">${s}</span>`)
        .join("");
    }
  
    // Populate risk summary
    const riskEl = document.getElementById("dive-risk-content");
    if (riskEl) {
      riskEl.innerHTML = `<p class="risk-text">${co.riskContext}</p>`;
    }
  
    // Build radar chart
    buildRadar(co);
  }
  
  // ── PAGE 3: SECTOR VIEW ───────────────────────────────────────
  
  function buildSector() {
    const grid = document.getElementById("sector-grid");
    if (!grid) return;
  
    grid.innerHTML = SECTORS.map((sector) => {
      const companies = DATA.filter((d) => d.sector === sector);
  
      const rows = companies.map((co) => {
        const safeName = co.name.replace(/'/g, "\\'");
        return `
          <div class="sector-co-row" onclick="openDive('${safeName}')">
            <span class="sector-co-name">${co.name}</span>
            <div class="sector-co-scores">
              <span class="badge ${msciClass(co.msci)}" style="font-size:10px;padding:2px 5px">${co.msci}</span>
              <span class="badge ${cdpClass(co.cdpScore)}" style="font-size:10px;padding:2px 5px">${co.cdpScore || "NR"}</span>
              <span class="badge ${sbtiClass(co.sbti)}" style="font-size:10px;padding:2px 5px">
                ${co.sbti === "Validated" ? "✓ SBTi" : co.sbti === "Committed" ? "~ SBTi" : "— SBTi"}
              </span>
            </div>
          </div>`;
      }).join("");
  
      return `
        <div class="sector-card">
          <div class="sector-name">
            <span class="sector-dot" style="background:${SECTOR_COLORS[sector]}"></span>
            ${sector}
          </div>
          ${rows}
          <div class="sector-insight">
            <strong>Analyst note:</strong> ${SECTOR_INSIGHTS[sector]}
          </div>
        </div>`;
    }).join("");
  }
  
  // ── PAGE 4: CITATIONS ─────────────────────────────────────────
  
  function buildCitations() {
    const container = document.getElementById("cite-companies");
    if (!container) return;
  
    let html = "";
  
    SECTORS.forEach((sector) => {
      const companies = DATA.filter((d) => d.sector === sector);
  
      html += `
        <div class="cite-section">
          <div class="cite-section-header">
            <span class="cite-section-dot" style="background:${SECTOR_COLORS[sector]}"></span>
            <span class="cite-section-title">${sector}</span>
          </div>`;
  
      companies.forEach((co) => {
        const items = co.citations.map((c) => `
          <div class="cite-item">
            <div class="cite-metric">${c.metric}</div>
            <div class="cite-source">
              ${c.url
                ? `<a href="${c.url}" target="_blank" rel="noopener noreferrer">${c.source}</a>`
                : c.source}
            </div>
            <div class="cite-value">${c.value}</div>
          </div>`).join("");
  
        html += `
          <div class="cite-company">
            <div class="cite-company-name">
              ${co.name}
              <span class="cite-ticker">${co.ticker}</span>
            </div>
            <div class="cite-grid">${items}</div>
          </div>`;
      });
  
      html += `</div>`;
    });
  
    container.innerHTML = html;
  }
  
  // ── NAVIGATION ────────────────────────────────────────────────
  
  function goTab(tab) {
    const tabs = ["overview", "deepdive", "sector", "citations"];
  
    tabs.forEach((t) => {
      const tabEl = document.getElementById("tab-" + t);
      const pageEl = document.getElementById("page-" + t);
      if (tabEl) tabEl.classList.toggle("active", t === tab);
      if (pageEl) pageEl.classList.toggle("active", t === tab);
    });
  
    // Hide dive content if switching to deepdive with no company selected
    if (tab === "deepdive" && !document.querySelector(".co-btn.selected")) {
      const diveContent = document.getElementById("dive-content");
      if (diveContent) diveContent.style.display = "none";
    }
  }
  
  // ── INIT ──────────────────────────────────────────────────────
  
  document.addEventListener("DOMContentLoaded", function () {
    buildOverview();
    buildSelector();
    buildSector();
    buildCitations();
  });