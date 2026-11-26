# NusaData — Indonesia in Numbers

**6 sections, 4 charts, 12 provinces, 38-province coverage, 285.7M people, $1,445.6B GDP (2025)**

An original national statistics site for Indonesia, built for the make.fun bounty
[Make the best national statistics site](https://make.fun/bounty/best-national-statistics-site-20261126-0539).

[![Bounty](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![Rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/freysiatiara/national-statistics-site-20261126/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![Reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/freysiatiara/national-statistics-site-20261126/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)

## What it is

NusaData puts Indonesia's official statistics in one place, in plain language, with every
figure naming its source and year:

- **Overview** — 8 headline indicators (population 285.7M, GDP $1,445.6B, GDP per person
  $5,060, growth 5.1%, inflation 1.9%, life expectancy 71.3 years, unemployment 4.91%,
  poverty 8.57%) plus a switchable Population / GDP / Growth chart and island-group summary.
- **Population** — 2020–2025 trend chart, largest-province bars, and a searchable, sortable
  table of the 12 largest provinces (people, area, density).
- **Economy** — GDP 2020–2025 bar chart with a working year picker, sector shares of GDP
  (manufacturing 18.7%, trade 12.9%, agriculture 12.5% …), and 2024 trade (exports $264.7B,
  imports $233.7B, surplus $31.0B).
- **People** — life expectancy, literacy, median age, urban share, unemployment, poverty,
  Gini ratio and density, each with year and source, plus plain-language explainers.
- **Regions** — six island groups (Java 156.9M, Sumatra 61.5M …) and the largest provinces,
  filterable by island and searchable.
- **Sources** — where every number comes from (BPS, World Bank WDI, IMF WEO, UN) and the
  method notes behind them.

## How to run it

The site is static files under `app/` with no build step and no network request — open
`app/index.html` through any static server, on desktop or on a phone:

```sh
cd app && python3 -m http.server 8080
# open http://localhost:8080
```

## Hand-in

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/` to the output
directory and writes `dossier.json` with `buildDossier` from `vendor/makefun-frontend.ts`
(the kit's copy, unchanged):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Figures and sources

- Population 285.7M (2025), GDP $1,445.6B (2025), GDP per person $5,060 (2025),
  inflation 1.9% (2025), life expectancy 71.3 years (2024) — World Bank, World
  Development Indicators.
- Real GDP growth 5.1% (2025) — IMF World Economic Outlook.
- Unemployment 4.91% (Aug 2024, Sakernas), poverty 8.57% (Sep 2024), sector shares
  (2024), trade (2024), province populations (mid-2024) — Statistics Indonesia (BPS).
- Median age 30.5 years (2024) — UN World Population Prospects.

NusaData is an independent, original site. It is not affiliated with BPS, the World Bank,
the IMF or the UN.
