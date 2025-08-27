export interface User {
  id: number;
  name: string;
  email: string;
  active: boolean;
}

export type UserFilter = {
  name: string;
  active: string;
};

export const MOCK_USERS: User[] = [
  {
    id: 1,
    name: 'Alice Johnson',
    email: 'alice.johnson@example.com',
    active: true,
  },
  { id: 2, name: 'Bob Smith', email: 'bob.smith@example.com', active: false },
  {
    id: 3,
    name: 'Charlie Brown',
    email: 'charlie.brown@example.com',
    active: true,
  },
  {
    id: 4,
    name: 'Diana White',
    email: 'diana.white@example.com',
    active: true,
  },
  {
    id: 5,
    name: 'Ethan Clark',
    email: 'ethan.clark@example.com',
    active: false,
  },
  {
    id: 6,
    name: 'Fiona Lewis',
    email: 'fiona.lewis@example.com',
    active: true,
  },
  {
    id: 7,
    name: 'George Miller',
    email: 'george.miller@example.com',
    active: false,
  },
  {
    id: 8,
    name: 'Hannah Scott',
    email: 'hannah.scott@example.com',
    active: true,
  },
  { id: 9, name: 'Ian Turner', email: 'ian.turner@example.com', active: false },
  {
    id: 10,
    name: 'Julia Adams',
    email: 'julia.adams@example.com',
    active: true,
  },
];
