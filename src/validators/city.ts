const CITY_REGEX = /^\p{L}[\p{L}\s'’ʼ-]*$/u;

export const formatCity = (city: string) => {
  const normalizeCity = city
    .trim()
    .replace(/\s+/g, ' ')
    .replace(/^(м\.|місто)\s*/i, '')
    .toUpperCase();
  return normalizeCity;
};

export const isValidCity = (city: string): boolean =>
  city.length >= 2 && city.length <= 40 && CITY_REGEX.test(city);
