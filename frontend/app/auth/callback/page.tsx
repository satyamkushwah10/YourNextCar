'use client';

export const dynamic = 'force-dynamic';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { getSupabase } from '@/utils/supabase';
import { useAuthStore } from '@/store/authStore';

export default function AuthCallbackPage() {
  const router = useRouter();
  const setAuth = useAuthStore((s) => s.setAuth);

  useEffect(() => {
    getSupabase().auth.getSession().then(({ data: { session } }) => {
      if (session?.user) {
        setAuth(
          {
            id: session.user.id,
            name: session.user.user_metadata?.name || session.user.email?.split('@')[0] || 'User',
            email: session.user.email || '',
            role: 'user',
          },
          session.access_token
        );
        router.push('/dashboard');
      } else {
        router.push('/auth/login');
      }
    });
  }, [router, setAuth]);

  return <div className="flex items-center justify-center min-h-[50vh]">Signing you in...</div>;
}
