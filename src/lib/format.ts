const amounts = new Intl.NumberFormat('en-US', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
  trailingZeroDisplay: 'stripIfInteger',
});
const day = new Intl.DateTimeFormat('en-US', { dateStyle: 'medium', timeZone: 'Asia/Dhaka' });

/** Taka, the only currency the payment service accepts here. */
export function formatMoney(amount: number): string {
  const text = amounts.format(Math.abs(amount));
  return `${amount < 0 ? '-' : ''}৳${text}`;
}

export const formatDate = (date: string) => day.format(new Date(date));
