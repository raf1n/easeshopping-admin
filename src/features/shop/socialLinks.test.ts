import { expect, it } from 'vitest';
import { linksToSave } from './socialLinks';

it('leaves out unfinished links and extra spaces', () => {
  const links = [
    { name: ' Facebook ', url: ' https://facebook.com/shop ' },
    { name: '', url: 'https://x.com/shop' },
    { name: 'YouTube', url: '' },
  ];
  expect(linksToSave(links)).toEqual([{ name: 'Facebook', url: 'https://facebook.com/shop' }]);
});
