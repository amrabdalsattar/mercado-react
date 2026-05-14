import client from './client';

export const getReviews    = (productId, params) =>
  client.get(`/reviews/product/${productId}`, { params }).then(r => r.data);
export const submitReview  = (data) =>
  client.post('/reviews', data).then(r => r.data);
