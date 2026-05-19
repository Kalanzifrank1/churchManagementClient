src/
├── lib/
│   └── axios.ts          # Axios instance configuration & interceptors
├── services/             # Raw API network requests (grouped by feature)
│   ├── auth.service.ts
│   └── users.service.ts
└── hooks/                # React hooks for UI state management
    ├── useAuth.ts
    └── useUsers.ts

 // use of tanstack in the ui
 'use client';

import { useState } from 'react';
import { useGetUsers, useCreateUser } from '@/hooks/useUsers';

export default function UserDashboard() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  // TanStack Query native hooks
  const { data: users = [], isLoading, isError, error } = useGetUsers();
  const createUserMutation = useCreateUser();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) return;

    createUserMutation.mutate(
      { name, email },
      {
        onSuccess: () => {
          setName('');
          setEmail('');
        },
      }
    );
  };

  return (
    <!-- <div className="p-8 max-w-xl mx-auto space-y-6">
      <header>
        <h1 className="text-2xl font-bold tracking-tight">System Users</h1>
        <p className="text-sm text-gray-500">Production API Integration Bridge</p>
      </header> -->

      {/* Entry Form */}
      <form onSubmit={handleSubmit} className="p-4 border rounded-lg bg-white dark:bg-zinc-900 space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <input
            type="text"
            placeholder="John Doe"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="p-2 border rounded text-black bg-gray-50"
            disabled={createUserMutation.isPending}
          />
          <input
            type="email"
            placeholder="john@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="p-2 border rounded text-black bg-gray-50"
            disabled={createUserMutation.isPending}
          />
        </div>
        <button
          type="submit"
          disabled={createUserMutation.isPending}
          className="w-full bg-zinc-900 hover:bg-zinc-800 text-white p-2 rounded font-medium disabled:opacity-50 transition"
        >
          {createUserMutation.isPending ? 'Saving to Database...' : 'Register User'}
        </button>
        {createUserMutation.isError && (
          <p className="text-sm text-red-500 font-medium">Error: {createUserMutation.error.message}</p>
        )}
      </form>

      {/* Data Rendering States */}
      <section className="space-y-3">
        {isLoading && (
          <div className="flex items-center justify-center p-6 text-gray-400">
            <span>Fetching backend collection...</span>
          </div>
        )}

        {isError && (
          <div className="p-4 border border-red-200 bg-red-50 dark:bg-red-950/20 text-red-600 rounded-lg text-sm">
            Failed to sync records: {error.message}
          </div>
        )}

        {!isLoading && !isError && users.length === 0 && (
          <p className="text-sm text-gray-400 text-center py-4">No records found on the NestJS context.</p>
        )}

        <div className="divide-y divide-gray-100 dark:divide-zinc-800">
          {users.map((user) => (
            <div key={user.id} className="py-3 flex justify-between items-center text-sm">
              <span className="font-medium">{user.name}</span>
              <span className="text-gray-500">{user.email}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}