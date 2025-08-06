export const ADMIN_STATS = {
  totalUsers: 1250,
  activeTrips: 45,
  monthlyRevenue: 28500,
  tripRequests: 12
};

export const MONTHLY_DATA = [
  { month: 'Jan', users: 120, revenue: 15000, trips: 25 },
  { month: 'Fév', users: 180, revenue: 22000, trips: 32 },
  { month: 'Mar', users: 250, revenue: 28500, trips: 45 },
  { month: 'Avr', users: 320, revenue: 35000, trips: 58 },
  { month: 'Mai', users: 420, revenue: 42000, trips: 72 },
  { month: 'Jun', users: 520, revenue: 48000, trips: 85 }
];

export const CATEGORY_DATA = [
  { name: 'Culture', value: 35, color: '#3B82F6' },
  { name: 'Aventure', value: 25, color: '#10B981' },
  { name: 'Shopping', value: 20, color: '#F59E0B' },
  { name: 'Détente', value: 15, color: '#EF4444' },
  { name: 'Affaires', value: 5, color: '#8B5CF6' }
];

export const PENDING_TRIPS = [
  {
    id: 1,
    title: "Alger - Tokyo",
    organizer: "Karim Benali",
    participants: 8,
    price: "1200€",
    date: "15 Avril 2024",
    status: "pending"
  },
  {
    id: 2,
    title: "Oran - Londres",
    organizer: "Sarah Mansouri",
    participants: 12,
    price: "680€",
    date: "22 Avril 2024",
    status: "pending"
  },
  {
    id: 3,
    title: "Constantine - Rome",
    organizer: "Ahmed Kouti",
    participants: 15,
    price: "450€",
    date: "28 Avril 2024",
    status: "pending"
  }
];

export const RECENT_USERS = [
  {
    id: 1,
    name: "Leila Benaissa",
    email: "leila@email.com",
    joinDate: "Aujourd'hui",
    trips: 0,
    status: "active"
  },
  {
    id: 2,
    name: "Youcef Khalil",
    email: "youcef@email.com",
    joinDate: "Hier",
    trips: 2,
    status: "active"
  },
  {
    id: 3,
    name: "Fatima Belkacem",
    email: "fatima@email.com",
    joinDate: "Il y a 2 jours",
    trips: 1,
    status: "active"
  }
];