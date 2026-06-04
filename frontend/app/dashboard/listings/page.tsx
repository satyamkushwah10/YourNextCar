'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import { Trash2 } from 'lucide-react';
import { api, type Car } from '@/services/api';
import { useAuthStore } from '@/store/authStore';
import { formatPrice } from '@/utils/format';

export default function MyListingsPage() {
  const { user } = useAuthStore();
  const router = useRouter();
  const [cars, setCars] = useState<Car[]>([]);

  useEffect(() => {
    if (!user) { router.push('/auth/login'); return; }
    api.cars.getMy().then((d: { cars: Car[] }) => setCars(d.cars || [])).catch(() => {});
  }, [user, router]);

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this listing?')) return;
    try {
      await api.cars.delete(id);
      setCars(cars.filter((c) => c.id !== id));
      toast.success('Deleted');
    } catch {
      toast.error('Failed to delete');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">My Listings</h1>
        <Link href="/sell" className="px-4 py-2 bg-orange-600 text-white rounded-lg">+ Add</Link>
      </div>
      {cars.length === 0 ? (
        <p className="text-gray-500">No listings yet.</p>
      ) : (
        <div className="space-y-4">
          {cars.map((car) => (
            <div key={car.id} className="flex items-center justify-between p-4 bg-white dark:bg-gray-800 rounded-xl border">
              <div>
                <h3 className="font-semibold">{car.brand} {car.model}</h3>
                <p className="text-orange-600 font-bold">{formatPrice(car.price)}</p>
                <span className={`text-xs px-2 py-0.5 rounded ${car.status === 'approved' ? 'bg-green-100 text-green-700' : car.status === 'pending' ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'}`}>
                  {car.status}
                </span>
              </div>
              <button onClick={() => handleDelete(car.id)} className="p-2 text-red-600 hover:bg-red-50 rounded-lg">
                <Trash2 className="w-5 h-5" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
