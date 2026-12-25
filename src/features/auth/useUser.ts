import { useAppSelector } from '@/store/hooks';
import { selectUser } from './sessionSlice';

/** The signed-in admin or seller, or null. */
export const useUser = () => useAppSelector(selectUser);
