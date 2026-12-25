import { expect, it } from 'vitest';
import { formValues } from './formValues';

it('trims text, but never a password', () => {
  document.body.innerHTML = `
    <form>
      <input name="name" value="  Ann  " />
      <input name="password" type="password" value=" secret " />
      <input name="rating" type="radio" value="1" />
      <input name="rating" type="radio" value="2" checked />
    </form>`;
  expect(formValues(document.querySelector('form')!)).toEqual({ name: 'Ann', password: ' secret ', rating: '2' });
});
