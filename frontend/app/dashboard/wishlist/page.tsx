'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import CarCard from '@/components/cars/CarCard';
import { api, type Car } from '@/services/api';
import { useAuthStore } from '@/store/authStore';

export default function WishlistPage() {
  const { user } = useAuthStore();
  const router = useRouter();
  const [cars, setCars] = useState<Car[]>([]);

  useEffect(() => {
    if (!user) { router.push('/auth/login'); return; }
    api.wishlist.get().then((d: { wishlist: { car: Car }[] }) =>
      setCars(d.wishlist?.map((w) => w.car).filter(Boolean) || [])
    ).catch(() => {});
  }, [user, router]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Favorite Cars</h1>
      {cars.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {cars.map((car) => <CarCard key={car.id} car={car} />)}
        </div>
      ) : (
        <p className="text-gray-500">No favorites yet.</p>
      )}
    </div>
  );
}
