/** Choices for a select field, made from records. */
export const optionsFrom = <Row>(rows: Row[] = [], value: (row: Row) => string, label: (row: Row) => string) =>
  Object.fromEntries(rows.map((row) => [value(row), label(row)]));

/** Keeps a saved choice that is no longer offered, so that saving a form does not change it. */
export const withCurrent = (options: Record<string, string>, current: string | null | undefined) =>
  current && !(current in options) ? { ...options, [current]: `${current} (inactive)` } : options;
