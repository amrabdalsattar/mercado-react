import client from './client';

export const register    = (data)  => client.post('/auth/register', data).then(r => r.data);
export const login       = (data)  => client.post('/auth/login', data).then(r => r.data);
export const refresh     = ()      => client.post('/auth/refresh').then(r => r.data);
export const logout      = ()      => client.post('/auth/logout').then(r => r.data);
export const verifyEmail = (token) => client.get(`/auth/verify-email?token=${token}`).then(r => r.data);
export const forgotPassword = (data) => client.post('/auth/forgot-password', data).then(r => r.data);
export const resetPassword  = (data) => client.patch('/auth/reset-password', data).then(r => r.data);

export const getMe        = ()     => client.get('/users/me').then(r => r.data);
export const updateMe     = (data) => client.patch('/users/me', data).then(r => r.data);
export const updateAvatar = (form) =>
  client.patch('/users/me/avatar', form, { headers: { 'Content-Type': 'multipart/form-data' } }).then(r => r.data);
export const topUpWallet  = (data) => client.post('/users/me/wallet/topup', data).then(r => r.data);
