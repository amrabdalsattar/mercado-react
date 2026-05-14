import client from './client';

export const getProducts    = (params)  => client.get('/products', { params }).then(r => r.data);
export const getProductById = (id)      => client.get(`/products/${id}`).then(r => r.data);
export const getFeatured    = ()        => client.get('/products/featured').then(r => r.data);

export const getCategories     = ()     => client.get('/categories').then(r => r.data);
export const getCategoryBySlug = (slug) => client.get(`/categories/${slug}`).then(r => r.data);
