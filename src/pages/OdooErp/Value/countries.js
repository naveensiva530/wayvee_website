const flags = import.meta.glob('@/assets/icons/flags/*.svg', { eager: true, import: 'default', query: '?url' })

/* Name, city, flag, latitude and longitude of the city. The first five stand left of the globe. */
export const COUNTRIES = [
  ['New Zealand', 'Auckland', 'nz', -36.85, 174.76],
  ['United States', 'New York', 'us', 40.71, -74.01],
  ['Canada', 'Toronto', 'ca', 43.65, -79.38],
  ['Hong Kong', 'Victoria Harbour', 'hk', 22.29, 114.17],
  ['Singapore', 'Marina Bay', 'sg', 1.28, 103.86],
  ['Armenia', 'Yerevan', 'am', 40.18, 44.51],
  ['Chile', 'Santiago', 'cl', -33.45, -70.67],
  ['Colombia', 'Bogotá', 'co', 4.71, -74.07],
  ['Saudi Arabia', 'Riyadh', 'sa', 24.71, 46.68],
  ['Dubai', 'Downtown Dubai', 'ae', 25.2, 55.27],
].map(([name, city, flag, lat, lon]) => ({
  name,
  city,
  flag: flags[`/src/assets/icons/flags/${flag}.svg`],
  lat,
  lon,
}))
