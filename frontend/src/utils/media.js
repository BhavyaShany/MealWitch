const apiBase = import.meta.env.VITE_API_URL || "/api";

const apiOrigin = /^https?:\/\//i.test(apiBase) ? new URL(apiBase).origin : "";

export function resolveImageUrl(url, fallback = "") {
  if (!url) return fallback;
  return url.startsWith("/uploads/") ? `${apiOrigin}${url}` : url;
}
