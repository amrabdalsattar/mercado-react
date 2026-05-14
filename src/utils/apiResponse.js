export const unwrapApiPayload = (response) => response?.data ?? response;

export const getCollection = (response, key) => {
  if (Array.isArray(response?.[key])) return response[key];
  if (Array.isArray(response?.data?.[key])) return response.data[key];

  const payload = unwrapApiPayload(response);
  return Array.isArray(payload) ? payload : [];
};

export const getEntity = (response, key) => {
  if (response?.[key] != null) return response[key];
  if (response?.data?.[key] != null) return response.data[key];

  const payload = unwrapApiPayload(response);
  return Array.isArray(payload) ? null : payload;
};

export const getMetaValue = (response, key, fallback = undefined) => (
  response?.[key]
  ?? response?.meta?.[key]
  ?? response?.data?.[key]
  ?? response?.data?.meta?.[key]
  ?? fallback
);
