import client from './client';

export const getCart     = ()     => client.get('/cart').then(r => r.data);
export const addToCart   = (data) => client.post('/cart/add', data).then(r => r.data);
export const updateCart  = (data) => client.patch('/cart/update', data).then(r => r.data);
export const removeFromCart = (id) => client.delete(`/cart/remove/${id}`).then(r => r.data);
export const applyCoupon = (data) => client.post('/cart/coupon', data).then(r => r.data);
