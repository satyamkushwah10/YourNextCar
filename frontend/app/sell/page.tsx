'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import { Upload, X } from 'lucide-react';
import { api } from '@/services/api';
import { useAuthStore } from '@/store/authStore';
import { FUEL_TYPES, TRANSMISSIONS, OWNERSHIP_TYPES, CITIES } from '@/utils/constants';

export default function SellCarPage() {
  const router = useRouter();
  const { user } = useAuthStore();
  const [loading, setLoading] = useState(false);
  const [images, setImages] = useState<string[]>([]);
  const [form, setForm] = useState({
    brand: '', model: '', year: '', price: '', fuel_type: 'Petrol',
    transmission: 'Manual', km_driven: '', ownership: '1st',
    city: '', description: '', phone: '',
  });

  if (!user) {
    return (
      <div className="max-w-xl mx-auto px-4 py-16 text-center">
        <p className="mb-4">Please login to sell your car</p>
        <a href="/auth/login" className="text-orange-600 font-semibold">Login</a>
      </div>
    );
  }

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;
    for (const file of Array.from(files)) {
      try {
        const { url } = await api.cars.uploadImage(file) as { url: string };
        setImages((prev) => [...prev, url]);
      } catch {
        toast.error('Image upload failed');
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!images.length) { toast.error('Add at least one image'); return; }
    setLoading(true);
    try {
      await api.cars.create({ ...form, images });
      toast.success('Listing submitted for approval!');
      router.push('/dashboard/listings');
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Sell Your Car</h1>
      <form onSubmit={handleSubmit} className="space-y-4 bg-white dark:bg-gray-800 p-6 rounded-xl border">
        <div className="grid grid-cols-2 gap-4">
          <input placeholder="Brand *" required value={form.brand} onChange={(e) => setForm({ ...form, brand: e.target.value })} className="px-4 py-3 rounded-lg border dark:bg-gray-700" />
          <input placeholder="Model *" required value={form.model} onChange={(e) => setForm({ ...form, model: e.target.value })} className="px-4 py-3 rounded-lg border dark:bg-gray-700" />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <input type="number" placeholder="Year *" required value={form.year} onChange={(e) => setForm({ ...form, year: e.target.value })} className="px-4 py-3 rounded-lg border dark:bg-gray-700" />
          <input type="number" placeholder="Price (₹) *" required value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} className="px-4 py-3 rounded-lg border dark:bg-gray-700" />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <select value={form.fuel_type} onChange={(e) => setForm({ ...form, fuel_type: e.target.value })} className="px-4 py-3 rounded-lg border dark:bg-gray-700">
            {FUEL_TYPES.map((f) => <option key={f}>{f}</option>)}
          </select>
          <select value={form.transmission} onChange={(e) => setForm({ ...form, transmission: e.target.value })} className="px-4 py-3 rounded-lg border dark:bg-gray-700">
            {TRANSMISSIONS.map((t) => <option key={t}>{t}</option>)}
          </select>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <input type="number" placeholder="KM Driven *" required value={form.km_driven} onChange={(e) => setForm({ ...form, km_driven: e.target.value })} className="px-4 py-3 rounded-lg border dark:bg-gray-700" />
          <select value={form.ownership} onChange={(e) => setForm({ ...form, ownership: e.target.value })} className="px-4 py-3 rounded-lg border dark:bg-gray-700">
            {OWNERSHIP_TYPES.map((o) => <option key={o} value={o}>{o} Owner</option>)}
          </select>
        </div>
        <select value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} required className="w-full px-4 py-3 rounded-lg border dark:bg-gray-700">
          <option value="">Select City *</option>
          {CITIES.map((c) => <option key={c}>{c}</option>)}
        </select>
        <input placeholder="Contact Phone *" required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full px-4 py-3 rounded-lg border dark:bg-gray-700" />
        <textarea placeholder="Description" rows={4} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="w-full px-4 py-3 rounded-lg border dark:bg-gray-700" />

        <div>
          <label className="flex items-center gap-2 px-4 py-3 border-2 border-dashed rounded-lg cursor-pointer hover:border-orange-500">
            <Upload className="w-5 h-5" /> Upload Images
            <input type="file" accept="image/*" multiple className="hidden" onChange={handleImageUpload} />
          </label>
          <div className="flex gap-2 mt-3 flex-wrap">
            {images.map((url, i) => (
              <div key={i} className="relative w-20 h-20">
                <img src={url} alt="" className="w-full h-full object-cover rounded-lg" />
                <button type="button" onClick={() => setImages(images.filter((_, j) => j !== i))} className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full p-0.5"><X className="w-3 h-3" /></button>
              </div>
            ))}
          </div>
        </div>

        <button type="submit" disabled={loading} className="w-full py-3 bg-orange-600 text-white rounded-lg font-semibold hover:bg-orange-700 disabled:opacity-50">
          {loading ? 'Publishing...' : 'Publish Listing'}
        </button>
      </form>
    </div>
  );
}
