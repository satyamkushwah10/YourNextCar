const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

export async function request<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;

  const res = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  });

  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Request failed');
  return data;
}

export const api = {
  auth: {
    register: (body: object) =>
      request<{ user: User; token: string }>('/auth/register', { method: 'POST', body: JSON.stringify(body) }),
    login: (body: object) =>
      request<{ user: User; token: string }>('/auth/login', { method: 'POST', body: JSON.stringify(body) }),
    logout: () => request<{ message: string }>('/auth/logout', { method: 'POST' }),
    forgotPassword: (email: string) =>
      request<{ message: string }>('/auth/forgot-password', { method: 'POST', body: JSON.stringify({ email }) }),
    getProfile: () => request<{ user: User }>('/auth/profile'),
    updateProfile: (body: object) =>
      request<{ user: User }>('/auth/profile', { method: 'PUT', body: JSON.stringify(body) }),
  },
  cars: {
    getAll: (params?: Record<string, string>) => {
      const q = params ? `?${new URLSearchParams(params)}` : '';
      return request<{ cars: Car[]; total?: number }>(`/cars${q}`);
    },
    getById: (id: string) => request<{ car: Car; similar: Car[] }>(`/cars/${id}`),
    getMy: () => request<{ cars: Car[] }>('/cars/my'),
    create: (body: object) => request<{ car: Car }>('/cars', { method: 'POST', body: JSON.stringify(body) }),
    update: (id: string, body: object) =>
      request<{ car: Car }>(`/cars/${id}`, { method: 'PUT', body: JSON.stringify(body) }),
    delete: (id: string) => request<{ message: string }>(`/cars/${id}`, { method: 'DELETE' }),
    uploadImage: async (file: File): Promise<{ url: string }> => {
      const token = localStorage.getItem('token');
      const form = new FormData();
      form.append('image', file);
      const res = await fetch(`${API_URL}/cars/upload`, {
        method: 'POST',
        headers: token ? { Authorization: `Bearer ${token}` } : {},
        body: form,
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      return data;
    },
    recordView: (carId: string) => request<{ ok: boolean }>(`/cars/${carId}/view`, { method: 'POST' }),
    getRecent: () => request<{ cars: Car[] }>('/cars/recent'),
    report: (carId: string, reason: string) =>
      request<{ message: string }>(`/cars/${carId}/report`, { method: 'POST', body: JSON.stringify({ reason }) }),
  },
  wishlist: {
    get: () => request<{ wishlist: { id: string; car_id: string; car: Car }[] }>('/wishlist'),
    toggle: (carId: string) => request<{ inWishlist: boolean; message: string }>(`/wishlist/${carId}`, { method: 'POST' }),
  },
  admin: {
    dashboard: () => request<{ stats: AdminStats }>('/admin/dashboard'),
    listings: (status?: string) =>
      request<{ cars: Car[] }>(`/admin/listings${status ? `?status=${status}` : ''}`),
    updateListing: (id: string, body: object) =>
      request<{ car: Car }>(`/admin/listings/${id}`, { method: 'PATCH', body: JSON.stringify(body) }),
    deleteListing: (id: string) => request<{ message: string }>(`/admin/listings/${id}`, { method: 'DELETE' }),
    users: () => request<{ users: AdminUser[] }>('/admin/users'),
    updateUser: (id: string, body: object) =>
      request<{ user: AdminUser }>(`/admin/users/${id}`, { method: 'PATCH', body: JSON.stringify(body) }),
    deleteUser: (id: string) => request<{ message: string }>(`/admin/users/${id}`, { method: 'DELETE' }),
  },
};

export type AdminStats = {
  totalUsers: number;
  totalListings: number;
  activeListings: number;
  featuredCars: number;
  pendingListings: number;
};

export type AdminUser = {
  id: string;
  name: string;
  email: string;
  role: string;
  is_suspended?: boolean;
  is_dealer_verified?: boolean;
};

export type Car = {
  id: string;
  user_id: string;
  brand: string;
  model: string;
  year: number;
  price: number;
  fuel_type: string;
  transmission: string;
  km_driven: number;
  ownership: string;
  city: string;
  description?: string;
  phone: string;
  featured: boolean;
  status: string;
  created_at: string;
  car_images?: { id: string; image_url: string }[];
  users?: { id: string; name: string; email?: string; phone?: string; role?: string; is_dealer_verified?: boolean };
};

export type User = {
  id: string;
  name: string;
  email: string;
  phone?: string;
  role: string;
};
