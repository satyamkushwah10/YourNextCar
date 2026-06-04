'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search } from 'lucide-react';
import { BRANDS, CITIES } from '@/utils/constants';

export default function HeroSearch() {
  const router = useRouter();
  const [search, setSearch] = useState('');
  const [brand, setBrand] = useState('');
  const [city, setCity] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (search) params.set('search', search);
    if (brand) params.set('brand', brand);
    if (city) params.set('city', city);
    router.push(`/cars?${params.toString()}`);
  };

  return (
    <section className="relative bg-gradient-to-br from-orange-600 to-orange-800 text-white py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-2">Find Your Perfect Drive</h1>
        <p className="text-orange-100 mb-8 text-lg">Buy & sell used cars across India</p>

        <form onSubmit={handleSearch} className="max-w-4xl mx-auto bg-white dark:bg-gray-800 rounded-2xl p-4 shadow-xl text-gray-900 dark:text-white">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
            <input
              type="text"
              placeholder="Search brand, model..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="md:col-span-2 px-4 py-3 rounded-lg border border-gray-200 dark:border-gray-600 dark:bg-gray-700 focus:ring-2 focus:ring-orange-500 outline-none"
            />
            <select value={brand} onChange={(e) => setBrand(e.target.value)} className="px-4 py-3 rounded-lg border border-gray-200 dark:border-gray-600 dark:bg-gray-700">
              <option value="">All Brands</option>
              {BRANDS.map((b) => <option key={b} value={b}>{b}</option>)}
            </select>
            <select value={city} onChange={(e) => setCity(e.target.value)} className="px-4 py-3 rounded-lg border border-gray-200 dark:border-gray-600 dark:bg-gray-700">
              <option value="">All Cities</option>
              {CITIES.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <button type="submit" className="mt-3 w-full md:w-auto flex items-center justify-center gap-2 px-8 py-3 bg-orange-600 hover:bg-orange-700 text-white rounded-lg font-semibold mx-auto">
            <Search className="w-5 h-5" /> Search Cars
          </button>
        </form>
      </div>
    </section>
  );
}
