import React from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Plane, Users, MapPin, DollarSign, Star, Shield, Clock, Globe } from 'lucide-react'
import type { Page } from '@/types'

interface LandingPageProps {
  onNavigate: (page: Page) => void
}

export function LandingPage({ onNavigate }: LandingPageProps) {
  const features = [
    {
      icon: <Globe className="w-6 h-6" />,
      title: "Destinations mondiales",
      description: "De l'Algérie à l'international : Europe, Asie, Amérique"
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Voyages en groupe",
      description: "Rencontrez des voyageurs partageant vos passions"
    },
    {
      icon: <DollarSign className="w-6 h-6" />,
      title: "Économies garanties",
      description: "Jusqu'à 45% d'économies sur vos voyages"
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: "Paiements sécurisés",
      description: "Transactions protégées et remboursement garanti"
    }
  ]

  const destinations = [
    {
      name: "Paris, France",
      image: "https://images.unsplash.com/photo-1431274172761-fca41d930114?w=400",
      price: "145 000 DA",
      originalPrice: "234 000 DA",
      savings: "38%",
      flag: "🇫🇷"
    },
    {
      name: "Tokyo, Japon",
      image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=400",
      price: "215 000 DA",
      originalPrice: "341 000 DA",
      savings: "37%",
      flag: "🇯🇵"
    },
    {
      name: "Rome, Italie",
      image: "https://images.unsplash.com/photo-1552832230-c0197047daf9?w=400",
      price: "128 000 DA",
      originalPrice: "197 000 DA",
      savings: "35%",
      flag: "🇮🇹"
    }
  ]

  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center mr-2">
                <Plane className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-900">Pack&Go</span>
              <Badge variant="outline" className="ml-3 text-green-600 border-green-200">
                🌍 International
              </Badge>
            </div>
            
            <div className="flex items-center space-x-4">
              <Button variant="ghost" onClick={() => onNavigate('login')}>
                Connexion
              </Button>
              <Button 
                onClick={() => onNavigate('signup')}
                className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
              >
                S'inscrire
              </Button>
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
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                onClick={() => onNavigate('home')}
                className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
              >
                <Globe className="w-5 h-5 mr-2" />
                Découvrir les destinations
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                onClick={() => onNavigate('signup')}
              >
                <Users className="w-5 h-5 mr-2" />
                Rejoindre la communauté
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
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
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

      {/* Popular Destinations */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Destinations populaires
            </h2>
            <p className="text-xl text-gray-600">
              Découvrez nos offres internationales les plus demandées
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {destinations.map((destination, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="relative">
                  <img
                    src={destination.image}
                    alt={destination.name}
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="text-2xl">{destination.flag}</span>
                  </div>
                  <div className="absolute top-3 right-3">
                    <Badge className="bg-red-500 text-white">
                      -{destination.savings} économie
                    </Badge>
                  </div>
                </div>
                
                <CardContent className="p-4">
                  <h3 className="font-semibold text-lg mb-2">{destination.name}</h3>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-sm text-gray-500 line-through">
                        {destination.originalPrice}
                      </div>
                      <div className="text-lg font-bold text-blue-600">
                        {destination.price}
                      </div>
                    </div>
                    <div className="flex items-center">
                      <Star className="w-4 h-4 text-yellow-400 mr-1" />
                      <span className="text-sm">4.8</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <div className="text-center mt-8">
            <Button 
              size="lg" 
              variant="outline"
              onClick={() => onNavigate('home')}
            >
              Voir toutes les destinations
            </Button>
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
              Voyages d'affaires
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                  <Plane className="w-5 h-5 text-white" />
                </div>
                <span className="font-bold">Pack&Go</span>
              </div>
              <p className="text-gray-400 text-sm">
                Plateforme de voyage collaborative qui révolutionne la façon de découvrir l'Algérie et le monde.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Voyageurs</h4>
              <div className="space-y-2 text-sm text-gray-400">
                <div>Trouver un voyage</div>
                <div>Créer un groupe</div>
                <div>Mon profil</div>
                <div>Destinations</div>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Entreprises</h4>
              <div className="space-y-2 text-sm text-gray-400">
                <div>Voyages d'affaires</div>
                <div>Team building</div>
                <div>Solutions corporate</div>
                <div>Devis personnalisé</div>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <div className="space-y-2 text-sm text-gray-400">
                <div>Centre d'aide</div>
                <div>Contact</div>
                <div>Conditions d'utilisation</div>
                <div>Politique de confidentialité</div>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400 text-sm">
            <p>&copy; 2024 Pack&Go. Tous droits réservés.</p>
            <div className="mt-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onNavigate('admin-login')}
                className="text-gray-500 hover:text-gray-300"
              >
                Administration
              </Button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}