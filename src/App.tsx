import React, { useState, useEffect } from 'react'
import { AuthProvider } from '@/components/auth/AuthProvider'
import { LandingPage } from '@/components/pages/LandingPage'
import { HomePage } from '@/components/pages/HomePage'
import { LoginPage } from '@/components/pages/LoginPage'
import { SignupPage } from '@/components/pages/SignupPage'
import { TripDetailPage } from '@/components/pages/TripDetailPage'
import { CreateGroupPage } from '@/components/pages/CreateGroupPage'
import { BusinessPage } from '@/components/pages/BusinessPage'
import { ProfilePage } from '@/components/pages/ProfilePage'
import { AdminDashboard } from '@/components/admin/AdminDashboard'
import { AdminLoginPage } from '@/components/admin/AdminLoginPage'
import { ErrorBoundary } from '@/components/common/ErrorBoundary'
import { useAuth } from '@/hooks/useAuth'
import { apiService } from '@/services/api'
import { toast, Toaster } from 'sonner'
import type { Page } from '@/types'

function AppContent() {
  const [currentPage, setCurrentPage] = useState<Page>('landing')
  const [selectedTripId, setSelectedTripId] = useState<string | null>(null)
  const [backendConnected, setBackendConnected] = useState(false)
  const [adminAuthenticated, setAdminAuthenticated] = useState(false)
  const [isInitialized, setIsInitialized] = useState(false)
  const { user, loading } = useAuth()

  // Gérer les routes basées sur l'URL
  useEffect(() => {
    const path = window.location.pathname
    if (path === '/admin') {
      setCurrentPage('admin-login')
    }
  }, [])

  // Test de connexion backend au démarrage - optimisé
  useEffect(() => {
    const checkBackend = async () => {
      try {
        const health = await apiService.healthCheck()
        if (health.status === 'OK') {
          setBackendConnected(true)
          
          try {
            const initResult = await apiService.initDemoData()
            if (currentPage === 'landing') {
              // Pas de toast sur la landing page
            } else if (initResult.testUserAvailable) {
              toast.success('Application prête! Utilisez test@packandgo.com / test123', {
                duration: 4000
              })
            } else {
              toast.info('Application prête!', { duration: 3000 })
            }
          } catch (initError) {
            console.warn('Initialisation partielle:', initError)
            if (currentPage !== 'landing') {
              toast.info('Application prête!', { duration: 3000 })
            }
          }
        }
      } catch (error) {
        console.warn('Mode hors ligne:', error)
        setBackendConnected(false)
        if (currentPage !== 'landing') {
          toast.warning('Mode hors ligne', { duration: 3000 })
        }
      } finally {
        setIsInitialized(true)
      }
    }

    checkBackend()
  }, [currentPage])

  // Rediriger vers la page d'accueil connectée si l'utilisateur est déjà authentifié
  useEffect(() => {
    if (user && currentPage === 'landing') {
      setCurrentPage('home')
    }
  }, [user, currentPage])

  const navigateTo = (page: Page, tripId?: string) => {
    if (tripId) {
      setSelectedTripId(tripId)
    }
    setCurrentPage(page)
    
    // Mettre à jour l'URL pour la route admin
    if (page === 'admin-login' || page === 'admin') {
      window.history.pushState({}, '', '/admin')
    } else {
      window.history.pushState({}, '', '/')
    }
  }

  const handleTripSelect = (tripId: string) => {
    setSelectedTripId(tripId)
    setCurrentPage('trip-detail')
  }

  const handleAdminLogin = (success: boolean) => {
    if (success) {
      setAdminAuthenticated(true)
      setCurrentPage('admin')
      toast.success('Connexion admin réussie')
    } else {
      toast.error('Identifiants admin incorrects')
    }
  }

  const handleAdminLogout = () => {
    setAdminAuthenticated(false)
    setCurrentPage('landing')
    window.history.pushState({}, '', '/')
    toast.info('Déconnexion admin')
  }

  // Affichage pendant le chargement
  if (loading || !isInitialized) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <div className="text-xl text-gray-600">Chargement de Pack&Go...</div>
        </div>
      </div>
    )
  }

  // Navigation basée sur l'état d'authentification et la page
  const renderCurrentPage = () => {
    // Page de connexion admin
    if (currentPage === 'admin-login') {
      return (
        <AdminLoginPage 
          onLogin={handleAdminLogin}
          onBackToLanding={() => navigateTo('landing')}
        />
      )
    }

    // Dashboard admin - nécessite une authentification admin
    if (currentPage === 'admin') {
      if (!adminAuthenticated) {
        return (
          <AdminLoginPage 
            onLogin={handleAdminLogin}
            onBackToLanding={() => navigateTo('landing')}
          />
        )
      }
      return (
        <AdminDashboard 
          onNavigate={navigateTo}
          onLogout={handleAdminLogout}
        />
      )
    }

    // Landing page - accessible à tous
    if (currentPage === 'landing') {
      return (
        <LandingPage 
          onNavigate={(page) => {
            if (page === 'home') {
              navigateTo(user ? 'home' : 'login')
            } else {
              navigateTo(page)
            }
          }}
        />
      )
    }

    // Pages publiques (pas besoin d'être connecté)
    if (currentPage === 'login') {
      return (
        <LoginPage 
          onLogin={() => navigateTo('home')} 
          onSwitchToSignup={() => navigateTo('signup')}
          onBackToLanding={() => navigateTo('landing')}
        />
      )
    }

    if (currentPage === 'signup') {
      return (
        <SignupPage 
          onSignup={() => navigateTo('home')} 
          onSwitchToLogin={() => navigateTo('login')}
          onBackToLanding={() => navigateTo('landing')}
        />
      )
    }

    // Pages nécessitant une authentification utilisateur
    if (!user) {
      return (
        <LoginPage 
          onLogin={() => navigateTo('home')} 
          onSwitchToSignup={() => navigateTo('signup')}
          onBackToLanding={() => navigateTo('landing')}
        />
      )
    }

    switch (currentPage) {
      case 'home':
        return (
          <HomePage 
            onNavigate={navigateTo}
            onTripSelect={handleTripSelect}
            backendConnected={backendConnected}
          />
        )
      case 'trip-detail':
        return (
          <TripDetailPage 
            tripId={selectedTripId || ''}
            onBack={() => navigateTo('home')}
          />
        )
      case 'create-group':
        return (
          <CreateGroupPage 
            onBack={() => navigateTo('home')}
            onSuccess={() => {
              toast.success('Groupe créé avec succès!')
              navigateTo('home')
            }}
          />
        )
      case 'business':
        return <BusinessPage onNavigate={navigateTo} />
      case 'profile':
        return <ProfilePage onNavigate={navigateTo} />
      default:
        return (
          <HomePage 
            onNavigate={navigateTo}
            onTripSelect={handleTripSelect}
            backendConnected={backendConnected}
          />
        )
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {renderCurrentPage()}
      <Toaster position="top-right" />
    </div>
  )
}

export default function App() {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </ErrorBoundary>
  )
}