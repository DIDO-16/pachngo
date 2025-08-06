import React, { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  ArrowLeft, 
  User, 
  MapPin, 
  Calendar, 
  Users, 
  Star,
  Plane,
  Settings,
  Phone,
  Mail
} from 'lucide-react'
import { ImageWithFallback } from '@/components/common/ImageWithFallback'
import { useAuth } from '@/hooks/useAuth'
import { apiService } from '@/services/api'
import { toast } from 'sonner'
import type { UserProfile, Booking, Group } from '@/types'

interface ProfilePageProps {
  onNavigate: (page: string) => void
}

export function ProfilePage({ onNavigate }: ProfilePageProps) {
  const { user } = useAuth()
  const [profile, setProfile] = useState<UserProfile | null>(null)
  const [bookings, setBookings] = useState<Booking[]>([])
  const [groups, setGroups] = useState<Group[]>([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('profile')

  useEffect(() => {
    const loadProfileData = async () => {
      if (!user) return

      try {
        setLoading(true)
        const [profileData, bookingsData, groupsData] = await Promise.all([
          apiService.getUserProfile(user.id),
          apiService.getUserBookings(user.id),
          apiService.getUserGroups(user.id)
        ])

        setProfile(profileData)
        setBookings(bookingsData)
        setGroups(groupsData)
      } catch (error) {
        console.error('Erreur lors du chargement du profil:', error)
        toast.error('Erreur lors du chargement du profil')
      } finally {
        setLoading(false)
      }
    }

    loadProfileData()
  }, [user])

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Chargement du profil...</p>
        </div>
      </div>
    )
  }

  if (!profile) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600">Profil non trouvé</p>
          <Button onClick={() => onNavigate('home')} className="mt-4">
            Retour à l'accueil
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">

      <div className="max-w-6xl mx-auto px-4 py-8">
        <Button
          variant="ghost"
          onClick={() => onNavigate('home')}
          className="mb-6"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Retour
        </Button>

        {/* Profile Header */}
        <Card className="mb-8">
          <CardContent className="p-8">
            <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
              <div className="relative">
                <ImageWithFallback
                  src={profile.avatar}
                  alt={profile.name}
                  className="w-24 h-24 rounded-full object-cover"
                  fallback={
                    <div className="w-24 h-24 rounded-full bg-blue-100 flex items-center justify-center">
                      <User className="w-12 h-12 text-blue-600" />
                    </div>
                  }
                />
                <div className="absolute -bottom-2 -right-2 bg-white rounded-full p-1 shadow-lg">
                  <div className="flex items-center gap-1 px-2 py-1">
                    <Star className="w-3 h-3 text-yellow-500 fill-current" />
                    <span className="text-xs font-medium">{profile.rating}</span>
                  </div>
                </div>
              </div>

              <div className="flex-1">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div>
                    <h1 className="text-2xl font-bold text-gray-900 mb-2">
                      {profile.name}
                    </h1>
                    <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600">
                      <div className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        {profile.location}
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        Membre depuis {new Date(profile.joinDate).getFullYear()}
                      </div>
                      <div className="flex items-center gap-1">
                        <Users className="w-4 h-4" />
                        {profile.totalTrips} voyages
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                      <Settings className="w-4 h-4 mr-2" />
                      Modifier
                    </Button>
                  </div>
                </div>

                {profile.bio && (
                  <p className="mt-4 text-gray-700 leading-relaxed">
                    {profile.bio}
                  </p>
                )}

                <div className="flex flex-wrap gap-2 mt-4">
                  {profile.interests?.map((interest, index) => (
                    <Badge key={index} variant="secondary">
                      {interest}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="profile">Profil</TabsTrigger>
            <TabsTrigger value="bookings">Mes Réservations</TabsTrigger>
            <TabsTrigger value="groups">Mes Groupes</TabsTrigger>
          </TabsList>

          <TabsContent value="profile" className="mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Contact Info */}
              <Card>
                <CardHeader>
                  <CardTitle>Informations de contact</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center gap-3">
                    <Mail className="w-5 h-5 text-gray-400" />
                    <span>{profile.email}</span>
                  </div>
                  {profile.phone && (
                    <div className="flex items-center gap-3">
                      <Phone className="w-5 h-5 text-gray-400" />
                      <span>{profile.phone}</span>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Travel Stats */}
              <Card>
                <CardHeader>
                  <CardTitle>Statistiques de voyage</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-blue-600">
                        {profile.totalTrips}
                      </div>
                      <div className="text-sm text-gray-600">Voyages</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-green-600">
                        {profile.countriesVisited}
                      </div>
                      <div className="text-sm text-gray-600">Pays visités</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-purple-600">
                        {profile.groupsJoined}
                      </div>
                      <div className="text-sm text-gray-600">Groupes rejoints</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-yellow-600">
                        {profile.rating}
                      </div>
                      <div className="text-sm text-gray-600">Note moyenne</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="bookings" className="mt-6">
            <div className="space-y-4">
              {bookings.length === 0 ? (
                <Card>
                  <CardContent className="p-8 text-center">
                    <Plane className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 mb-2">
                      Aucune réservation
                    </h3>
                    <p className="text-gray-600 mb-4">
                      Vous n'avez pas encore effectué de réservation.
                    </p>
                    <Button onClick={() => onNavigate('search')}>
                      Rechercher des voyages
                    </Button>
                  </CardContent>
                </Card>
              ) : (
                bookings.map((booking) => (
                  <Card key={booking.id}>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="font-semibold text-lg">
                            {booking.destination}
                          </h3>
                          <p className="text-gray-600">
                            {new Date(booking.startDate).toLocaleDateString()} - 
                            {new Date(booking.endDate).toLocaleDateString()}
                          </p>
                        </div>
                        <Badge 
                          variant={
                            booking.status === 'confirmed' ? 'default' :
                            booking.status === 'pending' ? 'secondary' : 'destructive'
                          }
                        >
                          {booking.status === 'confirmed' ? 'Confirmé' :
                           booking.status === 'pending' ? 'En attente' : 'Annulé'}
                        </Badge>
                      </div>
                    </CardContent>
                  </Card>
                ))
              )}
            </div>
          </TabsContent>

          <TabsContent value="groups" className="mt-6">
            <div className="space-y-4">
              {groups.length === 0 ? (
                <Card>
                  <CardContent className="p-8 text-center">
                    <Users className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 mb-2">
                      Aucun groupe
                    </h3>
                    <p className="text-gray-600 mb-4">
                      Vous n'avez pas encore rejoint de groupe de voyage.
                    </p>
                    <Button onClick={() => onNavigate('groups')}>
                      Découvrir les groupes
                    </Button>
                  </CardContent>
                </Card>
              ) : (
                groups.map((group) => (
                  <Card key={group.id}>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="font-semibold text-lg">
                            {group.name}
                          </h3>
                          <p className="text-gray-600">
                            {group.memberCount} membres • {group.destination}
                          </p>
                        </div>
                        <Badge variant="outline">
                          {group.role === 'admin' ? 'Administrateur' : 'Membre'}
                        </Badge>
                      </div>
                    </CardContent>
                  </Card>
                ))
              )}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}