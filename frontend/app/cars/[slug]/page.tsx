'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import { Phone, MapPin, Fuel, Calendar, Gauge, User, Flag } from 'lucide-react';
import toast from 'react-hot-toast';
import CarCard from '@/components/cars/CarCard';
import { CarCardSkeleton } from '@/components/ui/Skeleton';
import { api, type Car } from '@/services/api';
import { formatPrice, formatKm, parseCarIdFromSlug } from '@/utils/format';
import { useAuthStore } from '@/store/authStore';
import { useCompareStore } from '@/store/compareStore';

export default function CarDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const carId = parseCarIdFromSlug(slug);
  const [car, setCar] = useState<Car | null>(null);
  const [similar, setSimilar] = useState<Car[]>([]);
  const [activeImage, setActiveImage] = useState(0);
  const [loading, setLoading] = useState(true);
  const { user } = useAuthStore();
  const { addCar } = useCompareStore();

  useEffect(() => {
    api.cars.getById(carId)
      .then((data: { car: Car; similar: Car[] }) => {
        setCar(data.car);
        setSimilar(data.similar || []);
        if (user) api.cars.recordView(carId).catch(() => {});
      })
      .catch(() => toast.error('Car not found'))
      .finally(() => setLoading(false));
  }, [carId, user]);
// console.log(slug);
  if (loading) return <div className="max-w-7xl mx-auto px-4 py-8"><CarCardSkeleton /></div>;
  if (!car) return <p className="text-center py-16">Car not found</p>;

  const images = car.car_images?.length ? car.car_images : [{ image_url: '/placeholder-car.svg' }];
  const phone = car.phone || car.users?.phone || '';

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div>
          <div className="relative h-80 md:h-96 rounded-xl overflow-hidden bg-gray-100 dark:bg-gray-800">
            <Image src={images[activeImage]?.image_url} alt={`${car.brand} ${car.model}`} fill className="object-cover" unoptimized />
          </div>
          {images.length > 1 && (
            <div className="flex gap-2 mt-3 overflow-x-auto">
              {images.map((img, i) => (
                <button key={i} onClick={() => setActiveImage(i)} className={`relative w-20 h-16 rounded-lg overflow-hidden flex-shrink-0 border-2 ${activeImage === i ? 'border-orange-600' : 'border-transparent'}`}>
                  <Image src={img.image_url} alt="" fill className="object-cover" unoptimized />
                </button>
              ))}
            </div>
          )}
        </div>

        <div>
          <h1 className="text-3xl font-bold">{car.brand} {car.model}</h1>
          <p className="text-3xl font-bold text-orange-600 mt-2">{formatPrice(car.price)}</p>

          <div className="grid grid-cols-2 gap-4 mt-6">
            <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400"><Calendar className="w-4 h-4" /> {car.year}</div>
            <div className="flex items-center gap-2"><Gauge className="w-4 h-4" /> {formatKm(car.km_driven)}</div>
            <div className="flex items-center gap-2"><Fuel className="w-4 h-4" /> {car.fuel_type}</div>
            <div className="flex items-center gap-2"><MapPin className="w-4 h-4" /> {car.city}</div>
          </div>

          <div className="mt-6 p-4 bg-gray-50 dark:bg-gray-800 rounded-xl">
            <h3 className="font-semibold mb-2 flex items-center gap-2"><User className="w-4 h-4" /> Seller</h3>
            <p>{car.users?.name || 'Seller'}</p>
            {car.users?.is_dealer_verified && <span className="text-xs text-green-600">Verified Dealer</span>}
            {phone && (
              <div className="mt-4">
                <p className="text-lg font-semibold">{phone}</p>
                <a href={`tel:${phone}`} className="mt-2 inline-flex items-center gap-2 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 font-semibold">
                  <Phone className="w-5 h-5" /> Call Now
                </a>
              </div>
            )}
          </div>

          <div className="flex gap-3 mt-6">
            <button onClick={() => { addCar(car); toast.success('Added to compare'); }} className="px-4 py-2 border rounded-lg hover:border-orange-500">Compare</button>
            {user && (
              <button onClick={() => api.wishlist.toggle(car.id).then(() => toast.success('Wishlist updated'))} className="px-4 py-2 border rounded-lg">Save</button>
            )}
            <button onClick={() => { const r = prompt('Report reason:'); if (r) api.cars.report(car.id, r).then(() => toast.success('Reported')); }} className="px-4 py-2 border rounded-lg text-red-600 flex items-center gap-1">
              <Flag className="w-4 h-4" /> Report
            </button>
          </div>
        </div>
      </div>

      {car.description && (
        <section className="mt-12">
          <h2 className="text-xl font-bold mb-4">Overview</h2>
          <p className="text-gray-600 dark:text-gray-400 whitespace-pre-wrap">{car.description}</p>
        </section>
      )}

      <section className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4 p-6 bg-white dark:bg-gray-800 rounded-xl border">
        <div><span className="text-gray-500 text-sm">Transmission</span><p className="font-medium">{car.transmission}</p></div>
        <div><span className="text-gray-500 text-sm">Ownership</span><p className="font-medium">{car.ownership} Owner</p></div>
        <div><span className="text-gray-500 text-sm">Fuel</span><p className="font-medium">{car.fuel_type}</p></div>
        <div><span className="text-gray-500 text-sm">Location</span><p className="font-medium">{car.city}</p></div>
      </section>

      {similar.length > 0 && (
        <section className="mt-12">
          <h2 className="text-2xl font-bold mb-6">Similar Cars</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {similar.map((c) => <CarCard key={c.id} car={c} />)}
          </div>
        </section>
      )}
    </div>
  );
}
