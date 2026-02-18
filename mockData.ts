
import { Hub, Member, Plan, Transaction } from './types';

export const MOCK_HUBS: Hub[] = [
  {
    id: 'hub-1',
    name: 'Iron Temple Gym',
    category: 'Gym',
    description: 'High performance training facility',
    joinCode: 'IRON2024',
    ownerId: 'owner-1',
    location: 'Downtown District'
  },
  {
    id: 'hub-2',
    name: 'Creative Coders Academy',
    category: 'Education',
    description: 'Coding for kids and teens',
    joinCode: 'CODE99',
    ownerId: 'owner-1',
    location: 'Tech Park'
  }
];

export const MOCK_PLANS: Plan[] = [
  { id: 'p1', name: 'Monthly Basic', price: 1500, durationInDays: 30 },
  { id: 'p2', name: 'Quarterly Pro', price: 4000, durationInDays: 90 },
  { id: 'p3', name: 'Annual Elite', price: 12000, durationInDays: 365 },
];

export const MOCK_MEMBERS: Member[] = [
  { id: 'm1', name: 'Aryan Sharma', phone: '9876543210', email: 'aryan@example.com', joinDate: '2024-01-15', status: 'ACTIVE', planId: 'p2', attendanceCount: 12 },
  { id: 'm2', name: 'Sanya Gupta', phone: '9123456789', email: 'sanya@example.com', joinDate: '2023-12-10', status: 'EXPIRED', planId: 'p1', attendanceCount: 45 },
  { id: 'm3', name: 'Rahul Varma', phone: '9345678901', email: 'rahul@example.com', joinDate: '2024-02-01', status: 'ACTIVE', planId: 'p3', attendanceCount: 8 },
  { id: 'm4', name: 'Priya Das', phone: '9567890123', email: 'priya@example.com', joinDate: '2024-02-20', status: 'ACTIVE', planId: 'p1', attendanceCount: 2 },
  { id: 'm5', name: 'Vikram Singh', phone: '9890123456', email: 'vikram@example.com', joinDate: '2023-11-05', status: 'PAUSED', planId: 'p2', attendanceCount: 30 },
];

export const MOCK_TRANSACTIONS: Transaction[] = [
  { id: 't1', memberId: 'm1', memberName: 'Aryan Sharma', amount: 4000, date: '2024-02-25', status: 'SUCCESS', type: 'MEMBERSHIP' },
  { id: 't2', memberId: 'm3', memberName: 'Rahul Varma', amount: 12000, date: '2024-02-20', status: 'SUCCESS', type: 'MEMBERSHIP' },
  { id: 't3', memberId: 'm4', memberName: 'Priya Das', amount: 1500, date: '2024-02-18', status: 'SUCCESS', type: 'MEMBERSHIP' },
];
