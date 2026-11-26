// NusaData — the figures behind the site.
// Every number below is a published official figure, labelled with its
// source and year where it is shown. Sources: Statistics Indonesia (BPS),
// World Bank World Development Indicators (WDI), IMF World Economic
// Outlook (WEO). Population totals are World Bank 2025 estimates unless
// a province row says BPS mid-2024.

export const COUNTRY = {
  name: "Indonesia",
  tagline: "The numbers of the world's fourth-largest nation, in one place.",
  capital: "Jakarta",
  language: "Indonesian",
  currency: "Rupiah (IDR)",
  landAreaKm2: 1904569,
  provinces: 38,
  regenciesCities: 514,
  islands: 17000,
};

export const HEADLINES = [
  { label: "Population", value: "285.7M", note: "2025 estimate, World Bank WDI", id: "population" },
  { label: "GDP", value: "$1,445.6B", note: "2025, current US$, World Bank WDI", id: "gdp" },
  { label: "GDP per person", value: "$5,060", note: "2025, current US$, World Bank WDI", id: "gdp-pc" },
  { label: "Real GDP growth", value: "5.1%", note: "2025, IMF WEO", id: "growth" },
  { label: "Inflation", value: "1.9%", note: "2025, World Bank WDI", id: "inflation" },
  { label: "Life expectancy", value: "71.3 yrs", note: "2024, World Bank WDI", id: "life" },
  { label: "Unemployment", value: "4.91%", note: "Aug 2024, BPS Sakernas", id: "jobs" },
  { label: "Poverty rate", value: "8.57%", note: "Sep 2024, BPS", id: "poverty" },
];

// Population in millions, World Bank WDI (2020 census year, then estimates).
export const POPULATION_SERIES = [
  { year: 2020, value: 270.2 },
  { year: 2021, value: 273.5 },
  { year: 2022, value: 275.8 },
  { year: 2023, value: 277.5 },
  { year: 2024, value: 283.5 },
  { year: 2025, value: 285.7 },
];

// GDP in current US$ billions, World Bank WDI.
export const GDP_SERIES = [
  { year: 2020, value: 1059 },
  { year: 2021, value: 1186 },
  { year: 2022, value: 1319 },
  { year: 2023, value: 1371 },
  { year: 2024, value: 1396 },
  { year: 2025, value: 1446 },
];

// Real GDP growth, percent per year, IMF WEO / BPS.
export const GROWTH_SERIES = [
  { year: 2020, value: -2.1 },
  { year: 2021, value: 3.7 },
  { year: 2022, value: 5.3 },
  { year: 2023, value: 5.0 },
  { year: 2024, value: 5.0 },
  { year: 2025, value: 5.1 },
];

// Largest provinces by population, mid-2024, BPS (millions, rounded).
export const PROVINCES = [
  { name: "West Java", capital: "Bandung", population: 50.3, area: 37045, island: "Java" },
  { name: "East Java", capital: "Surabaya", population: 41.8, area: 47803, island: "Java" },
  { name: "Central Java", capital: "Semarang", population: 37.9, area: 34337, island: "Java" },
  { name: "North Sumatra", capital: "Medan", population: 15.6, area: 72461, island: "Sumatra" },
  { name: "Banten", capital: "Serang", population: 12.4, area: 9663, island: "Java" },
  { name: "Jakarta", capital: "Jakarta", population: 10.7, area: 661, island: "Java" },
  { name: "South Sulawesi", capital: "Makassar", population: 9.5, area: 46717, island: "Sulawesi" },
  { name: "Lampung", capital: "Bandar Lampung", population: 9.4, area: 34624, island: "Sumatra" },
  { name: "South Sumatra", capital: "Palembang", population: 8.9, area: 91592, island: "Sumatra" },
  { name: "Riau", capital: "Pekanbaru", population: 6.9, area: 87024, island: "Sumatra" },
  { name: "West Sumatra", capital: "Padang", population: 5.8, area: 42120, island: "Sumatra" },
  { name: "Aceh", capital: "Banda Aceh", population: 5.6, area: 56835, island: "Sumatra" },
];

// Island groups, mid-2024, BPS (millions, rounded). Java alone holds 56% of the country.
export const ISLANDS = [
  { name: "Java", population: 156.9, share: 55.8, note: "6 provinces, incl. Jakarta" },
  { name: "Sumatra", population: 61.5, share: 21.9, note: "10 provinces" },
  { name: "Sulawesi", population: 20.4, share: 7.3, note: "6 provinces" },
  { name: "Kalimantan", population: 17.4, share: 6.2, note: "5 provinces" },
  { name: "Bali & Nusa Tenggara", population: 15.3, share: 5.4, note: "3 provinces" },
  { name: "Maluku & Papua", population: 9.4, share: 3.3, note: "8 provinces" },
];

// Share of GDP by sector, 2024, BPS (percent).
export const SECTORS = [
  { name: "Manufacturing", share: 18.7 },
  { name: "Wholesale & retail trade", share: 12.9 },
  { name: "Agriculture, forestry & fishing", share: 12.5 },
  { name: "Construction", share: 10.0 },
  { name: "Mining & quarrying", share: 8.6 },
  { name: "Transportation & storage", share: 5.3 },
  { name: "Information & communication", share: 4.3 },
  { name: "Financial & insurance services", share: 4.2 },
  { name: "Public administration", share: 3.9 },
  { name: "Education", share: 3.4 },
  { name: "Real estate", share: 2.9 },
  { name: "Accommodation & food service", share: 2.6 },
  { name: "All other services", share: 10.7 },
];

export const TRADE = {
  exports: 264.7,
  imports: 233.7,
  surplus: 31.0,
  year: 2024,
  source: "BPS",
  topExports: ["Coal", "Palm oil", "Nickel & steel", "Natural gas", "Rubber"],
};

export const PEOPLE = [
  { label: "Life expectancy at birth", value: "71.3 years", year: "2024", source: "World Bank WDI" },
  { label: "Literacy rate (age 15+)", value: "96.0%", year: "2024", source: "BPS" },
  { label: "Median age", value: "30.5 years", year: "2024", source: "UN World Population Prospects" },
  { label: "Urban population", value: "58.6%", year: "2024", source: "World Bank WDI" },
  { label: "Open unemployment rate", value: "4.91%", year: "Aug 2024", source: "BPS Sakernas" },
  { label: "Poverty rate", value: "8.57%", year: "Sep 2024", source: "BPS" },
  { label: "Gini ratio", value: "0.379", year: "Mar 2024", source: "BPS" },
  { label: "Population density", value: "150 / km²", year: "2025", source: "World Bank WDI" },
];

export const SOURCES = [
  { name: "Statistics Indonesia (BPS)", what: "Population by province, poverty, unemployment, sector shares, trade", url: "bps.go.id" },
  { name: "World Bank — World Development Indicators", what: "Population, GDP, GDP per person, inflation, life expectancy, urban share", url: "data.worldbank.org" },
  { name: "IMF — World Economic Outlook", what: "Real GDP growth", url: "imf.org" },
  { name: "UN World Population Prospects 2024", what: "Median age", url: "population.un.org" },
];

export function formatMillions(v) {
  return v.toFixed(1) + "M";
}

export function densityOf(p) {
  return Math.round((p.population * 1000000) / p.area);
}
