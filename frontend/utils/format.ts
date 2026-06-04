export function formatPrice(price: number): string {
  if (price >= 10000000) return `₹${(price / 10000000).toFixed(2)} Cr`;
  if (price >= 100000) return `₹${(price / 100000).toFixed(2)} L`;
  return `₹${price.toLocaleString('en-IN')}`;
}

export function formatKm(km: number): string {
  return `${km.toLocaleString('en-IN')} km`;
}

export function slugify(brand: string, model: string, id: string): string {
  return `${brand}-${model}-${id}`.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
}

export function parseCarIdFromSlug(slug: string): string {
  const match = slug.match(/[0-9a-fA-F-]{36}$/);
  return match ? match[0] : '';
}
