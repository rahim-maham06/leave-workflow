'use client';

import { useEffect, useState } from 'react';
import axios from 'axios';
import { getUser } from './getUser';

export default function ManagerDashboard() {
  const [requests, setRequests] = useState([]);
  const [msg, setMsg] = useState(null);

  async function fetchPending() {
    const user = getUser();
    if (!user) {
      setMsg({ type: 'error', text: 'Not logged in' });
      return;
    }

    try {
      const res = await axios.get('/api/leave/pending', {
        headers: { 'x-user-id': user.id }
      });
      setRequests(res.data);
    } catch (err) {
      setMsg({ 
        type: 'error', 
        text: err.response?.data?.error || err.message 
      });
    }
  }

  useEffect(() => {
    fetchPending();
  }, []);

  async function takeAction(id, action) {
    const user = getUser();
    if (!user) {
      setMsg({ type: 'error', text: 'Not logged in' });
      return;
    }

    try {
      await axios.post('/api/leave/approve/' + id, 
        { action }, 
        { headers: { 'x-user-id': user.id } }
      );
      
      setMsg({ 
        type: 'success', 
        text: `Request ${action}d successfully` 
      });
      fetchPending();
    } catch (err) {
      setMsg({ 
        type: 'error', 
        text: err.response?.data?.error || err.message 
      });
    }
  }

  return (
    <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold text-gray-900">
          Pending Leave Requests
        </h2>
        <button 
          className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium"
          onClick={fetchPending}
        >
          Refresh
        </button>
      </div>

      {msg && (
        <div className={`mb-4 p-3 rounded-lg ${
          msg.type === 'error' 
            ? 'bg-red-50 border border-red-200 text-red-700' 
            : 'bg-green-50 border border-green-200 text-green-700'
        }`}>
          {msg.text}
        </div>
      )}

      <div className="space-y-4">
        {requests.map(r => (
          <div key={r.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-sm transition-shadow">
            <div className="flex justify-between items-start mb-3">
              <div>
                <div className="font-semibold text-gray-900">{r.userName}</div>
                <div className="text-sm text-gray-600">
                  From {r.startDate} to {r.endDate}
                </div>
                <div className="text-sm text-gray-500">
                  Type: {r.type}
                </div>
              </div>
            </div>
            
            <div className="flex gap-3">
              <button 
                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm font-medium"
                onClick={() => takeAction(r.id, 'approve')}
              >
                Approve
              </button>
              <button 
                className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-sm font-medium"
                onClick={() => takeAction(r.id, 'reject')}
              >
                Reject
              </button>
            </div>
          </div>
        ))}
        
        {requests.length === 0 && (
          <div className="text-center py-8">
            <div className="text-gray-500 text-lg">No pending requests</div>
            <div className="text-gray-400 text-sm mt-2">
              All leave requests have been processed
            </div>
          </div>
        )}
      </div>
    </div>
  );
}