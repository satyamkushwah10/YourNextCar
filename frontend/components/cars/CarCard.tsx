'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Heart, GitCompare } from 'lucide-react';
import toast from 'react-hot-toast';
import type { Car } from '@/services/api';
import { formatPrice, formatKm, slugify } from '@/utils/format';
import { useCompareStore } from '@/store/compareStore';
import { api } from '@/services/api';
import { useAuthStore } from '@/store/authStore';

export default function CarCard({ car }: { car: Car }) {
  const image = car.car_images?.[0]?.image_url || '/placeholder-car.svg';
  const slug = slugify(car.brand, car.model, car.id);
  const { addCar } = useCompareStore();
  const { user } = useAuthStore();

  const handleWishlist = async (e: React.MouseEvent) => {
    e.preventDefault();
    if (!user) { toast.error('Please login first'); return; }
    try {
      await api.wishlist.toggle(car.id);
      toast.success('Wishlist updated');
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed');
    }
  };

  return (
    <Link href={`/cars/${slug}`} className="group bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow hover:shadow-lg transition border border-gray-100 dark:border-gray-700">
      <div className="relative h-48 bg-gray-100 dark:bg-gray-700 overflow-hidden">
        <Image src={image} alt={`${car.brand} ${car.model}`} fill className="object-cover group-hover:scale-105 transition duration-300" unoptimized />
        {car.featured && (
          <span className="absolute top-2 left-2 bg-orange-600 text-white text-xs px-2 py-1 rounded">Featured</span>
        )}
        <div className="absolute top-2 right-2 flex gap-1">
          <button onClick={handleWishlist} className="p-2 bg-white/90 dark:bg-gray-900/90 rounded-full hover:text-red-500">
            <Heart className="w-4 h-4" />
          </button>
          <button
            onClick={(e) => { e.preventDefault(); addCar(car); toast.success('Added to compare'); }}
            className="p-2 bg-white/90 dark:bg-gray-900/90 rounded-full hover:text-orange-600"
          >
            <GitCompare className="w-4 h-4" />
          </button>
        </div>
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-lg">{car.brand} {car.model}</h3>
        <p className="text-sm text-gray-500 dark:text-gray-400">{car.year} · {formatKm(car.km_driven)} · {car.fuel_type}</p>
        <p className="text-sm text-gray-500">{car.city}</p>
        <p className="text-xl font-bold text-orange-600 mt-2">{formatPrice(car.price)}</p>
      </div>
    </Link>
  );
}
