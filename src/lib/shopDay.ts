const DAY = 24 * 60 * 60 * 1000;

/** The moment a date ends in Bangladesh, which is UTC+6 all year. */
export const endOfShopDay = (date: string) => Date.parse(`${date.slice(0, 10)}T00:00:00+06:00`) + DAY;
