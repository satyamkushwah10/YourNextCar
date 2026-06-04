'use client';

import Link from 'next/link';
import { useCompareStore } from '@/store/compareStore';
import { formatPrice, formatKm } from '@/utils/format';

export default function ComparePage() {
  const { cars, removeCar, clear } = useCompareStore();

  if (cars.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold mb-4">Compare Cars</h1>
        <p className="text-gray-500 mb-6">Add up to 3 cars to compare</p>
        <Link href="/cars" className="text-orange-600 font-semibold">Browse Cars</Link>
      </div>
    );
  }

  const specs = ['brand', 'model', 'year', 'price', 'fuel_type', 'transmission', 'km_driven', 'ownership', 'city'] as const;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 overflow-x-auto">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Compare Cars</h1>
        <button onClick={clear} className="text-red-600 text-sm">Clear all</button>
      </div>
      <table className="w-full min-w-[600px] border-collapse">
        <thead>
          <tr>
            <th className="p-3 text-left border-b">Spec</th>
            {cars.map((car) => (
              <th key={car.id} className="p-3 border-b">
                <button onClick={() => removeCar(car.id)} className="text-xs text-red-500 float-right">Remove</button>
                {car.brand} {car.model}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {specs.map((spec) => (
            <tr key={spec} className="border-b">
              <td className="p-3 font-medium capitalize">{spec.replace('_', ' ')}</td>
              {cars.map((car) => (
                <td key={car.id} className="p-3">
                  {spec === 'price' ? formatPrice(car.price) :
                   spec === 'km_driven' ? formatKm(car.km_driven) :
                   String(car[spec] ?? '-')}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
