'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Menu, X, Car, Heart, Sun, Moon, User, LogOut } from 'lucide-react';
import { useAuthStore } from '@/store/authStore';
import { useThemeStore } from '@/store/themeStore';
import { useCompareStore } from '@/store/compareStore';
import { SITE_NAME } from '@/utils/constants';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { user, logout } = useAuthStore();
  const { theme, setTheme } = useThemeStore();
  const compareCount = useCompareStore((s) => s.cars.length);

  const toggleTheme = () => setTheme(theme === 'dark' ? 'light' : 'dark');

  return (
    <header className="sticky top-0 z-50 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 shadow-sm">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2 font-bold text-xl text-orange-600">
            <Car className="w-8 h-8" />
            <span>{SITE_NAME}</span>
          </Link>

          <div className="hidden md:flex items-center gap-6">
            <Link href="/cars" className="hover:text-orange-600 transition">Buy Cars</Link>
            <Link href="/sell" className="hover:text-orange-600 transition">Sell Car</Link>
            <Link href="/compare" className="hover:text-orange-600 transition">
              Compare {compareCount > 0 && `(${compareCount})`}
            </Link>
            {user?.role === 'admin' && (
              <Link href="/admin" className="text-red-600 hover:text-red-700">Admin</Link>
            )}
          </div>

          <div className="hidden md:flex items-center gap-3">
            <button onClick={toggleTheme} className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800" aria-label="Toggle theme">
              {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            {user ? (
              <>
                <Link href="/dashboard/wishlist" className="p-2 hover:text-orange-600"><Heart className="w-5 h-5" /></Link>
                <Link href="/dashboard" className="flex items-center gap-1 px-3 py-2 rounded-lg bg-orange-50 dark:bg-orange-900/30 text-orange-600">
                  <User className="w-4 h-4" /> {user.name}
                </Link>
                <button onClick={logout} className="p-2 hover:text-red-600"><LogOut className="w-5 h-5" /></button>
              </>
            ) : (
              <>
                <Link href="/auth/login" className="px-4 py-2 hover:text-orange-600">Login</Link>
                <Link href="/auth/register" className="px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700">Sign Up</Link>
              </>
            )}
          </div>

          <button className="md:hidden p-2" onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </button>
        </div>

        {open && (
          <div className="md:hidden py-4 border-t dark:border-gray-800 flex flex-col gap-3">
            <Link href="/cars" onClick={() => setOpen(false)}>Buy Cars</Link>
            <Link href="/sell" onClick={() => setOpen(false)}>Sell Car</Link>
            <Link href="/compare" onClick={() => setOpen(false)}>Compare</Link>
            {user ? (
              <>
                <Link href="/dashboard" onClick={() => setOpen(false)}>Dashboard</Link>
                <button onClick={() => { logout(); setOpen(false); }}>Logout</button>
              </>
            ) : (
              <>
                <Link href="/auth/login" onClick={() => setOpen(false)}>Login</Link>
                <Link href="/auth/register" onClick={() => setOpen(false)}>Sign Up</Link>
              </>
            )}
          </div>
        )}
      </nav>
    </header>
  );
}
