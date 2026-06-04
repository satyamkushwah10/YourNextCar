'use client';

import { FUEL_TYPES, OWNERSHIP_TYPES } from '@/utils/constants';

type Filters = {
  brand?: string;
  model?: string;
  city?: string;
  fuel_type?: string;
  ownership?: string;
  min_price?: string;
  max_price?: string;
  min_year?: string;
  max_year?: string;
  min_km?: string;
  max_km?: string;
  sort?: string;
};

export default function CarFilters({
  filters,
  onChange,
}: {
  filters: Filters;
  onChange: (f: Filters) => void;
}) {
  const update = (key: keyof Filters, value: string) =>
    onChange({ ...filters, [key]: value || undefined });

  return (
    <aside className="bg-white dark:bg-gray-800 rounded-xl p-5 shadow border border-gray-100 dark:border-gray-700 space-y-4">
      <h3 className="font-semibold text-lg">Filters</h3>

      <div>
        <label className="text-sm text-gray-500">Sort By</label>
        <select value={filters.sort || 'latest'} onChange={(e) => update('sort', e.target.value)} className="w-full mt-1 px-3 py-2 rounded-lg border dark:bg-gray-700 dark:border-gray-600">
          <option value="latest">Latest</option>
          <option value="price_asc">Price: Low to High</option>
          <option value="price_desc">Price: High to Low</option>
        </select>
      </div>

      <input placeholder="Brand" value={filters.brand || ''} onChange={(e) => update('brand', e.target.value)} className="w-full px-3 py-2 rounded-lg border dark:bg-gray-700 dark:border-gray-600" />
      <input placeholder="Model" value={filters.model || ''} onChange={(e) => update('model', e.target.value)} className="w-full px-3 py-2 rounded-lg border dark:bg-gray-700 dark:border-gray-600" />
      <input placeholder="City" value={filters.city || ''} onChange={(e) => update('city', e.target.value)} className="w-full px-3 py-2 rounded-lg border dark:bg-gray-700 dark:border-gray-600" />

      <select value={filters.fuel_type || ''} onChange={(e) => update('fuel_type', e.target.value)} className="w-full px-3 py-2 rounded-lg border dark:bg-gray-700 dark:border-gray-600">
        <option value="">Fuel Type</option>
        {FUEL_TYPES.map((f) => <option key={f} value={f}>{f}</option>)}
      </select>

      <select value={filters.ownership || ''} onChange={(e) => update('ownership', e.target.value)} className="w-full px-3 py-2 rounded-lg border dark:bg-gray-700 dark:border-gray-600">
        <option value="">Ownership</option>
        {OWNERSHIP_TYPES.map((o) => <option key={o} value={o}>{o} Owner</option>)}
      </select>

      <div className="grid grid-cols-2 gap-2">
        <input type="number" placeholder="Min ₹" value={filters.min_price || ''} onChange={(e) => update('min_price', e.target.value)} className="px-3 py-2 rounded-lg border dark:bg-gray-700 dark:border-gray-600" />
        <input type="number" placeholder="Max ₹" value={filters.max_price || ''} onChange={(e) => update('max_price', e.target.value)} className="px-3 py-2 rounded-lg border dark:bg-gray-700 dark:border-gray-600" />
      </div>

      <div className="grid grid-cols-2 gap-2">
        <input type="number" placeholder="Min Year" value={filters.min_year || ''} onChange={(e) => update('min_year', e.target.value)} className="px-3 py-2 rounded-lg border dark:bg-gray-700 dark:border-gray-600" />
        <input type="number" placeholder="Max Year" value={filters.max_year || ''} onChange={(e) => update('max_year', e.target.value)} className="px-3 py-2 rounded-lg border dark:bg-gray-700 dark:border-gray-600" />
      </div>

      <div className="grid grid-cols-2 gap-2">
        <input type="number" placeholder="Min KM" value={filters.min_km || ''} onChange={(e) => update('min_km', e.target.value)} className="px-3 py-2 rounded-lg border dark:bg-gray-700 dark:border-gray-600" />
        <input type="number" placeholder="Max KM" value={filters.max_km || ''} onChange={(e) => update('max_km', e.target.value)} className="px-3 py-2 rounded-lg border dark:bg-gray-700 dark:border-gray-600" />
      </div>
    </aside>
  );
}
