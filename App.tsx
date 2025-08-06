import React, { useState, useEffect } from 'react'
import { AuthProvider } from './components/AuthProvider'
import { LandingPage } from './components/LandingPage'
import { HomePage } from './components/HomePage'
import { LoginPage } from './components/LoginPage'
import { SignupPage } from './components/SignupPage'
import { TripDetailPage } from './components/TripDetailPage'
import { CreateGroupPage } from './components/CreateGroupPage'
import { BusinessPage } from './components/BusinessPage'
import { ProfilePage } from './components/ProfilePage'
import { AdminDashboard } from './components/AdminDashboard'
import { AdminLoginPage } from './components/AdminLoginPage'
import { useAuth } from './hooks/useAuth'
import { apiService } from './services/api'
import { toast, Toaster } from 'sonner'

type Page = 'landing' | 'home' | 'login' | 'signup' | 'trip-detail' | 'create-group' | 'business' | 'profile' | 'admin' | 'admin-login'

function AppContent() {
  const [currentPage, setCurrentPage] = useState<Page>('landing')
  const [selectedTripId, setSelectedTripId] = useState<string | null>(null)
  const [backendConnected, setBackendConnected] = useState(false)
  const [adminAuthenticated, setAdminAuthenticated] = useState(false)
  const { user, loading } = useAuth()

  // Gérer les routes basées sur l'URL
  useEffect(() => {
    const path = window.location.pathname
    if (path === '/admin') {
      setCurrentPage('admin-login')
    }
  }, [])

  // Test de connexion backend au démarrage
  useEffect(() => {
    const checkBackend = async () => {
      try {
        const health = await apiService.healthCheck()
        if (health.status === 'OK') {
          setBackendConnected(true)
          console.log('Backend connecté')
          
          try {
            // Initialiser les données de démonstration avec les nouvelles offres internationales
            const initResult = await apiService.initDemoData()
            console.log('Données initialisées:', initResult)
            
            // Ne pas afficher de toast sur la landing page pour éviter la distraction
            if (currentPage !== 'landing') {
              if (initResult.testUserAvailable) {
                toast.success('Application prête! Utilisez test@packandgo.com / test123 pour vous connecter', {
                  duration: 6000
                })
              } else {
                toast.info('Application prête! Créez un compte pour commencer à utiliser Pack&Go', {
                  duration: 4000
                })
              }
            }
          } catch (initError) {
            console.error('Erreur lors de l\'initialisation:', initError)
            if (currentPage !== 'landing') {
              toast.info('Application prête! Vous pouvez créer un compte pour commencer.', {
                duration: 4000
              })
            }
          }
        }
      } catch (error) {
        console.error('Erreur de connexion backend:', error)
        if (currentPage !== 'landing') {
          toast.warning('Mode hors ligne. Certaines fonctionnalités peuvent être limitées.', {
            duration: 4000
          })
        }
        setBackendConnected(false)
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

  // Affichage pendant le chargement de l'authentification
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-2xl text-gray-600">Chargement...</div>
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
              // Si l'utilisateur veut aller à l'accueil mais n'est pas connecté, rediriger vers login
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
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  )
}