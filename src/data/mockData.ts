import type { User } from '../types';

export const mockUsers: User[] = [
  { id: 1, name: 'John Doe', email: 'john@example.com', role: 'Admin', status: 'active', createdAt: '2024-01-15' },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'Editor', status: 'active', createdAt: '2024-02-20' },
  { id: 3, name: 'Bob Johnson', email: 'bob@example.com', role: 'Viewer', status: 'inactive', createdAt: '2024-03-10' },
  { id: 4, name: 'Alice Brown', email: 'alice@example.com', role: 'Editor', status: 'active', createdAt: '2024-04-05' },
  { id: 5, name: 'Charlie Wilson', email: 'charlie@example.com', role: 'Admin', status: 'active', createdAt: '2024-05-12' },
  { id: 6, name: 'Diana Davis', email: 'diana@example.com', role: 'Viewer', status: 'inactive', createdAt: '2024-06-18' },
  { id: 7, name: 'Eve Martinez', email: 'eve@example.com', role: 'Editor', status: 'active', createdAt: '2024-07-22' },
  { id: 8, name: 'Frank Garcia', email: 'frank@example.com', role: 'Viewer', status: 'active', createdAt: '2024-08-14' },
  { id: 9, name: 'Grace Lee', email: 'grace@example.com', role: 'Admin', status: 'active', createdAt: '2024-09-08' },
  { id: 10, name: 'Henry Taylor', email: 'henry@example.com', role: 'Editor', status: 'inactive', createdAt: '2024-10-03' },
  { id: 11, name: 'Ivy Anderson', email: 'ivy@example.com', role: 'Viewer', status: 'active', createdAt: '2024-11-11' },
  { id: 12, name: 'Jack White', email: 'jack@example.com', role: 'Editor', status: 'active', createdAt: '2024-12-01' },
];
