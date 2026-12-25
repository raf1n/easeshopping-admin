import { useAppSelector } from '@/store/hooks';
import { useLogoutMutation } from './authApi';

export function useLogOut() {
  const refreshToken = useAppSelector((state) => state.session.current?.refreshToken);
  const [logout] = useLogoutMutation();
  return async () => {
    if (refreshToken) await logout({ refreshToken });
  };
}
