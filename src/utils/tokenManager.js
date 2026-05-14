/**
 * In-memory token store.
 * The access token is NEVER written to localStorage or sessionStorage.
 * It lives only in this module's closure for the lifetime of the tab.
 */
let _accessToken = null;

export const tokenManager = {
  get: () => _accessToken,
  set: (token) => { _accessToken = token; },
  clear: () => { _accessToken = null; },
};
