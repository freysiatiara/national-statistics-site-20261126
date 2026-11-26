// NusaData views — hash router and the six pages of the site.
// Every page is rendered from data.js; every control on a page works:
// navigation, chart metric toggle, province search and sorting, island
// filter buttons, and the economy year picker.

import {
  COUNTRY, HEADLINES, POPULATION_SERIES, GDP_SERIES, GROWTH_SERIES,
  PROVINCES, ISLANDS, SECTORS, TRADE, PEOPLE, SOURCES,
  formatMillions, densityOf,
} from "./data.js";
import { barChart, lineChart, shareBars } from "./charts.js";

function sourceNote(text) {
  return `<p class="source-note">Source: ${text}</p>`;
}

function kpiCards() {
  return `<section class="kpi-grid" aria-label="Headline indicators">` +
    HEADLINES.map((h) =>
      `<article class="kpi"><span class="kpi-value">${h.value}</span>` +
      `<span class="kpi-label">${h.label}</span><span class="kpi-note">${h.note}</span></article>`
    ).join("") + `</section>`;
}

// ---- Overview -------------------------------------------------------------
let overviewMetric = "population";

function overviewPage() {
  const popChart = lineChart(
    POPULATION_SERIES.map((d) => ({ label: String(d.year), value: d.value })),
    { label: "Population of Indonesia, 2020 to 2025, millions", valueLabel: (v) => v.toFixed(1) + "M" }
  );
  const gdpChart = barChart(
    GDP_SERIES.map((d) => ({ label: String(d.year), value: d.value })),
    { label: "GDP of Indonesia, 2020 to 2025, US$ billions", valueLabel: (v) => "$" + v.toLocaleString("en-US") + "B", highlight: 5 }
  );
  const growthChart = barChart(
    GROWTH_SERIES.map((d) => ({ label: String(d.year), value: d.value })),
    { label: "Real GDP growth, percent per year", valueLabel: (v) => v.toFixed(1) + "%", highlight: 5 }
  );
  const chart = overviewMetric === "population" ? popChart : overviewMetric === "gdp" ? gdpChart : growthChart;
  const chartSource = overviewMetric === "population"
    ? "World Bank World Development Indicators, 2025 estimate"
    : overviewMetric === "gdp"
      ? "World Bank World Development Indicators, current US$"
      : "IMF World Economic Outlook; BPS for 2024";
  return `
  <section class="hero">
    <p class="eyebrow">National statistics &middot; Indonesia</p>
    <h1>Indonesia in numbers</h1>
    <p class="lede">${COUNTRY.tagline} ${COUNTRY.provinces} provinces, ${formatMillions(285.7)} people,
    a $1,445.6 billion economy &mdash; every figure below names its source and year.</p>
    <p class="hero-facts"><strong>Capital:</strong> ${COUNTRY.capital} &middot; <strong>Language:</strong> ${COUNTRY.language} &middot;
    <strong>Currency:</strong> ${COUNTRY.currency} &middot; <strong>Land area:</strong> 1,904,569 km&sup2; &middot;
    <strong>Islands:</strong> 17,000+</p>
  </section>
  ${kpiCards()}
  <section class="panel">
    <div class="panel-head">
      <h2 id="chart-title">${overviewMetric === "population" ? "Population, 2020&ndash;2025" : overviewMetric === "gdp" ? "GDP, 2020&ndash;2025" : "Real GDP growth, 2020&ndash;2025"}</h2>
      <div class="toggle" role="group" aria-label="Choose indicator">
        <button data-metric="population" class="${overviewMetric === "population" ? "on" : ""}">Population</button>
        <button data-metric="gdp" class="${overviewMetric === "gdp" ? "on" : ""}">GDP</button>
        <button data-metric="growth" class="${overviewMetric === "growth" ? "on" : ""}">Growth</button>
      </div>
    </div>
    <div class="chart">${chart}</div>
    ${sourceNote(chartSource)}
  </section>
  <section class="panel">
    <h2>Where the people live</h2>
    <p>Java holds more than half the country. Six island groups, mid-2024, BPS:</p>
    <div class="island-grid">
      ${ISLANDS.map((g) => `<article class="island"><span class="island-pop">${formatMillions(g.population)}</span><span class="island-name">${g.name}</span><span class="island-note">${g.share}% of Indonesia &middot; ${g.note}</span></article>`).join("")}
    </div>
    ${sourceNote("BPS mid-2024 estimates, rounded; shares of the 281.6M mid-2024 total")}
    <p><a class="button" href="#/regions">See all regions &rarr;</a></p>
  </section>
  <section class="panel">
    <h2>What this site is</h2>
    <p>NusaData is an independent, original statistics site. It is not affiliated with BPS or any government
    body. Figures are copied from the official releases named under each chart and on the
    <a href="#/sources">Sources</a> page, and the site works fully offline &mdash; no network request is made.</p>
  </section>`;
}

// ---- Population -----------------------------------------------------------
let popSort = "population";
let popQuery = "";

function provinceRows(list) {
  return list.map((p) => {
    const d = densityOf(p);
    return `<tr><td>${p.name}</td><td>${p.capital}</td><td>${p.island}</td>` +
      `<td class="num">${p.population.toFixed(1)}</td><td class="num">${p.area.toLocaleString("en-US")}</td>` +
      `<td class="num">${d.toLocaleString("en-US")}</td></tr>`;
  }).join("");
}

function filteredProvinces() {
  let list = PROVINCES.filter((p) =>
    !popQuery || p.name.toLowerCase().includes(popQuery) || p.capital.toLowerCase().includes(popQuery));
  const key = popSort === "name" ? (a, b) => a.name.localeCompare(b.name)
    : popSort === "density" ? (a, b) => densityOf(b) - densityOf(a)
    : popSort === "area" ? (a, b) => b.area - a.area
    : (a, b) => b.population - a.population;
  return [...list].sort(key);
}

function populationPage() {
  const chart = lineChart(
    POPULATION_SERIES.map((d) => ({ label: String(d.year), value: d.value })),
    { label: "Population of Indonesia, 2020 to 2025, millions", valueLabel: (v) => v.toFixed(1) + "M" }
  );
  const bars = shareBars(
    PROVINCES.slice(0, 8).map((p) => ({ label: p.name, value: p.population })),
    { valueLabel: (v) => v.toFixed(1) + "M" }
  );
  const rows = filteredProvinces();
  return `
  <h1>Population</h1>
  <p class="lede">285.7 million people in 2025 &mdash; the world's fourth-largest population &mdash; growing about 0.8% a year.</p>
  <section class="panel">
    <h2>Population, 2020&ndash;2025</h2>
    <div class="chart">${chart}</div>
    ${sourceNote("World Bank World Development Indicators; 2020 is the census year, later years are estimates")}
  </section>
  <section class="panel">
    <h2>Largest provinces</h2>
    <p>West Java alone has more people than Spain. Population in millions, mid-2024:</p>
    <div class="shares">${bars}</div>
    ${sourceNote("BPS mid-2024 estimates")}
  </section>
  <section class="panel">
    <h2>Provinces by the numbers</h2>
    <div class="controls">
      <label>Search <input id="prov-search" type="search" placeholder="Province or capital&hellip;" value="${popQuery}" aria-label="Search provinces"></label>
      <div class="toggle" role="group" aria-label="Sort provinces">
        <button data-sort="population" class="${popSort === "population" ? "on" : ""}">Most people</button>
        <button data-sort="density" class="${popSort === "density" ? "on" : ""}">Densest</button>
        <button data-sort="area" class="${popSort === "area" ? "on" : ""}">Largest area</button>
        <button data-sort="name" class="${popSort === "name" ? "on" : ""}">A&ndash;Z</button>
      </div>
    </div>
    <p class="result-count">${rows.length} of ${PROVINCES.length} largest provinces shown</p>
    <div class="table-wrap"><table>
      <thead><tr><th>Province</th><th>Capital</th><th>Island</th><th class="num">People (M)</th><th class="num">Area (km&sup2;)</th><th class="num">Density (/km&sup2;)</th></tr></thead>
      <tbody>${rows.length ? provinceRows(rows) : `<tr><td colspan="6">No province matches &ldquo;${popQuery}&rdquo;.</td></tr>`}</tbody>
    </table></div>
    ${sourceNote("BPS mid-2024 estimates, rounded to 0.1M; density computed from those figures")}
  </section>`;
}

// ---- Economy --------------------------------------------------------------
let econYear = 2025;

function economyPage() {
  const chart = barChart(
    GDP_SERIES.map((d) => ({ label: String(d.year), value: d.value })),
    { label: "GDP of Indonesia, 2020 to 2025, US$ billions", valueLabel: (v) => "$" + v.toLocaleString("en-US") + "B", highlight: GDP_SERIES.findIndex((d) => d.year === econYear) }
  );
  const y = GDP_SERIES.find((d) => d.year === econYear);
  const g = GROWTH_SERIES.find((d) => d.year === econYear);
  const p = POPULATION_SERIES.find((d) => d.year === econYear);
  const sectors = shareBars(SECTORS.map((s) => ({ label: s.name, value: s.share })), { valueLabel: (v) => v.toFixed(1) + "%" });
  return `
  <h1>Economy</h1>
  <p class="lede">A $1,445.6 billion economy in 2025 &mdash; the world's 17th largest &mdash; growing 5.1% in real terms.</p>
  <section class="panel">
    <h2>GDP, 2020&ndash;2025</h2>
    <div class="chart">${chart}</div>
    ${sourceNote("World Bank World Development Indicators, current US$")}
    <div class="controls">
      <span class="control-label">Pick a year:</span>
      <div class="toggle" role="group" aria-label="Pick a year">
        ${GDP_SERIES.map((d) => `<button data-year="${d.year}" class="${d.year === econYear ? "on" : ""}">${d.year}</button>`).join("")}
      </div>
    </div>
    <div class="year-detail">
      <strong>${econYear}:</strong> GDP $${y.value.toLocaleString("en-US")}B &middot; real growth ${g.value.toFixed(1)}% &middot;
      GDP per person $${Math.round((y.value * 1000) / p.value).toLocaleString("en-US")} &middot; population ${p.value.toFixed(1)}M.
    </div>
  </section>
  <section class="panel">
    <h2>What the economy makes</h2>
    <p>Share of GDP by sector, 2024. Manufacturing is the largest single sector; services together are more than half.</p>
    <div class="shares">${sectors}</div>
    ${sourceNote("BPS, 2024")}
  </section>
  <section class="panel">
    <h2>Trade, ${TRADE.year}</h2>
    <div class="kpi-grid">
      <article class="kpi"><span class="kpi-value">$${TRADE.exports}B</span><span class="kpi-label">Exports</span><span class="kpi-note">${TRADE.year}, ${TRADE.source}</span></article>
      <article class="kpi"><span class="kpi-value">$${TRADE.imports}B</span><span class="kpi-label">Imports</span><span class="kpi-note">${TRADE.year}, ${TRADE.source}</span></article>
      <article class="kpi"><span class="kpi-value">$${TRADE.surplus}B</span><span class="kpi-label">Trade surplus</span><span class="kpi-note">${TRADE.year}, ${TRADE.source}</span></article>
    </div>
    <p>Top exports: ${TRADE.topExports.join(", ")}.</p>
    ${sourceNote("BPS trade statistics, " + TRADE.year)}
  </section>`;
}

// ---- People ---------------------------------------------------------------
function peoplePage() {
  return `
  <h1>People</h1>
  <p class="lede">How Indonesians live: how long they live, how many can read, where they work, and how many live in poverty.</p>
  <section class="panel">
    <h2>Health, education and work</h2>
    <div class="people-grid">
      ${PEOPLE.map((p) => `<article class="person-stat"><span class="person-value">${p.value}</span><span class="person-label">${p.label}</span><span class="person-note">${p.year} &middot; ${p.source}</span></article>`).join("")}
    </div>
  </section>
  <section class="panel">
    <h2>What the numbers mean</h2>
    <p><strong>Poverty keeps falling.</strong> The poverty rate was 8.57% in September 2024 &mdash; 24.06 million people &mdash;
    down from 9.03% in March 2024 (BPS). The poverty line that month was Rp 595,242 per person per month.</p>
    <p><strong>Jobs are tight but improving.</strong> Open unemployment was 4.91% in August 2024 (BPS Sakernas),
    down from 5.32% a year earlier, with 7.47 million people unemployed out of a 152.11 million labour force.</p>
    <p><strong>Life is getting longer.</strong> Life expectancy reached 71.3 years in 2024 (World Bank), up from
    about 66 years in 2000.</p>
    <p><strong>Most people now live in towns and cities.</strong> 58.6% of the population was urban in 2024 (World Bank),
    and the median age was 30.5 years (UN).</p>
  </section>`;
}

// ---- Regions --------------------------------------------------------------
let regionIsland = "All";
let regionQuery = "";

function regionsPage() {
  const list = PROVINCES.filter((p) =>
    (regionIsland === "All" || p.island === regionIsland) &&
    (!regionQuery || p.name.toLowerCase().includes(regionQuery) || p.capital.toLowerCase().includes(regionQuery)));
  const islands = ["All", ...ISLANDS.map((g) => g.name.split(" ")[0])];
  return `
  <h1>Regions</h1>
  <p class="lede">38 provinces across six island groups. The twelve largest provinces below hold about three quarters of the country.</p>
  <section class="panel">
    <h2>Island groups</h2>
    <div class="island-grid">
      ${ISLANDS.map((g) => `<article class="island"><span class="island-pop">${formatMillions(g.population)}</span><span class="island-name">${g.name}</span><span class="island-note">${g.share}% of Indonesia &middot; ${g.note}</span></article>`).join("")}
    </div>
    ${sourceNote("BPS mid-2024 estimates, rounded")}
  </section>
  <section class="panel">
    <h2>Largest provinces</h2>
    <div class="controls">
      <label>Search <input id="region-search" type="search" placeholder="Province or capital&hellip;" value="${regionQuery}" aria-label="Search provinces"></label>
      <div class="toggle" role="group" aria-label="Filter by island">
        ${islands.map((n) => `<button data-island="${n}" class="${regionIsland === n ? "on" : ""}">${n}</button>`).join("")}
      </div>
    </div>
    <p class="result-count">${list.length} province${list.length === 1 ? "" : "s"} shown</p>
    <div class="table-wrap"><table>
      <thead><tr><th>Province</th><th>Capital</th><th>Island</th><th class="num">People (M)</th><th class="num">Area (km&sup2;)</th><th class="num">Density (/km&sup2;)</th></tr></thead>
      <tbody>${list.length ? provinceRows(list) : `<tr><td colspan="6">No province matches that filter.</td></tr>`}</tbody>
    </table></div>
    ${sourceNote("BPS mid-2024 estimates, rounded to 0.1M; density computed from those figures")}
  </section>`;
}

// ---- Sources --------------------------------------------------------------
function sourcesPage() {
  return `
  <h1>Sources &amp; method</h1>
  <p class="lede">Every figure on this site names its source and year. Nothing here is estimated by NusaData itself.</p>
  <section class="panel">
    <h2>Where the numbers come from</h2>
    <div class="table-wrap"><table>
      <thead><tr><th>Source</th><th>Used for</th><th>Site</th></tr></thead>
      <tbody>${SOURCES.map((s) => `<tr><td>${s.name}</td><td>${s.what}</td><td>${s.url}</td></tr>`).join("")}</tbody>
    </table></div>
  </section>
  <section class="panel">
    <h2>Method notes</h2>
    <ul class="notes">
      <li><strong>Population:</strong> World Bank WDI totals; the 2020 value is the census count, later years are estimates. Province figures are BPS mid-2024 estimates, rounded to 0.1 million.</li>
      <li><strong>GDP:</strong> current US dollars from the World Bank; growth rates are real (inflation-adjusted) from the IMF and BPS.</li>
      <li><strong>Poverty:</strong> the BPS national poverty line &mdash; the cost of 2,100 calories a day plus basic non-food needs.</li>
      <li><strong>Unemployment:</strong> the BPS open unemployment rate from the National Labour Force Survey (Sakernas).</li>
      <li><strong>Density:</strong> computed by NusaData from the published population and area figures shown.</li>
      <li><strong>Rounding:</strong> figures are shown rounded; totals may differ by 0.1 from the sum of rounded parts.</li>
    </ul>
  </section>
  <section class="panel">
    <h2>About NusaData</h2>
    <p>NusaData is an original, independent statistics site built for the make.fun national statistics bounty.
    It is not affiliated with BPS, the World Bank, the IMF or the UN. The site is static files only and works
    fully offline: it makes no network request. Last updated with 2025 figures, November 2026.</p>
  </section>`;
}

// ---- Router ---------------------------------------------------------------
const PAGES = {
  "#/": overviewPage,
  "#/population": populationPage,
  "#/economy": economyPage,
  "#/people": peoplePage,
  "#/regions": regionsPage,
  "#/sources": sourcesPage,
};

export function currentRoute() {
  const h = window.location.hash || "#/";
  return PAGES[h] ? h : "#/";
}

export function render() {
  const route = currentRoute();
  const view = document.getElementById("view");
  view.innerHTML = PAGES[route]();
  document.querySelectorAll(".mainnav a").forEach((a) => {
    a.classList.toggle("active", a.getAttribute("href") === route);
  });
  window.scrollTo(0, 0);
  bindControls(route);
}

function rerender() {
  render();
}

function bindControls(route) {
  if (route === "#/") {
    document.querySelectorAll("[data-metric]").forEach((b) => {
      b.addEventListener("click", () => { overviewMetric = b.dataset.metric; rerender(); });
    });
  }
  if (route === "#/population") {
    const search = document.getElementById("prov-search");
    if (search) {
      search.addEventListener("input", () => { popQuery = search.value.trim().toLowerCase(); rerender(); const s = document.getElementById("prov-search"); if (s) { s.focus(); s.setSelectionRange(s.value.length, s.value.length); } });
    }
    document.querySelectorAll("[data-sort]").forEach((b) => {
      b.addEventListener("click", () => { popSort = b.dataset.sort; rerender(); });
    });
  }
  if (route === "#/economy") {
    document.querySelectorAll("[data-year]").forEach((b) => {
      b.addEventListener("click", () => { econYear = Number(b.dataset.year); rerender(); });
    });
  }
  if (route === "#/regions") {
    const search = document.getElementById("region-search");
    if (search) {
      search.addEventListener("input", () => { regionQuery = search.value.trim().toLowerCase(); rerender(); const s = document.getElementById("region-search"); if (s) { s.focus(); s.setSelectionRange(s.value.length, s.value.length); } });
    }
    document.querySelectorAll("[data-island]").forEach((b) => {
      b.addEventListener("click", () => { regionIsland = b.dataset.island; rerender(); });
    });
  }
}
