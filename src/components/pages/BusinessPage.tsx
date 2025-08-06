import React from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  ArrowLeft, 
  Building2, 
  Users, 
  Calendar, 
  BarChart3, 
  Target,
  Shield,
  Headphones
} from 'lucide-react'

export default function ServicesPage({ onNavigate }) {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-blue-600 to-purple-700 text-white">
        <div className="max-w-7xl mx-auto px-4 py-16">
          <Button
            variant="ghost"
            onClick={() => onNavigate('home')}
            className="mb-8 text-white hover:bg-white/10"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Retour
          </Button>
          
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Nos Services
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto">
              Des solutions complètes pour accompagner votre croissance et optimiser vos performances
            </p>
          </div>
        </div>
      </div>

      {/* Services Grid */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Conseil Stratégique */}
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <Target className="w-6 h-6 text-blue-600" />
              </div>
              <CardTitle className="text-xl">Conseil Stratégique</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 mb-4">
                Accompagnement dans la définition et la mise en œuvre de votre stratégie d'entreprise.
              </p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• Analyse de marché et positionnement</li>
                <li>• Planification stratégique</li>
                <li>• Optimisation des processus</li>
                <li>• Gestion du changement</li>
              </ul>
              <Badge className="mt-4">Stratégie</Badge>
            </CardContent>
          </Card>

          {/* Développement Commercial */}
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                <BarChart3 className="w-6 h-6 text-green-600" />
              </div>
              <CardTitle className="text-xl">Développement Commercial</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 mb-4">
                Boostez vos ventes avec nos stratégies commerciales personnalisées.
              </p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• Prospection et génération de leads</li>
                <li>• Formation équipes commerciales</li>
                <li>• Optimisation du tunnel de vente</li>
                <li>• Analyse des performances</li>
              </ul>
              <Badge className="mt-4" variant="secondary">Commercial</Badge>
            </CardContent>
          </Card>

          {/* Gestion de Projet */}
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                <Calendar className="w-6 h-6 text-purple-600" />
              </div>
              <CardTitle className="text-xl">Gestion de Projet</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 mb-4">
                Pilotage et coordination de vos projets les plus complexes.
              </p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• Planification et suivi de projet</li>
                <li>• Coordination des équipes</li>
                <li>• Gestion des risques</li>
                <li>• Reporting et communication</li>
              </ul>
              <Badge className="mt-4" variant="outline">Projet</Badge>
            </CardContent>
          </Card>

          {/* Ressources Humaines */}
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4">
                <Users className="w-6 h-6 text-orange-600" />
              </div>
              <CardTitle className="text-xl">Ressources Humaines</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 mb-4">
                Optimisez la gestion de vos talents et développez votre capital humain.
              </p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• Recrutement et sélection</li>
                <li>• Formation et développement</li>
                <li>• Évaluation des performances</li>
                <li>• Politique RH et bien-être</li>
              </ul>
              <Badge className="mt-4" variant="secondary">RH</Badge>
            </CardContent>
          </Card>

          {/* Transformation Digitale */}
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mb-4">
                <Building2 className="w-6 h-6 text-indigo-600" />
              </div>
              <CardTitle className="text-xl">Transformation Digitale</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 mb-4">
                Accompagnement dans votre transition vers le numérique.
              </p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• Audit digital et roadmap</li>
                <li>• Mise en place d'outils</li>
                <li>• Formation aux nouvelles technologies</li>
                <li>• Optimisation des processus digitaux</li>
              </ul>
              <Badge className="mt-4">Digital</Badge>
            </CardContent>
          </Card>

          {/* Support et Maintenance */}
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mb-4">
                <Headphones className="w-6 h-6 text-red-600" />
              </div>
              <CardTitle className="text-xl">Support et Maintenance</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 mb-4">
                Un support continu pour assurer la pérennité de vos solutions.
              </p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• Support technique 24/7</li>
                <li>• Maintenance préventive</li>
                <li>• Mises à jour et évolutions</li>
                <li>• Formation utilisateurs</li>
              </ul>
              <Badge className="mt-4" variant="outline">Support</Badge>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Process Section */}
      <div className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Notre Processus
            </h2>
            <p className="text-xl text-gray-600">
              Une approche structurée pour garantir votre succès
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-blue-600">1</span>
              </div>
              <h3 className="text-lg font-semibold mb-2">Analyse</h3>
              <p className="text-gray-600">Audit complet de votre situation actuelle et identification des opportunités</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-green-600">2</span>
              </div>
              <h3 className="text-lg font-semibold mb-2">Stratégie</h3>
              <p className="text-gray-600">Élaboration d'une stratégie personnalisée adaptée à vos objectifs</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-purple-600">3</span>
              </div>
              <h3 className="text-lg font-semibold mb-2">Mise en œuvre</h3>
              <p className="text-gray-600">Déploiement des solutions avec un accompagnement étape par étape</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-orange-600">4</span>
              </div>
              <h3 className="text-lg font-semibold mb-2">Suivi</h3>
              <p className="text-gray-600">Monitoring des résultats et optimisation continue des performances</p>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-700 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <Shield className="w-16 h-16 mx-auto mb-6 text-blue-200" />
          <h2 className="text-3xl font-bold mb-4">
            Prêt à transformer votre entreprise ?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Contactez-nous pour une consultation gratuite et découvrez comment nous pouvons vous aider à atteindre vos objectifs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="bg-white text-blue-600 hover:bg-blue-50"
              onClick={() => onNavigate('contact')}
            >
              Demander une consultation
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-white text-white hover:bg-white hover:text-blue-600"
              onClick={() => onNavigate('about')}
            >
              En savoir plus
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}