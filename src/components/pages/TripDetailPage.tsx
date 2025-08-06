import React, { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { 
  ArrowLeft, 
  MapPin, 
  Calendar, 
  Users, 
  Star, 
  Clock,
  CreditCard,
  Shield,
  Check
} from 'lucide-react'
import { ImageWithFallback } from '@/components/common/ImageWithFallback'
import { apiService } from '@/services/api'
import { useAuth } from '@/hooks/useAuth'
import { toast } from 'sonner'
import { formatPrice } from '@/utils/helpers'
import type { Trip } from '@/types'

interface TripDetailPageProps {
  tripId: string
  onBack: () => void
}

export function TripDetailPage({ tripId, onBack }: TripDetailPageProps) {
  const { user } = useAuth()
  const [trip, setTrip] = useState<Trip | null>(null)
  const [loading, setLoading] = useState(true)
  const [bookingLoading, setBookingLoading] = useState(false)
  const [showBookingForm, setShowBookingForm] = useState(false)
  const [bookingData, setBookingData] = useState({
    participants: 1,
    paymentMethod: 'cash'
  })

  useEffect(() => {
    const loadTrip = async () => {
      if (!tripId) return
      
      setLoading(true)
      try {
        const tripData = await apiService.getTrip(tripId)
        setTrip(tripData)
      } catch (error) {
        console.error('Error loading trip:', error)
        toast.error('Erreur lors du chargement du voyage')
      } finally {
        setLoading(false)
      }
    }

    loadTrip()
  }, [tripId])

  const handleBooking = async () => {
    if (!user) {
      toast.error('Veuillez vous connecter pour réserver')
      return
    }

    if (!trip) return

    setBookingLoading(true)
    try {
      const totalPrice = trip.price * bookingData.participants
      
      await apiService.createBooking({
        tripId: trip.id,
        participants: bookingData.participants,
        totalPrice,
        paymentMethod: bookingData.paymentMethod,
        userId: user.id,
        status: 'pending'
      })

      toast.success('Réservation créée avec succès!')
      setShowBookingForm(false)
    } catch (error: any) {
      console.error('Booking error:', error)
      toast.error(error.message || 'Erreur lors de la réservation')
    } finally {
      setBookingLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <div className="text-xl text-gray-600">Chargement du voyage...</div>
        </div>
      </div>
    )
  }

  if (!trip) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-xl text-gray-600 mb-4">Voyage non trouvé</div>
          <Button onClick={onBack}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Retour
          </Button>
        </div>
      </div>
    )
  }

  const totalPrice = trip.price * bookingData.participants

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <Button
            variant="ghost"
            onClick={onBack}
            className="mb-4"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Retour
          </Button>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Contenu principal */}
          <div className="lg:col-span-2">
            {/* Image principale */}
            <div className="relative mb-6">
              <ImageWithFallback
                src={trip.image}
                alt={trip.title}
                className="w-full h-80 object-cover rounded-lg"
              />
              <div className="absolute top-4 right-4">
                <Badge className="bg-white text-gray-900">
                  {trip.category}
                </Badge>
              </div>
            </div>

            {/* Informations du voyage */}
            <Card className="mb-6">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-2xl mb-2">{trip.title}</CardTitle>
                    <div className="flex items-center text-gray-600 mb-2">
                      <MapPin className="w-4 h-4 mr-1" />
                      {trip.destination}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-3xl font-bold text-blue-600">
                      {formatPrice(trip.price)}
                    </div>
                    <div className="text-sm text-gray-600">par personne</div>
                  </div>
                </div>
              </CardHeader>

              <CardContent>
                <div className="grid md:grid-cols-3 gap-4 mb-6">
                  <div className="flex items-center">
                    <Calendar className="w-5 h-5 text-blue-500 mr-2" />
                    <div>
                      <div className="font-semibold">{trip.duration} jours</div>
                      <div className="text-sm text-gray-600">Durée</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center">
                    <Users className="w-5 h-5 text-green-500 mr-2" />
                    <div>
                      <div className="font-semibold">
                        {trip.participants?.length || 0}/{trip.maxParticipants}
                      </div>
                      <div className="text-sm text-gray-600">Participants</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center">
                    <Star className="w-5 h-5 text-yellow-500 mr-2" />
                    <div>
                      <div className="font-semibold">4.8/5</div>
                      <div className="text-sm text-gray-600">Évaluation</div>
                    </div>
                  </div>
                </div>

                <div className="border-t pt-4">
                  <h3 className="font-semibold mb-2">Description</h3>
                  <p className="text-gray-600 leading-relaxed">
                    {trip.description || 'Découvrez cette destination exceptionnelle avec un groupe de voyageurs passionnés. Une expérience inoubliable vous attend!'}
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Programme du voyage */}
            <Card>
              <CardHeader>
                <CardTitle>Programme du voyage</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-start">
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-3 mt-1">
                      <span className="text-blue-600 font-semibold">1</span>
                    </div>
                    <div>
                      <h4 className="font-semibold">Jour 1 - Arrivée</h4>
                      <p className="text-gray-600">Accueil et installation à l'hôtel, découverte du quartier</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-3 mt-1">
                      <span className="text-blue-600 font-semibold">2</span>
                    </div>
                    <div>
                      <h4 className="font-semibold">Jour 2 - Exploration</h4>
                      <p className="text-gray-600">Visite des sites principaux avec guide local</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-3 mt-1">
                      <span className="text-blue-600 font-semibold">3</span>
                    </div>
                    <div>
                      <h4 className="font-semibold">Jour 3 - Retour</h4>
                      <p className="text-gray-600">Derniers achats et départ</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar de réservation */}
          <div className="lg:col-span-1">
            <Card className="sticky top-4">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <CreditCard className="w-5 h-5 mr-2" />
                  Réservation
                </CardTitle>
              </CardHeader>

              <CardContent>
                {!showBookingForm ? (
                  <div className="space-y-4">
                    <div className="text-center py-4">
                      <div className="text-2xl font-bold text-blue-600 mb-2">
                        {formatPrice(trip.price)}
                      </div>
                      <div className="text-gray-600">par personne</div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center text-green-600">
                        <Check className="w-4 h-4 mr-2" />
                        <span className="text-sm">Annulation gratuite</span>
                      </div>
                      <div className="flex items-center text-green-600">
                        <Check className="w-4 h-4 mr-2" />
                        <span className="text-sm">Paiement sécurisé</span>
                      </div>
                      <div className="flex items-center text-green-600">
                        <Check className="w-4 h-4 mr-2" />
                        <span className="text-sm">Guide professionnel</span>
                      </div>
                    </div>

                    <Button 
                      className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
                      onClick={() => setShowBookingForm(true)}
                    >
                      Réserver maintenant
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="participants">Nombre de participants</Label>
                      <Input
                        id="participants"
                        type="number"
                        min="1"
                        max={trip.maxParticipants - (trip.participants?.length || 0)}
                        value={bookingData.participants}
                        onChange={(e) => setBookingData({
                          ...bookingData,
                          participants: parseInt(e.target.value) || 1
                        })}
                      />
                    </div>

                    <div>
                      <Label htmlFor="payment">Mode de paiement</Label>
                      <select
                        id="payment"
                        value={bookingData.paymentMethod}
                        onChange={(e) => setBookingData({
                          ...bookingData,
                          paymentMethod: e.target.value
                        })}
                        className="w-full p-2 border rounded-md"
                      >
                        <option value="cash">Espèces</option>
                        <option value="card">Carte bancaire</option>
                        <option value="transfer">Virement</option>
                      </select>
                    </div>

                    <div className="border-t pt-4">
                      <div className="flex justify-between items-center mb-2">
                        <span>Prix unitaire:</span>
                        <span>{formatPrice(trip.price)}</span>
                      </div>
                      <div className="flex justify-between items-center mb-2">
                        <span>Participants:</span>
                        <span>{bookingData.participants}</span>
                      </div>
                      <div className="flex justify-between items-center font-bold text-lg border-t pt-2">
                        <span>Total:</span>
                        <span className="text-blue-600">{formatPrice(totalPrice)}</span>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Button 
                        className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
                        onClick={handleBooking}
                        disabled={bookingLoading}
                      >
                        {bookingLoading ? 'Réservation...' : 'Confirmer la réservation'}
                      </Button>
                      
                      <Button 
                        variant="outline"
                        className="w-full"
                        onClick={() => setShowBookingForm(false)}
                      >
                        Annuler
                      </Button>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}