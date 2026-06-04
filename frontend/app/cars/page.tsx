'use client';

import { useEffect, useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import CarCard from '@/components/cars/CarCard';
import CarFilters from '@/components/cars/CarFilters';
import { CarCardSkeleton } from '@/components/ui/Skeleton';
import { api, type Car } from '@/services/api';

function CarsContent() {
  const searchParams = useSearchParams();
  const [cars, setCars] = useState<Car[]>([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState<Record<string, string>>({});

  useEffect(() => {
    const params: Record<string, string> = {};
    searchParams.forEach((v, k) => { params[k] = v; });
    setFilters(params);
  }, [searchParams]);

  useEffect(() => {
    setLoading(true);
    const params = { ...filters, ...Object.fromEntries(searchParams) };
    api.cars.getAll(params as Record<string, string>)
      .then((data: { cars: Car[] }) => setCars(data.cars || []))
      .catch(() => setCars([]))
      .finally(() => setLoading(false));
  }, [filters, searchParams]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Used Cars for Sale</h1>
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <CarFilters filters={filters} onChange={setFilters} />
        <div className="lg:col-span-3">
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[...Array(6)].map((_, i) => <CarCardSkeleton key={i} />)}
            </div>
          ) : cars.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {cars.map((car) => <CarCard key={car.id} car={car} />)}
            </div>
          ) : (
            <p className="text-center text-gray-500 py-16">No cars found. Try adjusting filters.</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default function CarsPage() {
  return (
    <Suspense fallback={<div className="p-8"><CarCardSkeleton /></div>}>
      <CarsContent />
    </Suspense>
  );
}
