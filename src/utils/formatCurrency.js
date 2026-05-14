/**
 * Format a numeric amount as a locale-aware currency string.
 * Defaults to EGP (Egyptian Pound) as the app's primary currency.
 */
export const formatCurrency = (amount, currency = 'EGP', locale = 'en-EG') => {
  if (amount == null || isNaN(amount)) return '—';
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
};

export const formatCompact = (amount) => {
  if (amount == null || isNaN(amount)) return '—';
  return new Intl.NumberFormat('en', { notation: 'compact' }).format(amount);
};
