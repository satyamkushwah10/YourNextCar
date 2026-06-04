import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Car } from '@/services/api';

interface CompareState {
  cars: Car[];
  addCar: (car: Car) => void;
  removeCar: (id: string) => void;
  clear: () => void;
}

export const useCompareStore = create<CompareState>()(
  persist(
    (set) => ({
      cars: [],
      addCar: (car) =>
        set((s) => {
          if (s.cars.find((c) => c.id === car.id)) return s;
          if (s.cars.length >= 3) return { cars: [...s.cars.slice(1), car] };
          return { cars: [...s.cars, car] };
        }),
      removeCar: (id) => set((s) => ({ cars: s.cars.filter((c) => c.id !== id) })),
      clear: () => set({ cars: [] }),
    }),
    { name: 'yournextcar-compare' }
  )
);
