import { IMGBB_KEY } from './config';

export const MAX_IMAGE_MB = 5;
export const canUploadImages = Boolean(IMGBB_KEY);

/** Stores a picture at ImgBB and answers its address. */
export async function uploadImage(file: File): Promise<string> {
  if (!file.type.startsWith('image/')) throw new Error('Choose a picture');
  if (file.size > MAX_IMAGE_MB * 1024 * 1024) throw new Error(`The picture must be smaller than ${MAX_IMAGE_MB} MB`);

  const body = new FormData();
  body.append('image', file);
  const response = await fetch(`https://api.imgbb.com/1/upload?key=${IMGBB_KEY}`, { method: 'POST', body });
  if (!response.ok) throw new Error('The picture could not be uploaded. Try again');
  const { data } = (await response.json()) as { data: { url: string } };
  return data.url;
}
