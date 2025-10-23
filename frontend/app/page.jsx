'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function Page() {
  const router = useRouter();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const u = localStorage.getItem('user');
    if (u) {
      setUser(JSON.parse(u));
    }
  }, []);

  function loginAs(id) {
    const userObj = id === 'u2' 
      ? { id: 'u2', name: 'Maham Manager', role: 'Manager' } 
      : { id: 'u1', name: 'Maham Employee', role: 'Employee' };
    
    localStorage.setItem('user', JSON.stringify(userObj));
    setUser(userObj);
    router.push(userObj.role === 'Manager' ? '/manager' : '/employee');
  }

  function goTo(rolePath) {
    router.push(rolePath);
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <div className="bg-white rounded-lg shadow-md p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-6">
            Leave Workflow - Demo
          </h1>
          <p className="text-lg text-gray-600 mb-8">
            Choose a mock user to continue:
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <button 
              className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
              onClick={() => loginAs('u1')}
            >
              Login as Maham Employee
            </button>
            <button 
              className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium"
              onClick={() => loginAs('u2')}
            >
              Login as Maham Manager
            </button>
          </div>

          {user && (
            <div className="bg-gray-50 rounded-lg p-6">
              <div className="mb-4">
                <span className="text-sm text-gray-600">Current User: </span>
                <strong className="text-lg">{user.name}</strong>
                <span className="ml-2 px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">
                  {user.role}
                </span>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-3">
                <button 
                  className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                  onClick={() => goTo('/employee')}
                >
                  Go to Employee Dashboard
                </button>
                <button 
                  className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                  onClick={() => goTo('/manager')}
                >
                  Go to Manager Dashboard
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}


