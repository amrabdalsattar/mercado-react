export const BASE_URL = import.meta.env.VITE_API_URL || '/api/v1';

export const PAYMENT_METHODS = [
  { value: 'card',   label: 'Credit / Debit Card' },
  { value: 'wallet', label: 'Wallet Balance' },
];

export const SORT_OPTIONS = [
  { value: 'newest',    label: 'Newest First' },
  { value: 'popular',   label: 'Most Popular' },
  { value: 'price_asc', label: 'Price: Low to High' },
  { value: 'price_desc',label: 'Price: High to Low' },
];

export const ORDER_STATUSES = {
  pending:    { label: 'Pending',    color: '#D97706' },
  confirmed:  { label: 'Confirmed',  color: '#2563EB' },
  shipped:    { label: 'Shipped',    color: '#7C3AED' },
  delivered:  { label: 'Delivered',  color: '#16A34A' },
  cancelled:  { label: 'Cancelled',  color: '#DC2626' },
};

export const SESSION_KEY = 'mercado_session_id';
export const DEFAULT_PAGE_SIZE = 12;
