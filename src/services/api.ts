import { projectId, publicAnonKey } from '@/utils/supabase/info'
import { supabase } from '@/utils/supabase/client'
import type { Trip, Group, Booking, UserProfile } from '@/types'

const API_BASE_URL = `https://${projectId}.supabase.co/functions/v1/server`

interface ApiResponse<T = any> {
  success?: boolean
  data?: T
  error?: string
  [key: string]: any
}

class ApiService {
  private getAuthHeaders() {
    return {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${publicAnonKey}`
    }
  }

  private async getAuthenticatedHeaders() {
    try {
      const { data: { session } } = await supabase.auth.getSession()
      return {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${session?.access_token || publicAnonKey}`
      }
    } catch (error) {
      console.warn('Error getting session for headers:', error)
      return this.getAuthHeaders()
    }
  }

  // Authentification
  async signUp(email: string, password: string, name: string, type: 'individual' | 'business' = 'individual') {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/signup`, {
        method: 'POST',
        headers: this.getAuthHeaders(),
        body: JSON.stringify({ email, password, name, type })
      })

      const data = await response.json()
      if (!response.ok) {
        throw new Error(data.error || 'Erreur lors de l\'inscription')
      }

      return data
    } catch (error) {
      console.error('SignUp error:', error)
      throw error
    }
  }

  async signIn(email: string, password: string) {
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password
      })

      if (error) {
        let errorMessage = error.message
        if (error.message.includes('Invalid login credentials')) {
          errorMessage = 'Email ou mot de passe incorrect. Utilisez test@packandgo.com / test123 pour tester.'
        } else if (error.message.includes('Email not confirmed')) {
          errorMessage = 'Email non confirmé. Veuillez vérifier votre boîte mail.'
        } else if (error.message.includes('Too many requests')) {
          errorMessage = 'Trop de tentatives de connexion. Veuillez patienter quelques minutes.'
        }
        
        throw new Error(errorMessage)
      }

      return data
    } catch (error) {
      console.error('SignIn error:', error)
      throw error
    }
  }

  async signOut() {
    try {
      const { error } = await supabase.auth.signOut()
      if (error) {
        throw new Error(error.message)
      }
    } catch (error) {
      console.error('SignOut error:', error)
      throw error
    }
  }

  async getCurrentSession() {
    try {
      const { data: { session } } = await supabase.auth.getSession()
      return session
    } catch (error) {
      console.error('Get session error:', error)
      return null
    }
  }

  // Voyages
  async getTrips(): Promise<Trip[]> {
    try {
      const response = await fetch(`${API_BASE_URL}/trips`, {
        headers: this.getAuthHeaders()
      })

      if (!response.ok) {
        throw new Error('Erreur réseau')
      }

      const data = await response.json()
      return data.trips || []
    } catch (error) {
      console.error('Get trips error:', error)
      return []
    }
  }

  async getTrip(id: string): Promise<Trip | null> {
    try {
      const response = await fetch(`${API_BASE_URL}/trips/${id}`, {
        headers: this.getAuthHeaders()
      })

      if (!response.ok) {
        throw new Error('Voyage non trouvé')
      }

      const data = await response.json()
      return data.trip
    } catch (error) {
      console.error('Get trip error:', error)
      throw error
    }
  }

  async createTrip(tripData: Partial<Trip>) {
    try {
      const headers = await this.getAuthenticatedHeaders()
      const response = await fetch(`${API_BASE_URL}/trips`, {
        method: 'POST',
        headers,
        body: JSON.stringify(tripData)
      })

      const data = await response.json()
      if (!response.ok) {
        throw new Error(data.error || 'Erreur lors de la création du voyage')
      }

      return data
    } catch (error) {
      console.error('Create trip error:', error)
      throw error
    }
  }

  // Groupes
  async getGroups(): Promise<Group[]> {
    try {
      const response = await fetch(`${API_BASE_URL}/groups`, {
        headers: this.getAuthHeaders()
      })

      if (!response.ok) {
        throw new Error('Erreur réseau')
      }

      const data = await response.json()
      return data.groups || []
    } catch (error) {
      console.error('Get groups error:', error)
      return []
    }
  }

  async createGroup(groupData: Partial<Group>) {
    try {
      const headers = await this.getAuthenticatedHeaders()
      const response = await fetch(`${API_BASE_URL}/groups`, {
        method: 'POST',
        headers,
        body: JSON.stringify(groupData)
      })

      const data = await response.json()
      if (!response.ok) {
        throw new Error(data.error || 'Erreur lors de la création du groupe')
      }

      return data
    } catch (error) {
      console.error('Create group error:', error)
      throw error
    }
  }

  async joinGroup(groupId: string) {
    try {
      const headers = await this.getAuthenticatedHeaders()
      const response = await fetch(`${API_BASE_URL}/groups/${groupId}/join`, {
        method: 'POST',
        headers
      })

      const data = await response.json()
      if (!response.ok) {
        throw new Error(data.error || 'Erreur lors de l\'adhésion au groupe')
      }

      return data
    } catch (error) {
      console.error('Join group error:', error)
      throw error
    }
  }

  // Réservations
  async createBooking(bookingData: Partial<Booking>) {
    try {
      const headers = await this.getAuthenticatedHeaders()
      const response = await fetch(`${API_BASE_URL}/bookings`, {
        method: 'POST',
        headers,
        body: JSON.stringify(bookingData)
      })

      const data = await response.json()
      if (!response.ok) {
        throw new Error(data.error || 'Erreur lors de la création de la réservation')
      }

      return data
    } catch (error) {
      console.error('Create booking error:', error)
      throw error
    }
  }

  // Profil utilisateur
  async getUserProfile(): Promise<UserProfile | null> {
    try {
      const headers = await this.getAuthenticatedHeaders()
      const response = await fetch(`${API_BASE_URL}/profile`, {
        headers
      })

      if (!response.ok) {
        throw new Error('Erreur lors de la récupération du profil')
      }

      const data = await response.json()
      return data.profile
    } catch (error) {
      console.error('Get profile error:', error)
      return null
    }
  }

  // Entreprise
  async getBusinessTrips(): Promise<Trip[]> {
    try {
      const headers = await this.getAuthenticatedHeaders()
      const response = await fetch(`${API_BASE_URL}/business/trips`, {
        headers
      })

      if (!response.ok) {
        throw new Error('Erreur lors de la récupération des voyages entreprise')
      }

      const data = await response.json()
      return data.trips || []
    } catch (error) {
      console.error('Get business trips error:', error)
      return []
    }
  }

  // Créer l'utilisateur de test
  async createTestUser() {
    try {
      const response = await fetch(`${API_BASE_URL}/create-test-user`, {
        method: 'POST',
        headers: this.getAuthHeaders()
      })

      const data = await response.json()
      return data
    } catch (error) {
      console.warn('Create test user error:', error)
      return { success: false, error: error.message, warning: 'Utilisateur de test non disponible' }
    }
  }

  // Initialisation des données de démonstration
  async initDemoData() {
    try {
      const testUserResult = await this.createTestUser()
      
      const response = await fetch(`${API_BASE_URL}/init-demo-data`, {
        method: 'POST',
        headers: this.getAuthHeaders()
      })

      const data = await response.json()
      if (!response.ok) {
        throw new Error(data.error || 'Erreur lors de l\'initialisation')
      }

      return {
        ...data,
        testUserAvailable: testUserResult.success
      }
    } catch (error) {
      console.error('Init demo data error:', error)
      throw error
    }
  }

  // Administration
  async adminAuth(username: string, password: string) {
    const ADMIN_CREDENTIALS = {
      username: 'admin',
      password: 'PackGo2024!'
    }
    
    return new Promise((resolve) => {
      setTimeout(() => {
        const isValid = username === ADMIN_CREDENTIALS.username && password === ADMIN_CREDENTIALS.password
        resolve({ success: isValid, token: isValid ? 'admin-token-' + Date.now() : null })
      }, 1000)
    })
  }

  async getAdminStats() {
    try {
      const response = await fetch(`${API_BASE_URL}/admin/stats`, {
        headers: this.getAuthHeaders()
      })

      if (!response.ok) {
        return {
          users: 4327,
          trips: 892,
          bookings: 3456,
          revenue: 245800
        }
      }

      const data = await response.json()
      return data
    } catch (error) {
      console.error('Get admin stats error:', error)
      return {
        users: 4327,
        trips: 892,
        bookings: 3456,
        revenue: 245800
      }
    }
  }

  // Test de santé de l'API
  async healthCheck() {
    try {
      const response = await fetch(`${API_BASE_URL}/health`, {
        method: 'GET',
        headers: this.getAuthHeaders()
      })
      
      if (!response.ok) {
        throw new Error('Health check failed')
      }
      
      return await response.json()
    } catch (error) {
      console.error('Health check error:', error)
      return { status: 'ERROR' }
    }
  }
}

export const apiService = new ApiService()