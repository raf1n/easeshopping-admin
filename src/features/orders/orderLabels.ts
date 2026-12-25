import type { Tone } from '@/components/ui/Badge';
import type { OrderStatus, PaymentMethod } from '@/types/api';

export const ORDER_STATUSES: Record<OrderStatus, string> = {
  pending: 'Pending',
  in_progress: 'In progress',
  delivered: 'Delivered',
  completed: 'Completed',
  declined: 'Declined',
  cancelled: 'Cancelled',
};

export const ORDER_TONES: Record<OrderStatus, Tone> = {
  pending: 'wait',
  in_progress: 'wait',
  delivered: 'good',
  completed: 'good',
  declined: 'bad',
  cancelled: 'bad',
};

export const PAYMENT_STATUSES = { pending: 'Not paid', success: 'Paid' };

export const PAYMENT_METHODS: Record<PaymentMethod, string> = {
  cod: 'Cash on delivery',
  ssl: 'SSLCommerz',
  bKash: 'bKash',
};
