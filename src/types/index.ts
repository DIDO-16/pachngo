export interface User {
  id: string
  email: string
  name?: string
  user_metadata?: {
    name?: string
    type?: 'individual' | 'business'
  }
  created_at?: string
}

export interface Trip {
  id: string
  title: string
  destination: string
  duration: number
  price: number
  originalPrice?: number
  savings?: string
  image: string
  description?: string
  category: string
  difficulty?: string
  maxParticipants: number
  participants?: string[]
  status: 'active' | 'completed' | 'cancelled'
  type: 'national' | 'international'
  country?: string
  continent?: string
  createdAt: string
  createdBy?: string
}

export interface Group {
  id: string
  name: string
  description: string
  category: string
  memberCount: number
  members: string[]
  status: 'open' | 'closed'
  interests?: string[]
  nextTrip?: string
  createdAt: string
  createdBy?: string
  location?: string
  maxMembers?: number
  isPrivate?: boolean
}

export interface Booking {
  id: string
  userId: string
  tripId: string
  participants: number
  totalPrice: number
  status: 'pending' | 'confirmed' | 'cancelled'
  paymentMethod: 'cash' | 'card' | 'transfer'
  createdAt: string
}

export interface UserProfile {
  id: string
  email: string
  name: string
  type: 'individual' | 'business'
  createdAt: string
  preferences?: {
    language?: string
    currency?: string
  }
  stats?: {
    tripsJoined: number
    groupsCreated: number
    rating: number
  }
}

export type Page = 'landing' | 'home' | 'login' | 'signup' | 'trip-detail' | 'create-group' | 'business' | 'profile' | 'admin' | 'admin-login'