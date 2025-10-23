export interface LeaveRequest {
    id: string;
    userId: string;
    userName: string;
    type: string;
    startDate: string;
    endDate: string;
    status: 'pending' | 'approved' | 'rejected';
    appliedAt: string;
    approvedAt?: string;
    rejectedAt?: string;
  }
  
  export interface SummaryResponse {
    month: string;
    totalApplied: number;
    approved: number;
    rejected: number;
    pending: number;
  }
  