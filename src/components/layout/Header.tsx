import React, { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu'
import { Badge } from '@/components/ui/badge'
import { 
  Menu, 
  X, 
  User, 
  Settings, 
  LogOut, 
  Building2,
  Users,
  Map,
  Globe
} from 'lucide-react'
import { useAuth } from '@/hooks/useAuth'
import { toast } from 'sonner'
import type { Page } from '@/types'

interface HeaderProps {
  onNavigate: (page: Page) => void
  currentPage: Page
  backendConnected: boolean
}

export function Header({ onNavigate, currentPage, backendConnected }: HeaderProps) {
  const { user, signOut } = useAuth()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const handleSignOut = async () => {
    try {
      await signOut()
      toast.success('Déconnexion réussie')
      onNavigate('landing')
    } catch (error) {
      toast.error('Erreur lors de la déconnexion')
    }
  }

  const handleLogoClick = () => {
    onNavigate(user ? 'home' : 'landing')
  }

  return (
    <header className="bg-white shadow-sm border-b sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div 
            className="flex items-center cursor-pointer" 
            onClick={handleLogoClick}
          >
            <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center mr-2">
              <Map className="w-5 h-5 text-white" />
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-xl font-bold text-gray-900">Pack&Go</span>
              <Badge variant="outline" className="text-green-600 border-green-200">
                <Globe className="w-3 h-3 mr-1" />
                International
              </Badge>
              {!backendConnected && (
                <Badge variant="destructive" className="text-xs">
                  Mode démo
                </Badge>
              )}
            </div>
          </div>

          {/* Desktop Navigation */}
          {user && (
            <nav className="hidden md:flex items-center space-x-8">
              <button 
                onClick={() => onNavigate('home')}
                className={`text-gray-700 hover:text-blue-600 transition-colors ${
                  currentPage === 'home' ? 'text-blue-600 font-medium' : ''
                }`}
              >
                Accueil
              </button>
              <button 
                onClick={() => onNavigate('create-group')}
                className={`text-gray-700 hover:text-blue-600 transition-colors ${
                  currentPage === 'create-group' ? 'text-blue-600 font-medium' : ''
                }`}
              >
                Créer un groupe
              </button>
              <button 
                onClick={() => onNavigate('business')}
                className={`text-gray-700 hover:text-blue-600 transition-colors ${
                  currentPage === 'business' ? 'text-blue-600 font-medium' : ''
                }`}
              >
                Entreprises
              </button>
            </nav>
          )}

          {/* User Actions */}
          <div className="flex items-center space-x-4">
            {user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="relative h-10 w-10 rounded-full">
                    <Avatar className="h-10 w-10">
                      <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.email}`} alt={user.user_metadata?.name || user.email} />
                      <AvatarFallback>
                        {user.user_metadata?.name?.charAt(0) || user.email.charAt(0).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56" align="end">
                  <DropdownMenuItem onClick={() => onNavigate('profile')}>
                    <User className="mr-2 h-4 w-4" />
                    Mon profil
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => toast.info('Paramètres disponibles prochainement')}>
                    <Settings className="mr-2 h-4 w-4" />
                    Paramètres
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={handleSignOut}>
                    <LogOut className="mr-2 h-4 w-4" />
                    Se déconnecter
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <div className="flex items-center space-x-2">
                <Button 
                  variant="ghost" 
                  onClick={() => onNavigate('login')}
                >
                  Connexion
                </Button>
                <Button 
                  onClick={() => onNavigate('signup')}
                  className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
                >
                  S'inscrire
                </Button>
              </div>
            )}

            {/* Mobile menu button */}
            <Button
              variant="ghost"
              className="md:hidden"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && user && (
          <div className="md:hidden border-t bg-white">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <button 
                onClick={() => {
                  onNavigate('home')
                  setIsMobileMenuOpen(false)
                }}
                className="block px-3 py-2 text-gray-700 hover:text-blue-600 w-full text-left"
              >
                Accueil
              </button>
              <button 
                onClick={() => {
                  onNavigate('create-group')
                  setIsMobileMenuOpen(false)
                }}
                className="block px-3 py-2 text-gray-700 hover:text-blue-600 w-full text-left"
              >
                Créer un groupe
              </button>
              <button 
                onClick={() => {
                  onNavigate('business')
                  setIsMobileMenuOpen(false)
                }}
                className="block px-3 py-2 text-gray-700 hover:text-blue-600 w-full text-left"
              >
                Entreprises
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}