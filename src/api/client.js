import axios from 'axios';
import { BASE_URL } from '../constants/index.js';
import { tokenManager } from '../utils/tokenManager';
import { getSessionId } from '../utils/sessionId';

/* ── Create the Axios instance ─────────────────────────── */
const client = axios.create({
  baseURL: BASE_URL,
  withCredentials: true,
  headers: { 'Content-Type': 'application/json' },
});

/* ── Request interceptor — attach auth + session headers ── */
client.interceptors.request.use((config) => {
  const token = tokenManager.get();
  if (token) {
    config.headers['Authorization'] = `Bearer ${token}`;
  }
  config.headers['x-session-id'] = getSessionId();
  return config;
});

/* ── Response interceptor — handle 401 / token refresh ─── */
let isRefreshing = false;
let refreshSubscribers = [];

const onRefreshed = (newToken) =>
  refreshSubscribers.forEach((cb) => cb(newToken));

const addRefreshSubscriber = (cb) => refreshSubscribers.push(cb);

client.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    const requestUrl = originalRequest?.url ?? '';
    const isRefreshRequest = requestUrl.includes('/auth/refresh');
    const isPublicAuthRequest = [
      '/auth/login',
      '/auth/register',
      '/auth/forgot-password',
      '/auth/reset-password',
      '/auth/verify-email',
    ].some((path) => requestUrl.includes(path));

    if (error.response?.status === 401 && !originalRequest?._retry && !isRefreshRequest && !isPublicAuthRequest) {
      if (isRefreshing) {
        // Queue this request until the refresh resolves
        return new Promise((resolve) => {
          addRefreshSubscriber((token) => {
            originalRequest.headers['Authorization'] = `Bearer ${token}`;
            resolve(client(originalRequest));
          });
        });
      }

      originalRequest._retry = true;
      isRefreshing = true;

      try {
        const { data } = await client.post('/auth/refresh');
        const refreshPayload = data?.data ?? data;
        const newToken = refreshPayload?.accessToken;

        if (!newToken) {
          throw new Error('Refresh token response did not include an access token.');
        }

        tokenManager.set(newToken);
        onRefreshed(newToken);
        refreshSubscribers = [];
        isRefreshing = false;
        originalRequest.headers['Authorization'] = `Bearer ${newToken}`;
        return client(originalRequest);
      } catch (_refreshError) {
        isRefreshing = false;
        refreshSubscribers = [];
        tokenManager.clear();
        // Trigger a logout event that the auth store listens to
        window.dispatchEvent(new Event('mercado:logout'));
        return Promise.reject(_refreshError);
      }
    }

    return Promise.reject(error);
  }
);

export default client;
