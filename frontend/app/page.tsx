import Link from 'next/link';
import HeroSearch from '@/components/home/HeroSearch';
import CarCard from '@/components/cars/CarCard';
import type { Car } from '@/services/api';
import { BRANDS, CITIES, BUDGET_CATEGORIES } from '@/utils/constants';

async function fetchCars(params: Record<string, string>) {
  try {
    const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';
    const q = new URLSearchParams(params).toString();
    const res = await fetch(`${API_URL}/cars?${q}`, { next: { revalidate: 60 } });
    if (!res.ok) return { cars: [] as Car[] };
    return res.json();
  } catch {
    return { cars: [] as Car[] };
  }
}

export default async function HomePage() {
  const [featured, latest] = await Promise.all([
    fetchCars({ featured: 'true', limit: '4' }),
    fetchCars({ sort: 'latest', limit: '8' }),
  ]);

  return (
    <>
     
      <section className="max-w-7xl mx-auto px-4 py-6 flex flex-col sm:flex-row items-center gap-4 bg-white/80 dark:bg-gray-900/80 rounded-3xl shadow-sm border border-gray-200 dark:border-gray-800">
        <img src="/favicon.svg" alt="YourNextCar favicon" width={64} height={64} className="rounded-3xl border border-gray-200 bg-white p-3" />
        <div>
          <p className="text-sm font-semibold">YourNextCar favicon icon</p>
          <p className="text-sm text-gray-500 dark:text-gray-400">This is the site icon used in the browser tab. The SVG is served from <code>/favicon.svg</code>.</p>
        </div>
      </section>

      <HeroSearch />

      <section className="max-w-7xl mx-auto px-4 py-12">
        <h2 className="text-2xl font-bold mb-6">Shop by Budget</h2>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {BUDGET_CATEGORIES.map((b) => (
            <Link
              key={b.label}
              href={`/cars?min_price=${b.min}&max_price=${b.max}`}
              className="p-4 bg-white dark:bg-gray-800 rounded-xl border hover:border-orange-500 hover:shadow transition text-center"
            >
              <span className="font-medium text-sm">{b.label}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-8">
        <h2 className="text-2xl font-bold mb-6">Browse by Brand</h2>
        <div className="flex flex-wrap gap-3">
          {BRANDS.map((brand) => (
            <Link key={brand} href={`/cars?brand=${brand}`} className="px-4 py-2 bg-white dark:bg-gray-800 rounded-full border hover:bg-orange-50 dark:hover:bg-orange-900/20 hover:border-orange-500 transition text-sm font-medium">
              {brand}
            </Link>
          ))}
        </div>
      </section>

      {featured.cars?.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 py-8">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold">Featured Cars</h2>
            <Link href="/cars?featured=true" className="text-orange-600 hover:underline">View all</Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featured.cars.map((car: Car) => <CarCard key={car.id} car={car} />)}
          </div>
        </section>
      )}

      <section className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">Latest Listings</h2>
          <Link href="/cars" className="text-orange-600 hover:underline">View all</Link>
        </div>
        {latest.cars?.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {latest.cars.map((car: Car) => <CarCard key={car.id} car={car} />)}
          </div>
        ) : (
          <p className="text-gray-500 text-center py-12">No listings yet. Be the first to <Link href="/sell" className="text-orange-600">sell your car</Link>!</p>
        )}
      </section>

      <section className="max-w-7xl mx-auto px-4 py-12">
        <h2 className="text-2xl font-bold mb-6">Popular Cities</h2>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {CITIES.map((city) => (
            <Link key={city} href={`/cars?city=${city}`} className="p-6 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900 rounded-xl text-center font-semibold hover:shadow-lg transition border">
              {city}
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-orange-600 text-white py-16 text-center">
        <h2 className="text-3xl font-bold mb-4">Ready to Sell Your Car?</h2>
        <p className="mb-6 text-orange-100">List your car in minutes and reach thousands of buyers</p>
        <Link href="/sell" className="inline-block px-8 py-3 bg-white text-orange-600 rounded-lg font-semibold hover:bg-orange-50">
          Sell Your Car Now
        </Link>
      </section>
    </>
  );
}
