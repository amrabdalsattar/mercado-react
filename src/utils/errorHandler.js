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

  if (data?.code && CODE_MESSAGES[data.code]) {
    return CODE_MESSAGES[data.code];
  }

  if (data?.message) return data.message;

  if (error?.message === 'Network Error') {
    return 'Network error — please check your connection.';
  }

  return 'Something went wrong. Please try again.';
};
