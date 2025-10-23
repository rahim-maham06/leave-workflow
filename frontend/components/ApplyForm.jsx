'use client';

import { useState } from 'react';
import axios from 'axios';
import { getUser } from './getUser';

export default function ApplyForm() {
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [msg, setMsg] = useState(null);

  async function submit(e) {
    e.preventDefault();
    setMsg(null);

    const user = getUser();
    if (!user) {
      setMsg({ type: 'error', text: 'Not logged in' });
      return;
    }

    try {
      const res = await axios.post('/api/leave/apply', 
        { startDate, endDate }, 
        { headers: { 'x-user-id': user.id } }
      );
      
      setMsg({ 
        type: 'success', 
        text: 'Leave applied successfully! Request ID: ' + res.data.id 
      });
      setStartDate('');
      setEndDate('');
    } catch (err) {
      setMsg({ 
        type: 'error', 
        text: err.response?.data?.error || err.message 
      });
    }
  }

  return (
    <div className="max-w-md mx-auto">
      <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">
          Apply for Leave
        </h2>
        
        <form onSubmit={submit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Start Date
            </label>
            <input 
              type="date" 
              value={startDate} 
              onChange={e => setStartDate(e.target.value)} 
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              required 
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              End Date
            </label>
            <input 
              type="date" 
              value={endDate} 
              onChange={e => setEndDate(e.target.value)} 
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              required 
            />
          </div>
          
          <button 
            className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
            type="submit"
          >
            Submit Leave Request
          </button>
          
          {msg && (
            <div className={`mt-4 p-3 rounded-lg ${
              msg.type === 'error' 
                ? 'bg-red-50 border border-red-200 text-red-700' 
                : 'bg-green-50 border border-green-200 text-green-700'
            }`}>
              {msg.text}
            </div>
          )}
        </form>
      </div>
    </div>
  );
}