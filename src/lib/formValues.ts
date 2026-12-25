/** The text fields of a form, by name. Spaces around a value are removed, except in passwords. */
export function formValues(form: HTMLFormElement): Record<string, string> {
  const values: Record<string, string> = {};
  for (const [name, value] of new FormData(form)) {
    if (typeof value !== 'string') continue;
    const field = form.elements.namedItem(name);
    const isPassword = field instanceof HTMLInputElement && field.type === 'password';
    values[name] = isPassword ? value : value.trim();
  }
  return values;
}
