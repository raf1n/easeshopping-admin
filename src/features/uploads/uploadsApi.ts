import { baseApi } from '@/store/baseApi';
import type { UploadForm } from '@/types/api';

export const MAX_IMAGE_MB = 5;
const IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/avif'];
/** For the `accept` of a file input. */
export const ACCEPTED_IMAGES = IMAGE_TYPES.join(',');

const refuse = (message: string) => ({ error: { status: 400, data: { message } } });

export const uploadsApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    /** Asks the shop for permission, then sends the picture straight to Cloudinary. Answers its address. */
    uploadImage: build.mutation<string, File>({
      queryFn: async (file, _api, _options, request) => {
        if (!IMAGE_TYPES.includes(file.type)) return refuse('Choose a JPG, PNG, WebP or AVIF picture');
        if (file.size > MAX_IMAGE_MB * 1024 * 1024) {
          return refuse(`The picture must be smaller than ${MAX_IMAGE_MB} MB`);
        }

        const permission = await request({ url: '/uploads', method: 'POST' });
        if (permission.error?.status === 503) return refuse('Picture uploads are not set up yet');
        if (permission.error) return { error: permission.error };

        const address = await sendPicture(permission.data as UploadForm, file);
        return address ? { data: address } : refuse('The picture could not be uploaded. Try again');
      },
    }),
  }),
});

/** Answers nothing when Cloudinary refuses the picture or cannot be reached. */
async function sendPicture({ url, fields }: UploadForm, file: File): Promise<string | undefined> {
  const body = new FormData();
  Object.entries(fields).forEach(([name, value]) => body.append(name, value));
  body.append('file', file);
  try {
    const response = await fetch(url, { method: 'POST', body });
    return response.ok ? ((await response.json()) as { secure_url: string }).secure_url : undefined;
  } catch {
    return undefined;
  }
}

export const { useUploadImageMutation } = uploadsApi;
