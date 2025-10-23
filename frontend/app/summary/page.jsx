'use client';

import { useEffect, useState } from 'react';
import axios from 'axios';
import { getUser } from '../../components/getUser';
import { useRouter } from 'next/navigation';

export default function Page() {
  const [summary, setSummary] = useState(null);
  const [msg, setMsg] = useState(null);
  const router = useRouter();

  useEffect(() => {
    const u = getUser();
    if (!u || u.role !== 'Manager') {
      router.push('/');
    } else {
      fetchSummary();
    }
  }, []);

  async function fetchSummary() {
    const u = getUser();
    if (!u) {
      setMsg({ type: 'error', text: 'Not logged in' });
      return;
    }

    try {
      const res = await axios.get('/api/leave/summary', {
        headers: { 'x-user-id': u.id }
      });
      setSummary(res.data);
    } catch (err) {
      setMsg({ 
        type: 'error', 
        text: err.response?.data?.error || err.message 
      });
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <div className="bg-white rounded-lg shadow-md p-8">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Monthly Summary
              </h1>
              <p className="text-gray-600 mt-2">
                Overview of leave requests for the current month
              </p>
            </div>
            <a 
              className="text-sm text-blue-600 hover:text-blue-800 underline"
              href="/manager"
            >
              Back to Dashboard
            </a>
          </div>

          {msg && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-red-600">{msg.text}</p>
            </div>
          )}

          {summary ? (
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-6 border border-blue-200">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">
                    {summary.month}
                  </div>
                  <div className="text-sm text-gray-600">Month</div>
                </div>
                
                <div className="text-center">
                  <div className="text-3xl font-bold text-gray-900">
                    {summary.totalApplied}
                  </div>
                  <div className="text-sm text-gray-600">Total Applied</div>
                </div>
                
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-600">
                    {summary.approved}
                  </div>
                  <div className="text-sm text-gray-600">Approved</div>
                </div>
                
                <div className="text-center">
                  <div className="text-3xl font-bold text-red-600">
                    {summary.rejected}
                  </div>
                  <div className="text-sm text-gray-600">Rejected</div>
                </div>
              </div>
              
              <div className="mt-6 pt-6 border-t border-blue-200">
                <div className="text-center">
                  <div className="text-2xl font-bold text-yellow-600">
                    {summary.pending}
                  </div>
                  <div className="text-sm text-gray-600">Pending</div>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
              <p className="mt-4 text-gray-600">Loading summary...</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}


