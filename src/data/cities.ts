// Typed access to the supplied city reference dataset (public/data/cities.json).
// The file is intentionally not imported statically: it contains ~30k rows and
// is only fetched when a caller needs city lookup.

export interface CityRecord {
  id: number;
  name: string;
  aliases: string;
  countryCode: string;
  code: number;
  latitude: number;
  longitude: number;
  timezone: string;
  population: number;
}

export const CITIES_DATA_URL = '/data/cities.json';

export async function loadCities(): Promise<CityRecord[]> {
  const response = await fetch(CITIES_DATA_URL);
  if (!response.ok) throw new Error('تعذر تحميل بيانات المدن');
  return response.json();
}

export function findCity(
  cities: CityRecord[],
  query: string
): CityRecord | undefined {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return undefined;
  return cities.find(
    (city) =>
      city.name.toLowerCase().includes(normalized) ||
      city.aliases.toLowerCase().includes(normalized)
  );
}
