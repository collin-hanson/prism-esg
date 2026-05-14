// ============================================================
// PRISM ESG — charts.js
// Radar chart rendering for the Company Deep Dive page.
// Uses Chart.js (loaded via CDN in index.html).
// ============================================================

// ── NORMALIZATION FUNCTIONS ───────────────────────────────────
// Convert raw metric values to a 0–100 score for the radar chart.
// These are visual aids only — not composite ratings.

function carbonScore(v) {
    if (v === null || v === undefined) return 50;
    if (v < 1)   return 98;
    if (v < 3)   return 90;
    if (v < 10)  return 75;
    if (v < 50)  return 55;
    if (v < 150) return 30;
    return 10;
  }
  
  function renewScore(v) {
    if (v === null || v === undefined) return 50;
    return Math.max(5, Math.min(100, v));
  }
  
  function cdpToScore(s) {
    const map = { "A": 100, "A-": 88, "B": 65, "B-": 55, "C": 35, "C-": 25, "D": 15, "F": 5, "NR": 5 };
    return map[s] ?? 10;
  }
  
  function sbtiToScore(s) {
    if (s === "Validated") return 100;
    if (s === "Committed") return 60;
    return 10;
  }
  
  function msciToScore(r) {
    const map = { "AAA": 100, "AA": 83, "A": 67, "BBB": 50, "BB": 37, "B": 23, "CCC": 10 };
    return map[r] ?? 30;
  }
  
  // ── CHART INSTANCE ────────────────────────────────────────────
  let radarChartInstance = null;
  
  // ── BUILD RADAR CHART ─────────────────────────────────────────
  function buildRadar(company) {
    const canvas = document.getElementById("radarChart");
    if (!canvas) return;
  
    const ctx = canvas.getContext("2d");
  
    const scores = [
      carbonScore(company.carbonIntensity),
      renewScore(company.renewPct),
      cdpToScore(company.cdpScore),
      sbtiToScore(company.sbti),
      msciToScore(company.msci),
    ];
  
    // Destroy previous instance before creating a new one
    if (radarChartInstance) {
      radarChartInstance.destroy();
      radarChartInstance = null;
    }
  
    radarChartInstance = new Chart(ctx, {
      type: "radar",
      data: {
        labels: ["Carbon\nIntensity", "Renewables", "CDP", "SBTi", "MSCI"],
        datasets: [
          {
            label: company.name,
            data: scores,
            borderColor: "#c8f060",
            backgroundColor: "rgba(200, 240, 96, 0.12)",
            pointBackgroundColor: "#c8f060",
            pointBorderColor: "#c8f060",
            pointRadius: 8,
            pointHoverRadius: 11,
            borderWidth: 2,
          },
        ],
      },
      options: {
        responsive: false,
        animation: {
          duration: 400,
          easing: "easeInOutQuart",
        },
        scales: {
          r: {
            min: 0,
            max: 100,
            ticks: {
              display: false,
              stepSize: 25,
            },
            grid: {
              color: "rgba(255, 255, 255, 0.07)",
            },
            angleLines: {
              color: "rgba(255, 255, 255, 0.07)",
            },
            pointLabels: {
              color: "#9b9990",
              font: {
                size: 18,
                family: "'DM Mono', monospace",
              },
            },
          },
        },
        plugins: {
          legend: {
            display: false,
          },
          tooltip: {
            backgroundColor: "#1e1f1c",
            borderColor: "rgba(255,255,255,0.07)",
            borderWidth: 1,
            titleColor: "#c8f060",
            bodyColor: "#9b9990",
            padding: 10,
            callbacks: {
              label: function (context) {
                const labels = ["Carbon Intensity", "Renewables", "CDP", "SBTi", "MSCI"];
                const raw = [
                  company.carbonIntensity !== null ? company.carbonIntensity + " MT CO₂e/$M" : "—",
                  company.renewPct !== null ? company.renewPct + "%" : "—",
                  company.cdpScore || "NR",
                  company.sbti,
                  company.msci,
                ];
                return `${labels[context.dataIndex]}: ${raw[context.dataIndex]} (score: ${context.raw})`;
              },
            },
          },
        },
      },
    });
  }