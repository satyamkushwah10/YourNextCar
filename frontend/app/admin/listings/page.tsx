'use client';

import { useEffect, useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import toast from 'react-hot-toast';
import { api, type Car } from '@/services/api';
import { formatPrice } from '@/utils/format';

function AdminListingsContent() {
  const searchParams = useSearchParams();
  const status = searchParams.get('status') || undefined;
  const [cars, setCars] = useState<Car[]>([]);

  const load = () => api.admin.listings(status).then((d: { cars: Car[] }) => setCars(d.cars || []));
  useEffect(() => { load(); }, [status]);

  const updateStatus = async (id: string, newStatus: string) => {
    await api.admin.updateListing(id, { status: newStatus });
    toast.success(`Listing ${newStatus}`);
    load();
  };

  const toggleFeatured = async (id: string, featured: boolean) => {
    await api.admin.updateListing(id, { featured: !featured });
    toast.success('Featured updated');
    load();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Manage Listings</h1>
      <div className="space-y-4">
        {cars.map((car) => (
          <div key={car.id} className="flex flex-wrap items-center justify-between gap-4 p-4 bg-white dark:bg-gray-800 rounded-xl border">
            <div>
              <h3 className="font-semibold">{car.brand} {car.model}</h3>
              <p>{formatPrice(car.price)} · {car.city} · <span className="capitalize">{car.status}</span></p>
            </div>
            <div className="flex flex-wrap gap-2">
              {car.status === 'pending' && (
                <>
                  <button onClick={() => updateStatus(car.id, 'approved')} className="px-3 py-1 bg-green-600 text-white rounded text-sm">Approve</button>
                  <button onClick={() => updateStatus(car.id, 'rejected')} className="px-3 py-1 bg-red-600 text-white rounded text-sm">Reject</button>
                </>
              )}
              <button onClick={() => toggleFeatured(car.id, car.featured)} className="px-3 py-1 border rounded text-sm">
                {car.featured ? 'Unfeature' : 'Feature'}
              </button>
              <button onClick={() => api.admin.deleteListing(car.id).then(() => { toast.success('Deleted'); load(); })} className="px-3 py-1 text-red-600 border border-red-600 rounded text-sm">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function AdminListingsPage() {
  return (
    <Suspense><AdminListingsContent /></Suspense>
  );
}
