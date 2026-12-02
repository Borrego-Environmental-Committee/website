export function path(relative = '') {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}/${relative.replace(/^\//, '')}`;
}
