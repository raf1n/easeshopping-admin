import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Provider } from 'react-redux';
import { afterEach, expect, it, vi } from 'vitest';
import { makeStore } from '@/store/store';
import { UploadButton } from './UploadButton';

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

it('hands over the address of the picture that was chosen', async () => {
  const answers = [{ url: 'https://upload.example.com', fields: {} }, { secure_url: 'https://res.cloudinary.com/a.png' }];
  vi.stubGlobal(
    'fetch',
    vi.fn(async () => new Response(JSON.stringify(answers.shift()), { headers: { 'content-type': 'application/json' } })),
  );
  const onUploaded = vi.fn();
  render(
    <Provider store={makeStore()}>
      <UploadButton label="Upload logo" onUploaded={onUploaded} />
    </Provider>,
  );
  await userEvent.upload(screen.getByLabelText('Upload logo'), new File(['x'], 'logo.png', { type: 'image/png' }));
  await vi.waitFor(() => expect(onUploaded).toHaveBeenCalledWith('https://res.cloudinary.com/a.png'));
});
