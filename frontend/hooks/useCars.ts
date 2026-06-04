'use client';

import { useEffect, useState } from 'react';
import { api, type Car } from '@/services/api';

export function useCars(params?: Record<string, string>) {
  const [cars, setCars] = useState<Car[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    api.cars.getAll(params)
      .then((data: { cars: Car[] }) => { setCars(data.cars || []); setError(null); })
      .catch((e) => { setError(e.message); setCars([]); })
      .finally(() => setLoading(false));
  }, [JSON.stringify(params)]);

  return { cars, loading, error };
}
