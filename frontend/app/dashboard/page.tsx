'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Car, Heart, User, Clock } from 'lucide-react';
import { useAuthStore } from '@/store/authStore';
import { api } from '@/services/api';

export default function DashboardPage() {
  const { user } = useAuthStore();
  const router = useRouter();
  const [stats, setStats] = useState({ listings: 0, wishlist: 0, recent: 0 });

  useEffect(() => {
    if (!user) { router.push('/auth/login'); return; }
    Promise.all([
      api.cars.getMy().catch(() => ({ cars: [] })),
      api.wishlist.get().catch(() => ({ wishlist: [] })),
      api.cars.getRecent().catch(() => ({ cars: [] })),
    ]).then(([my, wish, recent]) => {
      setStats({
        listings: (my as { cars: unknown[] }).cars?.length || 0,
        wishlist: (wish as { wishlist: unknown[] }).wishlist?.length || 0,
        recent: (recent as { cars: unknown[] }).cars?.length || 0,
      });
    });
  }, [user, router]);

  if (!user) return null;

  const cards = [
    { href: '/dashboard/listings', icon: Car, label: 'My Listings', count: stats.listings },
    { href: '/dashboard/wishlist', icon: Heart, label: 'Favorites', count: stats.wishlist },
    { href: '/dashboard/profile', icon: User, label: 'Profile', count: null },
    { href: '/dashboard/recent', icon: Clock, label: 'Recently Viewed', count: stats.recent },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-2">Welcome, {user.name}</h1>
      <p className="text-gray-500 mb-8">{user.email}</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {cards.map(({ href, icon: Icon, label, count }) => (
          <Link key={href} href={href} className="p-6 bg-white dark:bg-gray-800 rounded-xl border hover:shadow-lg transition">
            <Icon className="w-8 h-8 text-orange-600 mb-3" />
            <h3 className="font-semibold">{label}</h3>
            {count !== null && <p className="text-2xl font-bold mt-2">{count}</p>}
          </Link>
        ))}
      </div>
      <Link href="/sell" className="inline-block mt-8 px-6 py-3 bg-orange-600 text-white rounded-lg font-semibold hover:bg-orange-700">
        + Sell a Car
      </Link>
    </div>
  );
}
