import type { Tone } from '@/components/ui/Badge';
import type { Withdraw } from '@/types/api';

export const WITHDRAW_STATUSES: Record<Withdraw['status'], string> = {
  pending: 'Pending',
  paid: 'Paid',
  rejected: 'Rejected',
};

export const WITHDRAW_TONES: Record<Withdraw['status'], Tone> = { pending: 'wait', paid: 'good', rejected: 'bad' };
