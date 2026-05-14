import client from './client';

export const registerSeller  = (data) => client.post('/seller/register', data).then(r => r.data);
export const getSellerDashboard = ()  => client.get('/seller/dashboard').then(r => r.data);
export const getSellerProducts   = () => client.get('/seller/products').then(r => r.data);
export const requestPayout = (data)   => client.post('/seller/payout', data).then(r => r.data);
