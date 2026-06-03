export interface User {
  id: string
  name: string
  email: string
  avatar: string
  joinDate: string
  bookings: number
  savedDestinations: string[]
}

export const users: User[] = [
  {
    id: '1',
    name: 'Sarah Anderson',
    email: 'sarah@example.com',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
    joinDate: '2023-01-15',
    bookings: 5,
    savedDestinations: ['1', '2', '5'],
  },
  {
    id: '2',
    name: 'Michael Chen',
    email: 'michael@example.com',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Michael',
    joinDate: '2023-02-20',
    bookings: 3,
    savedDestinations: ['2', '4', '10'],
  },
  {
    id: '3',
    name: 'Emma Wilson',
    email: 'emma@example.com',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emma',
    joinDate: '2023-03-10',
    bookings: 7,
    savedDestinations: ['4', '6', '11'],
  },
  {
    id: '4',
    name: 'David Thompson',
    email: 'david@example.com',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=David',
    joinDate: '2023-04-05',
    bookings: 2,
    savedDestinations: ['1', '8', '12'],
  },
  {
    id: '5',
    name: 'Jessica Martinez',
    email: 'jessica@example.com',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Jessica',
    joinDate: '2023-05-12',
    bookings: 4,
    savedDestinations: ['3', '5', '9'],
  },
]
