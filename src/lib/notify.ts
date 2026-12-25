import toast from 'react-hot-toast';
import { errorMessage } from './errorMessage';

/** Shows how a request ended. Answers whether it worked. */
export async function notify(request: Promise<unknown>, successMessage?: string): Promise<boolean> {
  try {
    await request;
    if (successMessage) toast.success(successMessage);
    return true;
  } catch (error) {
    toast.error(errorMessage(error));
    return false;
  }
}
