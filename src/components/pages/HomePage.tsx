import React, { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  Search, 
  MapPin, 
  Calendar, 
  Users, 
  Star, 
  Plane, 
  Heart,
  Shield,
  Building2,
  LogOut,
  Globe,
  Filter,
  Award
} from 'lucide-react'
import { ImageWithFallback } from '@/components/common/ImageWithFallback'
import { useAuth } from '@/hooks/useAuth'
import { apiService } from '@/services/api'
import { toast } from 'sonner'
import { getCountryFlag, getContinentFromDestination, formatPrice } from '@/utils/helpers'
import type { Trip } from '@/types'

interface HomePageProps {
  onNavigate: (page: string, tripId?: string) => void
  onTripSelect: (tripId: string) => void
  backendConnected: boolean
}

export function HomePage({ onNavigate, onTripSelect, backendConnected }: HomePageProps) {
  const { user, signOut } = useAuth()
  const [searchQuery, setSearchQuery] = useState('')
  const [trips, setTrips] = useState<Trip[]>([])
  const [loading, setLoading] = useState(false)
  const [selectedContinent, setSelectedContinent] = useState('all')

  // Charger les voyages depuis le backend
  useEffect(() => {
    const loadTrips = async () => {
      if (!backendConnected) return
      
      setLoading(true)
      try {
        const tripsData = await apiService.getTrips()
        setTrips(tripsData || [])
      } catch (error) {
        console.error('Error loading trips:', error)
        toast.error('Erreur lors du chargement des voyages')
      } finally {
        setLoading(false)
      }
    }

    loadTrips()
  }, [backendConnected])

  const features = [
    {
      icon: <Globe className="w-6 h-6" />,
      title: "Destinations internationales",
      description: "Europe, Asie, Amérique - Explorez le monde entier avec nos groupes"
    },
    {
      icon: <Award className="w-6 h-6" />,
      title: "Économies garanties",
      description: "35-45% d'économies sur tous vos voyages grâce au voyage groupé"
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: "Paiements sécurisés",
      description: "Transactions protégées et remboursement garanti"
    }
  ]

  const filteredTrips = trips.filter(trip => {
    const continent = getContinentFromDestination(trip.destination, trip.type)
    
    if (selectedContinent === 'all') return true
    if (selectedContinent === 'national') return trip.type === 'national'
    if (selectedContinent === 'international') return trip.type === 'international'
    
    return continent === selectedContinent
  })

  const continentCounts = {
    all: trips.length,
    national: trips.filter(t => t.type === 'national').length,
    international: trips.filter(t => t.type === 'international').length,
    Europe: trips.filter(t => getContinentFromDestination(t.destination, t.type) === 'Europe').length,
    Asie: trips.filter(t => getContinentFromDestination(t.destination, t.type) === 'Asie').length,
    Amérique: trips.filter(t => getContinentFromDestination(t.destination, t.type) === 'Amérique').length
  }

  const handleSearch = () => {
    if (searchQuery.trim()) {
      toast.info('Recherche disponible dans la version complète')
    }
  }

  const handleSignOut = async () => {
    try {
      await signOut()
      toast.success('Déconnexion réussie')
    } catch (error) {
      toast.error('Erreur lors de la déconnexion')
    }
  }

  return (
    <div className="min-h-screen">
      {/* Header Navigation */}
      <nav className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-blue-600">Pack&Go</h1>
              <Badge variant="outline" className="ml-3 text-green-600 border-green-200">
                🌍 International
              </Badge>
              {!backendConnected && (
                <Badge variant="destructive" className="ml-2">
                  Mode démo
                </Badge>
              )}
            </div>
            
            <div className="flex items-center space-x-4">
              {user && (
                <>
                  <span className="text-sm text-gray-600">
                    Bonjour, {user.user_metadata?.name || user.email}
                  </span>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => onNavigate('profile')}
                  >
                    Mon profil
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleSignOut}
                  >
                    <LogOut className="w-4 h-4 mr-2" />
                    Déconnexion
                  </Button>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-50 to-purple-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Explorez le monde,
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
                voyagez ensemble
              </span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              De l'Algérie à l'international : Europe, Asie, Amérique. 
              Rejoignez des groupes de voyage pour économiser 35-45% sur vos destinations de rêve.
            </p>
            
            {/* Search Bar */}
            <div className="max-w-2xl mx-auto mb-8">
              <div className="flex gap-2">
                <div className="flex-1 relative">
                  <Globe className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <Input
                    placeholder="Paris, Tokyo, New York... Où souhaitez-vous voyager ?"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 h-12 text-lg"
                    onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                  />
                </div>
                <Button 
                  onClick={handleSearch}
                  className="h-12 px-8 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
                >
                  <Search className="w-5 h-5 mr-2" />
                  Rechercher
                </Button>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                onClick={() => {
                  document.getElementById('trips-section')?.scrollIntoView({ behavior: 'smooth' })
                }}
                className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
              >
                <Globe className="w-5 h-5 mr-2" />
                Découvrir les destinations
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                onClick={() => onNavigate('create-group')}
              >
                <Users className="w-5 h-5 mr-2" />
                Créer un groupe
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Pourquoi choisir Pack&Go International ?
            </h2>
            <p className="text-xl text-gray-600">
              Votre passeport pour des voyages économiques et inoubliables
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center p-6">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4 text-white">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Trips Section */}
      <section id="trips-section" className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">
                Nos destinations mondiales
              </h2>
              <p className="text-gray-600">
                {trips.length} voyages disponibles • Économisez jusqu'à 45%
              </p>
            </div>
            <Button 
              variant="outline"
              onClick={() => toast.info('Filtres avancés disponibles prochainement')}
            >
              <Filter className="w-4 h-4 mr-2" />
              Filtres
            </Button>
          </div>

          {/* Tabs pour filtrer par continent */}
          <Tabs value={selectedContinent} onValueChange={setSelectedContinent} className="mb-8">
            <TabsList className="grid w-full grid-cols-6">
              <TabsTrigger value="all">
                🌍 Tout ({continentCounts.all})
              </TabsTrigger>
              <TabsTrigger value="national">
                🇩🇿 National ({continentCounts.national})
              </TabsTrigger>
              <TabsTrigger value="Europe">
                🇪🇺 Europe ({continentCounts.Europe})
              </TabsTrigger>
              <TabsTrigger value="Asie">
                🌏 Asie ({continentCounts.Asie})
              </TabsTrigger>
              <TabsTrigger value="Amérique">
                🌎 Amérique ({continentCounts.Amérique})
              </TabsTrigger>
              <TabsTrigger value="international">
                ✈️ International ({continentCounts.international})
              </TabsTrigger>
            </TabsList>
          </Tabs>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {loading ? (
              <div className="col-span-full text-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
                <div className="text-gray-500">Chargement des destinations mondiales...</div>
              </div>
            ) : filteredTrips.length === 0 ? (
              <div className="col-span-full text-center py-8">
                <div className="text-gray-500">
                  {selectedContinent === 'all' 
                    ? 'Aucun voyage disponible pour le moment' 
                    : `Aucun voyage disponible pour ${selectedContinent}`
                  }
                </div>
              </div>
            ) : (
              filteredTrips.map((trip) => (
                <Card 
                  key={trip.id} 
                  className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer group"
                  onClick={() => onTripSelect(trip.id)}
                >
                  <div className="relative">
                    <ImageWithFallback
                      src={trip.image}
                      alt={trip.title}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-3 right-3 flex gap-2">
                      <Badge className={trip.type === 'international' ? 'bg-blue-500 text-white' : 'bg-green-500 text-white'}>
                        {trip.type === 'international' ? '🌍 International' : '🏠 National'}
                      </Badge>
                    </div>
                    <div className="absolute top-3 left-3 flex gap-2">
                      <span className="text-2xl">{getCountryFlag(trip.destination)}</span>
                      <Button size="sm" variant="ghost" className="h-8 w-8 p-0 bg-white/80 hover:bg-white">
                        <Heart className="w-4 h-4" />
                      </Button>
                    </div>
                    {trip.savings && (
                      <div className="absolute bottom-3 left-3">
                        <Badge className="bg-red-500 text-white">
                          -{trip.savings} économie
                        </Badge>
                      </div>
                    )}
                  </div>
                  
                  <CardContent className="p-4">
                    <CardTitle className="mb-2 group-hover:text-blue-600 transition-colors">
                      {trip.title}
                    </CardTitle>
                    
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center text-sm text-gray-600">
                        <Calendar className="w-4 h-4 mr-1" />
                        {trip.duration} jours
                      </div>
                      <div className="flex items-center text-sm text-gray-600">
                        <Users className="w-4 h-4 mr-1" />
                        {trip.participants?.length || 0}/{trip.maxParticipants}
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center">
                        <Star className="w-4 h-4 text-yellow-400 mr-1" />
                        <span className="text-sm">4.8</span>
                        <Badge variant="outline" className="ml-2 text-xs">
                          {trip.category}
                        </Badge>
                      </div>
                      <div className="text-right">
                        {trip.originalPrice && (
                          <div className="text-sm text-gray-500 line-through">
                            {formatPrice(trip.originalPrice)}
                          </div>
                        )}
                        <div className="text-lg font-bold text-blue-600">
                          {formatPrice(trip.price)}
                        </div>
                      </div>
                    </div>
                    
                    <div className="text-sm text-gray-600 flex items-center">
                      <MapPin className="w-4 h-4 mr-1 flex-shrink-0" />
                      {trip.destination}
                    </div>

                    {trip.type === 'international' && (
                      <div className="mt-2 flex items-center justify-between">
                        <Badge variant="outline" className="text-xs text-blue-600">
                          <Award className="w-3 h-3 mr-1" />
                          Voyage groupé
                        </Badge>
                        {trip.savings && (
                          <span className="text-xs text-green-600 font-medium">
                            Économisez {trip.savings}
                          </span>
                        )}
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-blue-500 to-purple-600 text-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-4">
            Prêt pour votre prochaine aventure internationale ?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Rejoignez notre communauté de voyageurs et découvrez le monde à prix réduit
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              variant="secondary"
              onClick={() => onNavigate('signup')}
            >
              Commencer mon aventure
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              className="text-white border-white hover:bg-white hover:text-blue-600"
              onClick={() => onNavigate('business')}
            >
              <Building2 className="w-5 h-5 mr-2" />
              Voyages d'affaires
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}