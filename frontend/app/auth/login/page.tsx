'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import { api } from '@/services/api';
import { useAuthStore } from '@/store/authStore';
import { getSupabase } from '@/utils/supabase';

export default function LoginPage() {
  const router = useRouter();
  const setAuth = useAuthStore((s) => s.setAuth);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const data = await api.auth.login({ email, password }) as { user: { id: string; name: string; email: string; role: string }; token: string };
      setAuth(data.user, data.token);
      toast.success('Welcome back!');
      router.push(data.user.role === 'admin' ? '/admin' : '/dashboard');
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogle = async () => {
    const { error } = await getSupabase().auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: `${window.location.origin}/auth/callback` },
    });
    if (error) toast.error(error.message);
  };

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8 border">
        <h1 className="text-2xl font-bold text-center mb-6">Login to YourNextCar</h1>
        <form onSubmit={handleLogin} className="space-y-4">
          <input type="email" placeholder="Email" required value={email} onChange={(e) => setEmail(e.target.value)} className="w-full px-4 py-3 rounded-lg border dark:bg-gray-700 dark:border-gray-600" />
          <input type="password" placeholder="Password" required value={password} onChange={(e) => setPassword(e.target.value)} className="w-full px-4 py-3 rounded-lg border dark:bg-gray-700 dark:border-gray-600" />
          <button type="submit" disabled={loading} className="w-full py-3 bg-orange-600 text-white rounded-lg font-semibold hover:bg-orange-700 disabled:opacity-50">
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>
        <button onClick={handleGoogle} className="w-full mt-3 py-3 border rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700">
          Continue with Google
        </button>
        <p className="text-center mt-4 text-sm">
          <Link href="/auth/forgot-password" className="text-orange-600">Forgot password?</Link>
        </p>
        <p className="text-center mt-2 text-sm">
          No account? <Link href="/auth/register" className="text-orange-600 font-medium">Sign up</Link>
        </p>
      </div>
    </div>
  );
}
