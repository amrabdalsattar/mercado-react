const CODE_MESSAGES = {
  INVALID_CREDENTIALS: 'Incorrect email or password. Please try again.',
  INSUFFICIENT_STOCK:  'Sorry, this item is out of stock.',
  UNAUTHORIZED:        'You must be logged in to do that.',
  NOT_FOUND:           'The requested resource was not found.',
  VALIDATION_ERROR:    'Please check your input and try again.',
  COUPON_INVALID:      'This promo code is invalid or expired.',
  COUPON_EXPIRED:      'This promo code has expired.',
  EMAIL_ALREADY_EXISTS:'An account with this email already exists.',
  REVIEW_NOT_PURCHASED:'You can only review products you have purchased.',
  INSUFFICIENT_BALANCE:'Your wallet balance is insufficient.',
};

/**
 * Extract a human-readable message from an API error.
 * @param {unknown} error — the error thrown by Axios
 * @returns {string}
 */
export const getErrorMessage = (error) => {
  const data = error?.response?.data;
  const status = error?.response?.status;

  if (data?.error?.code && CODE_MESSAGES[data.error.code]) {
    return CODE_MESSAGES[data.error.code];
  }

  if (data?.error?.message) return data.error.message;

  if (data?.code && CODE_MESSAGES[data.code]) {
    return CODE_MESSAGES[data.code];
  }

  if (data?.message) return data.message;

  if (status === 401) {
    return 'Incorrect email or password. Please try again.';
  }

  if (status === 403) {
    return 'Your account is not allowed to do that right now.';
  }

  if (status === 404) {
    return 'The requested resource was not found.';
  }

  if (status === 429) {
    return 'Too many attempts. Please wait a moment and try again.';
  }

  if (status >= 500) {
    return 'Server error. Please try again in a moment.';
  }

  if (error?.message === 'Network Error') {
    return 'Network error — please check your connection.';
  }

  return 'Something went wrong. Please try again.';
};
