import { afterEach, describe, expect, it, vi } from 'vitest';
import { makeStore } from '@/store/store';
import { uploadsApi } from './uploadsApi';

const form = { url: 'https://api.cloudinary.com/v1_1/shop/image/upload', fields: { signature: 'abc', timestamp: '1' } };
const picture = (size = 10, type = 'image/png') => new File([new Uint8Array(size)], 'picture', { type });
const json = (body: object, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } });

function upload(file: File, ...answers: Response[]) {
  const fetch = vi.fn<typeof globalThis.fetch>();
  answers.forEach((answer) => fetch.mockResolvedValueOnce(answer));
  vi.stubGlobal('fetch', fetch);
  const result = makeStore().dispatch(uploadsApi.endpoints.uploadImage.initiate(file)).unwrap();
  return { fetch, result };
}

describe('uploadImage', () => {
  afterEach(() => vi.unstubAllGlobals());

  it('sends the picture to Cloudinary with the signed fields, and answers its address', async () => {
    const file = picture();
    const { fetch, result } = upload(file, json(form, 201), json({ secure_url: 'https://res.cloudinary.com/a.png' }));
    expect(await result).toBe('https://res.cloudinary.com/a.png');

    const [url, request] = fetch.mock.calls[1]!;
    const body = request?.body as FormData;
    expect(url).toBe(form.url);
    expect(body.get('signature')).toBe('abc');
    expect(body.get('timestamp')).toBe('1');
    expect((body.get('file') as File).size).toBe(file.size);
  });

  it.each([
    ['a file that is not a picture', picture(10, 'application/pdf'), 'Choose a JPG, PNG, WebP or AVIF picture'],
    ['a picture that is too large', picture(5 * 1024 * 1024 + 1), 'The picture must be smaller than 5 MB'],
  ])('refuses %s without sending anything', async (_what, file, message) => {
    const { fetch, result } = upload(file);
    await expect(result).rejects.toMatchObject({ data: { message } });
    expect(fetch).not.toHaveBeenCalled();
  });

  it('says so when the shop has no place for pictures yet', async () => {
    const { result } = upload(picture(), json({ message: 'Picture uploads are not configured' }, 503));
    await expect(result).rejects.toMatchObject({ data: { message: 'Picture uploads are not set up yet' } });
  });

  it('says so when Cloudinary refuses the picture', async () => {
    const { result } = upload(picture(), json(form, 201), json({ error: { message: 'Invalid' } }, 400));
    await expect(result).rejects.toMatchObject({ data: { message: 'The picture could not be uploaded. Try again' } });
  });
});
