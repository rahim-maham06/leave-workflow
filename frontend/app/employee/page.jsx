'use client';

import ApplyForm from '../../components/ApplyForm';
import { useEffect, useState } from 'react';
import { getUser } from '../../components/getUser';
import { useRouter } from 'next/navigation';

export default function Page() {
  const router = useRouter();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const u = getUser();
    if (!u || u.role !== 'Employee') {
      router.push('/');
    } else {
      setUser(u);
    }
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <div className="bg-white rounded-lg shadow-md p-8">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Employee Dashboard
              </h1>
              <p className="text-gray-600 mt-2">
                Apply for leave and manage your requests
              </p>
            </div>
            <a 
              className="text-sm text-blue-600 hover:text-blue-800 underline"
              href="/"
            >
              Switch user
            </a>
          </div>
          
          <ApplyForm />
        </div>
      </div>
    </div>
  );
}


