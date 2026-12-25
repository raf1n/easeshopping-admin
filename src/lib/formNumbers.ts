/** An empty number field means "none", not zero. */
export const numberOrNull = (text = '') => (text === '' ? null : Number(text));
