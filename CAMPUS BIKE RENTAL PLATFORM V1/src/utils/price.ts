export const calculateRidePrice = (durationMinutes: number, ratePerMinute: number = 0.5): number => {
  return durationMinutes * ratePerMinute;
};

export const formatCurrency = (amount: number, currency: string = 'USD'): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency,
  }).format(amount);
};
