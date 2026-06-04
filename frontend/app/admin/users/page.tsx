'use client';

import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { api } from '@/services/api';

type AdminUser = {
  id: string;
  name: string;
  email: string;
  role: string;
  is_suspended?: boolean;
  is_dealer_verified?: boolean;
};

export default function AdminUsersPage() {
  const [users, setUsers] = useState<AdminUser[]>([]);

  const load = () => api.admin.users().then((d: { users: AdminUser[] }) => setUsers(d.users || []));
  useEffect(() => { load(); }, []);

  const updateUser = async (id: string, body: object) => {
    await api.admin.updateUser(id, body);
    toast.success('User updated');
    load();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Manage Users</h1>
      <div className="space-y-4">
        {users.map((u) => (
          <div key={u.id} className="flex flex-wrap items-center justify-between gap-4 p-4 bg-white dark:bg-gray-800 rounded-xl border">
            <div>
              <h3 className="font-semibold">{u.name}</h3>
              <p className="text-sm text-gray-500">{u.email} · {u.role}</p>
              {u.is_suspended && <span className="text-xs text-red-600">Suspended</span>}
              {u.is_dealer_verified && <span className="text-xs text-green-600 ml-2">Verified Dealer</span>}
            </div>
            <div className="flex gap-2">
              <button onClick={() => updateUser(u.id, { is_suspended: !u.is_suspended })} className="px-3 py-1 border rounded text-sm">
                {u.is_suspended ? 'Unsuspend' : 'Suspend'}
              </button>
              {u.role !== 'admin' && (
                <button onClick={() => updateUser(u.id, { is_dealer_verified: !u.is_dealer_verified })} className="px-3 py-1 border rounded text-sm">
                  {u.is_dealer_verified ? 'Unverify' : 'Verify Dealer'}
                </button>
              )}
              <button onClick={() => { if (confirm('Delete user?')) api.admin.deleteUser(u.id).then(() => { toast.success('Deleted'); load(); }); }} className="px-3 py-1 text-red-600 border rounded text-sm">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
