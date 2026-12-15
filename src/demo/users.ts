export interface User {
  userId: number;
  fullName: string;
  email: string;
}

export const users: User[] = [
  { userId: 1, fullName: 'Ana Pop', email: 'ana.pop@example.com',  },
  { userId: 2, fullName: 'Mihai Ionescu', email: 'mihai.i@example.com' },
  { userId: 3, fullName: 'Elena Radu', email: 'elena.radu@example.com' },
  { userId: 4, fullName: 'Victor Popescu', email: 'victor.Popescu@example.com' },
];