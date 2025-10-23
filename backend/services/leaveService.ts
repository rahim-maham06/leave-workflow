import { v4 as uuidv4 } from 'uuid';
import { users, leaves } from '../store';
import { validateDates, validateNoOverlap } from '../utils/validators';
import { LeaveRequest, SummaryResponse } from '../types/leave';
import { User } from '../types/user';

interface ApplyLeaveBody {
  startDate: string;
  endDate: string;
  type?: string;
}

export function applyLeave(user: User, body: ApplyLeaveBody): LeaveRequest {
  const { startDate, endDate, type } = body;
  if (!startDate || !endDate) throw new Error('startDate and endDate required');

  validateDates(startDate, endDate);

  const userLeaves = leaves.filter(l => l.userId === user.id && l.status !== 'rejected');
  if (userLeaves.some(l => validateNoOverlap(startDate, endDate, l.startDate, l.endDate))) {
    throw new Error('Requested dates overlap with existing leave');
  }

  const newLeave: LeaveRequest = {
    id: uuidv4(),
    userId: user.id,
    userName: user.name,
    type: type || 'annual',
    startDate,
    endDate,
    status: 'pending',
    appliedAt: new Date().toISOString()
  };
  leaves.push(newLeave);
  return newLeave;
}

export function getPending(user: User): LeaveRequest[] {
  return leaves.filter((l: LeaveRequest) => l.status === 'pending');
}

export function approveLeave(user: User, id: string, action: 'approve' | 'reject'): LeaveRequest {
  const leave = leaves.find(l => l.id === id);
  if (!leave) throw new Error('Leave request not found');

  if (action === 'approve') {
    const employee = users.find(u => u.id === leave.userId);
    if (!employee) throw new Error('Employee not found');
    const days = Math.round((new Date(leave.endDate).getTime() - new Date(leave.startDate).getTime()) / (1000*60*60*24)) + 1;
    if (employee.balance < days) throw new Error('Insufficient leave balance');
    employee.balance -= days;
    leave.status = 'approved';
    leave.approvedAt = new Date().toISOString();
  } else if (action === 'reject') {
    leave.status = 'rejected';
    leave.rejectedAt = new Date().toISOString();
  } else {
    throw new Error('Invalid action, must be "approve" or "reject"');
  }
  return leave;
}

// simple monthly summary: counts per status for a given month (YYYY-MM)
export function getSummary(user: User, month?: string): SummaryResponse {
  // default to current month if not provided
  const now = new Date();
  const defaultMonth = now.toISOString().slice(0,7);
  const m = month || defaultMonth;
  const filtered = leaves.filter(l => l.appliedAt && l.appliedAt.slice(0,7) === m);
  const summary: SummaryResponse = { 
    month: m, 
    totalApplied: filtered.length, 
    approved: 0, 
    rejected: 0, 
    pending: 0 
  };
  filtered.forEach(l => { 
    if(l.status==='approved') summary.approved++; 
    else if(l.status==='rejected') summary.rejected++; 
    else if(l.status==='pending') summary.pending++; 
  });
  return summary;
}
