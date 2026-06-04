'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Users, Car, CheckCircle, Star, Clock } from 'lucide-react';
import { useAuthStore } from '@/store/authStore';
import { api } from '@/services/api';

export default function AdminDashboard() {
  const { user } = useAuthStore();
  const router = useRouter();
  const [stats, setStats] = useState({ totalUsers: 0, totalListings: 0, activeListings: 0, featuredCars: 0, pendingListings: 0 });

  useEffect(() => {
    if (!user || user.role !== 'admin') { router.push('/'); return; }
    api.admin.dashboard().then((d: { stats: typeof stats }) => setStats(d.stats)).catch(() => {});
  }, [user, router]);

  const cards = [
    { icon: Users, label: 'Total Users', value: stats.totalUsers, href: '/admin/users' },
    { icon: Car, label: 'Total Listings', value: stats.totalListings, href: '/admin/listings' },
    { icon: CheckCircle, label: 'Active Listings', value: stats.activeListings },
    { icon: Star, label: 'Featured Cars', value: stats.featuredCars },
    { icon: Clock, label: 'Pending Approval', value: stats.pendingListings, href: '/admin/listings?status=pending' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Admin Dashboard</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {cards.map(({ icon: Icon, label, value, href }) => (
          href ? (
            <Link key={label} href={href} className="p-6 bg-white dark:bg-gray-800 rounded-xl border hover:shadow-lg">
              <Icon className="w-8 h-8 text-orange-600 mb-2" />
              <p className="text-gray-500 text-sm">{label}</p>
              <p className="text-3xl font-bold">{value}</p>
            </Link>
          ) : (
            <div key={label} className="p-6 bg-white dark:bg-gray-800 rounded-xl border">
              <Icon className="w-8 h-8 text-orange-600 mb-2" />
              <p className="text-gray-500 text-sm">{label}</p>
              <p className="text-3xl font-bold">{value}</p>
            </div>
          )
        ))}
      </div>
      <div className="flex gap-4">
        <Link href="/admin/listings" className="px-4 py-2 bg-orange-600 text-white rounded-lg">Manage Listings</Link>
        <Link href="/admin/users" className="px-4 py-2 border rounded-lg">Manage Users</Link>
      </div>
    </div>
  );
}
