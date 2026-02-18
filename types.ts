
export type UserRole = 'OWNER' | 'MEMBER';

export interface Hub {
  id: string;
  name: string;
  category: string;
  description: string;
  joinCode: string;
  ownerId: string;
  location?: string;
}

export interface Member {
  id: string;
  name: string;
  phone: string;
  email: string;
  joinDate: string;
  status: 'ACTIVE' | 'EXPIRED' | 'PENDING' | 'PAUSED';
  planId: string;
  attendanceCount: number;
}

export interface Plan {
  id: string;
  name: string;
  price: number;
  durationInDays: number;
}

export interface Transaction {
  id: string;
  memberId: string;
  memberName: string;
  amount: number;
  date: string;
  status: 'SUCCESS' | 'FAILED' | 'PENDING';
  type: 'MEMBERSHIP' | 'UTILITY' | 'TRANSFER';
}

export interface AttendanceRecord {
  id: string;
  memberId: string;
  date: string;
  timestamp: string;
  hubId: string;
}

export type View = 'DASHBOARD' | 'MEMBERS' | 'ATTENDANCE' | 'PAYMENTS' | 'COMMUNICATION' | 'HUBS' | 'ID_CARD';

export type OnboardingStep = 
  | 'SPLASH' 
  | 'ROLE_SELECTION' 
  | 'MOBILE_LOGIN' 
  | 'OTP_VERIFY' 
  | 'PROFILE_SETUP' 
  | 'OWNER_HUB_SETUP' 
  | 'OWNER_PLANS' 
  | 'OWNER_FINALIZE' 
  | 'MEMBER_JOIN' 
  | 'MAIN_APP';
