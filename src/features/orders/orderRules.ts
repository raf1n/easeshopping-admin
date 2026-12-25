import type { Order } from '@/types/api';

/** A closed order stays closed, because its stock may be sold again. */
export const canChangeStatus = ({ stockReleased }: Pick<Order, 'stockReleased'>) => !stockReleased;

/** Orders with a sale in them are kept for the records. */
export const canDeleteOrder = ({ orderStatus }: Pick<Order, 'orderStatus'>) =>
  orderStatus === 'declined' || orderStatus === 'cancelled';
