'use client';

import ManagerDashboard from '../../components/ManagerDashboard';
import { useEffect } from 'react';
import { getUser } from '../../components/getUser';
import { useRouter } from 'next/navigation';

export default function Page() {
  const router = useRouter();

  useEffect(() => {
    const u = getUser();
    if (!u || u.role !== 'Manager') {
      router.push('/');
    }
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4">
        <div className="bg-white rounded-lg shadow-md p-8">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Manager Dashboard
              </h1>
              <p className="text-gray-600 mt-2">
                Review and approve leave requests
              </p>
            </div>
            <div className="flex gap-4">
              <a 
                className="text-sm text-blue-600 hover:text-blue-800 underline"
                href="/"
              >
                Switch user
              </a>
              <a 
                className="text-sm text-green-600 hover:text-green-800 underline"
                href="/summary"
              >
                Summary
              </a>
            </div>
          </div>
          
          <ManagerDashboard />
        </div>
      </div>
    </div>
  );
}


