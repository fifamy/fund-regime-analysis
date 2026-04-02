const DATA = {
  stock: {
    label: "普通股票型",
    accent: "#1d4ed8",
    counts: "885 只",
    core6M: [
      { regime: "大跌(<-15%)", count: 45, setup: 1.51, y1: 1.35, y3: 2.07, y5: 5.86, r1: 89.3, r3: 136.9, r5: 387.7, mkt: -19.7 },
      { regime: "下跌(-15~-5%)", count: 128, setup: 1.2, y1: 1.08, y3: 1.79, y5: 3.83, r1: 90.1, r3: 149.0, r5: 318.4, mkt: -8.2 },
      { regime: "震荡(-5~5%)", count: 328, setup: 2.78, y1: 2.2, y3: 3.12, y5: 4.55, r1: 79.2, r3: 112.2, r5: 163.6, mkt: 1.0 },
      { regime: "上涨(5~15%)", count: 247, setup: 4.43, y1: 2.68, y3: 3.1, y5: 2.99, r1: 60.5, r3: 69.9, r5: 67.5, mkt: 9.5 },
      { regime: "大涨(>15%)", count: 137, setup: 18.53, y1: 10.99, y3: 7.96, y5: 7.72, r1: 59.3, r3: 43.0, r5: 41.6, mkt: 38.8 }
    ],
    lookback: {
      "3M": [
        { regime: "大跌(<-15%)", count: 16, setup: 2.88, y1: 1.81, y3: 1.78, y5: 9.26, r1: 63.0, r3: 61.8, r5: 321.8 },
        { regime: "下跌(-15~-5%)", count: 133, setup: 1.09, y1: 1.12, y3: 2.85, y5: 2.86, r1: 102.6, r3: 261.4, r5: 262.3 },
        { regime: "震荡(-5~5%)", count: 421, setup: 2.34, y1: 2.19, y3: 2.97, y5: 4.55, r1: 93.8, r3: 127.2, r5: 194.4 },
        { regime: "上涨(5~15%)", count: 206, setup: 5.6, y1: 3.67, y3: 4.27, y5: 4.69, r1: 65.6, r3: 76.2, r5: 83.7 },
        { regime: "大涨(>15%)", count: 110, setup: 14.12, y1: 10.9, y3: 9.24, y5: 8.12, r1: 77.2, r3: 65.5, r5: 57.5 }
      ],
      "6M": null,
      "12M": [
        { regime: "大跌(<-15%)", count: 57, setup: 2.2, y1: 1.2, y3: 1.42, y5: 2.74, r1: 54.6, r3: 64.6, r5: 124.5 },
        { regime: "下跌(-15~-5%)", count: 143, setup: 1.28, y1: 1.47, y3: 2.38, y5: 3.81, r1: 114.5, r3: 185.7, r5: 296.8 },
        { regime: "震荡(-5~5%)", count: 156, setup: 2.35, y1: 1.25, y3: 3.04, y5: 3.11, r1: 53.2, r3: 129.3, r5: 132.3 },
        { regime: "上涨(5~15%)", count: 249, setup: 3.3, y1: 2.27, y3: 3.22, y5: 4.5, r1: 68.7, r3: 97.6, r5: 136.2 },
        { regime: "大涨(>15%)", count: 276, setup: 10.98, y1: 9.24, y3: 5.82, y5: 8.11, r1: 84.1, r3: 53.1, r5: 73.9 }
      ]
    },
    yearly: [
      { year: 2014, mkt: 11.3, setup: 7.99, y1: 5.13, y3: 5.21, y5: 4.56 },
      { year: 2015, mkt: 37.6, setup: 12.33, y1: 9.37, y3: 7.18, y5: 9.57 },
      { year: 2016, mkt: -3.1, setup: 2.34, y1: 1.78, y3: 1.19, y5: 6.17 },
      { year: 2017, mkt: 3.6, setup: 2.02, y1: 1.0, y3: 2.85, y5: 6.22 },
      { year: 2018, mkt: -8.9, setup: 1.2, y1: 0.71, y3: 4.84, y5: 5.52 },
      { year: 2019, mkt: 4.5, setup: 5.94, y1: 3.12, y3: 2.76, y5: 2.32 },
      { year: 2020, mkt: 7.2, setup: 12.08, y1: 5.72, y3: 3.57, y5: 2.31 },
      { year: 2021, mkt: 3.6, setup: 3.35, y1: 4.49, y3: 3.22, y5: 16.91 },
      { year: 2022, mkt: -5.0, setup: 1.37, y1: 1.57, y3: 1.70 },
      { year: 2023, mkt: -1.0, setup: 0.18, y1: 0.43, y3: 1.87 },
      { year: 2024, mkt: 2.8, setup: 0.19, y1: 0.39 },
      { year: 2025, mkt: 9.8, setup: 1.03 }
    ],
    cross: {
      "2015-2017": [
        { regime: "大跌", count: 28, setup: 1.59, y5: 14.98, r5: 944.1 },
        { regime: "下跌", count: 11, setup: 1.62, y5: 9.61, r5: 592.7 },
        { regime: "震荡", count: 50, setup: 2.49, y5: 9.26, r5: 371.7 },
        { regime: "上涨", count: 45, setup: 3.95, y5: 4.50, r5: 113.9 },
        { regime: "大涨", count: 68, setup: 19.99, y5: 9.34, r5: 46.7 }
      ],
      "2018-2020": [
        { regime: "大跌", count: 17, setup: 1.0, y5: 5.52, r5: 549.6 },
        { regime: "下跌", count: 42, setup: 3.65, y5: 2.73, r5: 74.9 },
        { regime: "震荡", count: 59, setup: 11.66, y5: 3.11, r5: 26.6 },
        { regime: "上涨", count: 61, setup: 5.43, y5: 2.32, r5: 42.7 },
        { regime: "大涨", count: 35, setup: 18.53, y5: 1.84, r5: 9.9 }
      ]
    }
  },
  mixed: {
    label: "偏股混合型",
    accent: "#7c3aed",
    counts: "4,551 只",
    core6M: [
      { regime: "大跌(<-15%)", count: 89, setup: 1.49, y1: 0.97, y3: 1.86, y5: 2.41, r1: 65.2, r3: 125.1, r5: 161.7, mkt: -17.6 },
      { regime: "下跌(-15~-5%)", count: 761, setup: 2.06, y1: 1.55, y3: 2.16, y5: 3.43, r1: 75.5, r3: 104.8, r5: 166.5, mkt: -8.6 },
      { regime: "震荡(-5~5%)", count: 1988, setup: 4.20, y1: 3.06, y3: 3.55, y5: 3.56, r1: 72.8, r3: 84.5, r5: 84.7, mkt: 0.5 },
      { regime: "上涨(5~15%)", count: 1116, setup: 9.22, y1: 6.72, y3: 6.78, y5: 4.98, r1: 72.9, r3: 73.6, r5: 54.0, mkt: 9.2 },
      { regime: "大涨(>15%)", count: 597, setup: 11.21, y1: 10.89, y3: 7.67, y5: 6.05, r1: 97.1, r3: 68.4, r5: 53.9, mkt: 19.7 }
    ],
    lookback: {
      "3M": [
        { regime: "大跌(<-15%)", count: 19, setup: 1.9, y1: 1.51, y3: 1.57, y5: 2.62, r1: 79.9, r3: 82.7, r5: 138.2 },
        { regime: "下跌(-15~-5%)", count: 632, setup: 1.27, y1: 1.31, y3: 1.86, y5: 3.00, r1: 103.7, r3: 147.1, r5: 237.1 },
        { regime: "震荡(-5~5%)", count: 2612, setup: 3.85, y1: 3.31, y3: 3.54, y5: 4.34, r1: 85.9, r3: 92.0, r5: 112.8 },
        { regime: "上涨(5~15%)", count: 1050, setup: 8.92, y1: 4.77, y3: 6.66, y5: 5.46, r1: 53.4, r3: 74.6, r5: 61.1 },
        { regime: "大涨(>15%)", count: 253, setup: 10.63, y1: 10.02, y3: 7.63, y5: 5.75, r1: 94.3, r3: 71.8, r5: 54.1 }
      ],
      "6M": null,
      "12M": [
        { regime: "大跌(<-15%)", count: 220, setup: 1.69, y1: 1.05, y3: 2.51, y5: 3.50, r1: 61.8, r3: 148.4, r5: 206.9 },
        { regime: "下跌(-15~-5%)", count: 917, setup: 1.87, y1: 1.55, y3: 1.90, y5: 3.00, r1: 83.0, r3: 101.3, r5: 160.4 },
        { regime: "震荡(-5~5%)", count: 1078, setup: 3.71, y1: 2.43, y3: 3.53, y5: 4.18, r1: 65.4, r3: 95.3, r5: 112.7 },
        { regime: "上涨(5~15%)", count: 1070, setup: 8.38, y1: 5.53, y3: 4.70, y5: 4.49, r1: 66.1, r3: 56.2, r5: 53.6 },
        { regime: "大涨(>15%)", count: 1248, setup: 14.42, y1: 9.44, y3: 6.01, y5: 5.40, r1: 65.5, r3: 41.7, r5: 37.4 }
      ]
    },
    yearly: [
      { year: 2010, mkt: 4.1, setup: 9.09, y1: 8.35, y3: 5.31, y5: 4.24 },
      { year: 2011, mkt: -4.4, setup: 4.88, y1: 3.54, y3: 3.32, y5: 5.19 },
      { year: 2012, mkt: -6.5, setup: 1.67, y1: 0.93, y3: 2.62, y5: 4.86 },
      { year: 2013, mkt: 4.6, setup: 6.18, y1: 4.08, y3: 5.19, y5: 4.51 },
      { year: 2014, mkt: 5.1, setup: 4.28, y1: 4.85, y3: 3.81, y5: 2.30 },
      { year: 2015, mkt: 50.3, setup: 14.52, y1: 18.54, y3: 7.37, y5: 6.19 },
      { year: 2016, mkt: -4.6, setup: 2.40, y1: 2.12, y3: 2.13, y5: 9.90 },
      { year: 2017, mkt: 5.5, setup: 2.47, y1: 1.47, y3: 3.73, y5: 2.48 },
      { year: 2018, mkt: -10.7, setup: 2.05, y1: 1.47, y3: 4.17, y5: 3.57 },
      { year: 2019, mkt: 4.4, setup: 5.29, y1: 2.63, y3: 3.85, y5: 3.29 },
      { year: 2020, mkt: 8.7, setup: 18.41, y1: 11.29, y3: 6.97, y5: 4.45 },
      { year: 2021, mkt: 3.2, setup: 12.93, y1: 8.09, y3: 4.88, y5: 13.83 },
      { year: 2022, mkt: -4.4, setup: 2.81, y1: 2.19, y3: 1.50 },
      { year: 2023, mkt: -0.9, setup: 1.73, y1: 1.06, y3: 1.74 },
      { year: 2024, mkt: -0.1, setup: 0.52, y1: 0.40 },
      { year: 2025, mkt: 12.2, setup: 0.70, y1: 1.26 }
    ],
    cross: {
      "2015-2017": [
        { regime: "大跌", count: 8, setup: 1.81, y5: 20.70, r5: 1141.0 },
        { regime: "震荡", count: 36, setup: 1.96, y5: 2.62, r5: 133.7 },
        { regime: "上涨", count: 42, setup: 3.26, y5: 3.51, r5: 107.5 },
        { regime: "大涨", count: 20, setup: 14.52, y5: 6.19, r5: 42.6 }
      ],
      "2018-2020": [
        { regime: "大跌", count: 46, setup: 2.01, y5: 1.62, r5: 81.0 },
        { regime: "下跌", count: 117, setup: 3.94, y5: 3.26, r5: 82.9 },
        { regime: "震荡", count: 257, setup: 11.52, y5: 3.68, r5: 31.9 },
        { regime: "上涨", count: 232, setup: 15.11, y5: 4.75, r5: 31.4 },
        { regime: "大涨", count: 231, setup: 23.79, y5: 5.46, r5: 22.9 }
      ]
    }
  }
};

DATA.stock.lookback["6M"] = DATA.stock.core6M;
DATA.mixed.lookback["6M"] = DATA.mixed.core6M;

const REGIME_COLORS = {
  "大跌(<-15%)": "#15803d",
  "下跌(-15~-5%)": "#4ade80",
  "震荡(-5~5%)": "#94a3b8",
  "上涨(5~15%)": "#fb923c",
  "大涨(>15%)": "#dc2626",
  "大跌": "#15803d",
  "下跌": "#4ade80",
  "震荡": "#94a3b8",
  "上涨": "#fb923c",
  "大涨": "#dc2626"
};

const state = {
  fundType: "stock",
  tab: "core",
  lookback: "3M"
};

const stageKeys = ["setup", "y1", "y3", "y5"];
const stageLabels = ["成立", "1年后", "3年后", "5年后"];

function fmt(n) {
  return n == null ? "—" : Number(n).toFixed(2).replace(/\.00$/, "");
}

function setAccent() {
  document.documentElement.style.setProperty("--accent", DATA[state.fundType].accent);
}

function activateButtons(selector, key, value) {
  document.querySelectorAll(selector).forEach((el) => {
    el.classList.toggle("is-active", el.dataset[key] === value);
  });
}

function renderHeroStats() {
  const items = DATA[state.fundType].core6M;
  const cold = items[0];
  const hot = items[4];
  const html = [
    {
      title: `${DATA[state.fundType].label} · 低位发行`,
      value: `${cold.r5.toFixed(0)}%`,
      copy: `成立 ${fmt(cold.setup)} 亿，5 年后 ${fmt(cold.y5)} 亿。`
    },
    {
      title: `${DATA[state.fundType].label} · 高位发行`,
      value: `${hot.r5.toFixed(0)}%`,
      copy: `成立 ${fmt(hot.setup)} 亿，5 年后 ${fmt(hot.y5)} 亿。`
    },
    {
      title: "同一产品类型内的对比",
      value: `${(cold.r5 / hot.r5).toFixed(1)} 倍`,
      copy: "低位发行组和高位发行组的 5 年保持率差距。"
    }
  ].map((item) => `
    <article class="stat">
      <div class="stat-title">${item.title}</div>
      <div class="stat-value">${item.value}</div>
      <div class="stat-copy">${item.copy}</div>
    </article>
  `).join("");
  document.getElementById("hero-stats").innerHTML = html;
}

function lineChart(containerId, rows, yMax = null) {
  const width = 900;
  const height = 300;
  const margin = { top: 22, right: 34, bottom: 44, left: 48 };
  const chartW = width - margin.left - margin.right;
  const chartH = height - margin.top - margin.bottom;
  const values = rows.flatMap((row) => stageKeys.map((k) => row[k]).filter((v) => v != null));
  const maxValue = yMax || Math.max(...values) * 1.12;
  const stepX = chartW / (stageLabels.length - 1);
  const x = (index) => margin.left + stepX * index;
  const y = (value) => margin.top + chartH - value / maxValue * chartH;

  let svg = `<svg class="svg-chart" viewBox="0 0 ${width} ${height}" role="img" aria-label="line chart">`;
  for (let i = 0; i <= 4; i++) {
    const gy = margin.top + chartH / 4 * i;
    const gv = (maxValue - maxValue / 4 * i).toFixed(0);
    svg += `<line x1="${margin.left}" y1="${gy}" x2="${width - margin.right}" y2="${gy}" stroke="rgba(24,32,43,0.08)" />`;
    svg += `<text x="${margin.left - 10}" y="${gy + 4}" text-anchor="end" font-size="10" fill="#7b8796">${gv}</text>`;
  }
  stageLabels.forEach((label, idx) => {
    svg += `<text x="${x(idx)}" y="${height - 14}" text-anchor="middle" font-size="11" fill="#7b8796">${label}</text>`;
  });
  rows.forEach((row) => {
    const points = stageKeys.map((key, idx) => `${x(idx)},${y(row[key])}`).join(" ");
    const color = REGIME_COLORS[row.regime];
    svg += `<polyline points="${points}" fill="none" stroke="${color}" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" />`;
    stageKeys.forEach((key, idx) => {
      svg += `<circle cx="${x(idx)}" cy="${y(row[key])}" r="4" fill="${color}" />`;
    });
    svg += `<text x="${width - 10}" y="${y(row.y5) + 4}" text-anchor="end" font-size="10" fill="${color}">${row.regime}</text>`;
  });
  svg += `</svg>`;
  document.getElementById(containerId).innerHTML = svg;
}

function barChart(containerId, rows, key) {
  const width = 900;
  const height = 320;
  const margin = { top: 22, right: 24, bottom: 70, left: 48 };
  const chartW = width - margin.left - margin.right;
  const chartH = height - margin.top - margin.bottom;
  const maxValue = Math.max(...rows.map((row) => row[key])) * 1.08;
  const band = chartW / rows.length;
  const barW = Math.min(80, band * 0.56);
  const y = (value) => margin.top + chartH - value / maxValue * chartH;

  let svg = `<svg class="svg-chart" viewBox="0 0 ${width} ${height}" role="img" aria-label="bar chart">`;
  for (let i = 0; i <= 4; i++) {
    const gy = margin.top + chartH / 4 * i;
    const gv = (maxValue - maxValue / 4 * i).toFixed(0);
    svg += `<line x1="${margin.left}" y1="${gy}" x2="${width - margin.right}" y2="${gy}" stroke="rgba(24,32,43,0.08)" />`;
    svg += `<text x="${margin.left - 10}" y="${gy + 4}" text-anchor="end" font-size="10" fill="#7b8796">${gv}%</text>`;
  }
  rows.forEach((row, idx) => {
    const value = row[key];
    const x = margin.left + idx * band + (band - barW) / 2;
    const barY = y(value);
    const barH = margin.top + chartH - barY;
    const color = REGIME_COLORS[row.regime];
    svg += `<rect x="${x}" y="${barY}" width="${barW}" height="${barH}" rx="12" fill="${color}" />`;
    svg += `<text x="${x + barW / 2}" y="${barY - 8}" text-anchor="middle" font-size="10" fill="#435064">${value.toFixed(0)}%</text>`;
    svg += `<text x="${x + barW / 2}" y="${height - 30}" text-anchor="middle" font-size="11" fill="#667085">${row.regime}</text>`;
  });
  svg += `</svg>`;
  document.getElementById(containerId).innerHTML = svg;
}

function yearlyChart(containerId, rows) {
  const width = 960;
  const height = 360;
  const margin = { top: 22, right: 28, bottom: 42, left: 48 };
  const chartW = width - margin.left - margin.right;
  const chartH = height - margin.top - margin.bottom;
  const maxValue = Math.max(...rows.flatMap((row) => [row.setup, row.y1 || 0, row.y3 || 0, row.y5 || 0])) * 1.12;
  const stepX = chartW / (rows.length - 1);
  const x = (index) => margin.left + stepX * index;
  const y = (value) => margin.top + chartH - value / maxValue * chartH;

  const series = [
    { key: "setup", label: "成立", color: "#9ca3af" },
    { key: "y1", label: "1年后", color: "#f59e0b" },
    { key: "y3", label: "3年后", color: "#3b82f6" },
    { key: "y5", label: "5年后", color: "#10b981" }
  ];

  let svg = `<svg class="svg-chart" viewBox="0 0 ${width} ${height}" role="img" aria-label="yearly chart">`;
  for (let i = 0; i <= 4; i++) {
    const gy = margin.top + chartH / 4 * i;
    const gv = (maxValue - maxValue / 4 * i).toFixed(0);
    svg += `<line x1="${margin.left}" y1="${gy}" x2="${width - margin.right}" y2="${gy}" stroke="rgba(24,32,43,0.08)" />`;
    svg += `<text x="${margin.left - 10}" y="${gy + 4}" text-anchor="end" font-size="10" fill="#7b8796">${gv}</text>`;
  }
  rows.forEach((row, idx) => {
    svg += `<text x="${x(idx)}" y="${height - 14}" text-anchor="middle" font-size="10" fill="#667085">${row.year}</text>`;
  });
  series.forEach((seriesItem) => {
    const points = rows
      .map((row, idx) => row[seriesItem.key] == null ? null : `${x(idx)},${y(row[seriesItem.key])}`)
      .filter(Boolean)
      .join(" ");
    svg += `<polyline points="${points}" fill="none" stroke="${seriesItem.color}" stroke-width="${seriesItem.key === "y5" ? 2.8 : 2.2}" stroke-linecap="round" stroke-linejoin="round" />`;
  });
  svg += `</svg>`;
  document.getElementById(containerId).innerHTML = svg;
}

function renderRegimeTable(rows) {
  const html = `
    <table>
      <thead>
        <tr>
          <th>前序行情</th>
          <th>基金数</th>
          <th>成立</th>
          <th>1年后</th>
          <th>3年后</th>
          <th>5年后</th>
          <th>1Y保持率</th>
          <th>3Y保持率</th>
          <th>5Y保持率</th>
        </tr>
      </thead>
      <tbody>
        ${rows.map((row) => `
          <tr>
            <td><span class="regime-dot" style="background:${REGIME_COLORS[row.regime]}"></span>${row.regime}</td>
            <td>${row.count}</td>
            <td>${fmt(row.setup)}</td>
            <td>${fmt(row.y1)}</td>
            <td>${fmt(row.y3)}</td>
            <td>${fmt(row.y5)}</td>
            <td style="color:${row.r1 >= 100 ? "#15803d" : "#dc2626"};font-weight:700;">${row.r1.toFixed(0)}%</td>
            <td style="color:${row.r3 >= 100 ? "#15803d" : "#dc2626"};font-weight:700;">${row.r3.toFixed(0)}%</td>
            <td style="color:${row.r5 >= 100 ? "#15803d" : "#dc2626"};font-weight:700;">${row.r5.toFixed(0)}%</td>
          </tr>
        `).join("")}
      </tbody>
    </table>
  `;
  document.getElementById("regime-table").innerHTML = html;
}

function renderCrossGroups() {
  const groups = DATA[state.fundType].cross;
  const html = Object.entries(groups).map(([period, rows]) => `
    <section class="period-group">
      <h3 class="period-title">${period}</h3>
      <div class="period-cards">
        ${rows.map((row) => {
          const bg = row.r5 > 300 ? "rgba(220,252,231,0.9)" :
            row.r5 > 100 ? "rgba(240,253,244,0.9)" :
            row.r5 > 60 ? "rgba(255,251,235,0.9)" :
            "rgba(254,242,242,0.9)";
          const color = row.r5 >= 100 ? "#15803d" : "#dc2626";
          return `
            <article class="period-card" style="background:${bg}">
              <div class="period-name" style="color:${REGIME_COLORS[row.regime]}">${row.regime}</div>
              <div class="period-meta">${row.count} 只 · 成立 ${fmt(row.setup)} 亿 · 5 年 ${fmt(row.y5)} 亿</div>
              <div class="period-rate">
                <span class="mini-pill">5Y 保持率</span>
                <strong style="color:${color}">${row.r5.toFixed(0)}%</strong>
              </div>
            </article>
          `;
        }).join("")}
      </div>
    </section>
  `).join("");
  document.getElementById("cross-groups").innerHTML = html;
}

function renderCore() {
  const rows = DATA[state.fundType].core6M;
  renderHeroStats();
  lineChart("core-line-chart", rows);
  barChart("core-bar-chart", rows, "r5");
}

function renderRegime() {
  const rows = DATA[state.fundType].lookback[state.lookback];
  document.getElementById("regime-chart-title").textContent = `前 ${state.lookback.replace("M", " 个月")}行情分组轨迹`;
  lineChart("regime-line-chart", rows);
  renderRegimeTable(rows);
}

function renderYearly() {
  yearlyChart("yearly-chart", DATA[state.fundType].yearly);
}

function renderAll() {
  setAccent();
  activateButtons("#fund-type-toggle .toggle", "type", state.fundType);
  activateButtons("#main-tabs .tab", "tab", state.tab);
  activateButtons("#lookback-toggle .subtab", "lookback", state.lookback);
  document.querySelectorAll(".panel").forEach((panel) => {
    panel.classList.toggle("is-active", panel.id === `panel-${state.tab}`);
  });
  renderCore();
  renderRegime();
  renderYearly();
  renderCrossGroups();
}

document.querySelectorAll("#fund-type-toggle .toggle").forEach((button) => {
  button.addEventListener("click", () => {
    state.fundType = button.dataset.type;
    renderAll();
  });
});

document.querySelectorAll("#main-tabs .tab").forEach((button) => {
  button.addEventListener("click", () => {
    state.tab = button.dataset.tab;
    renderAll();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
});

document.querySelectorAll("#lookback-toggle .subtab").forEach((button) => {
  button.addEventListener("click", () => {
    state.lookback = button.dataset.lookback;
    renderRegime();
    activateButtons("#lookback-toggle .subtab", "lookback", state.lookback);
  });
});

renderAll();
