import React, { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  Users, 
  MapPin, 
  TrendingUp, 
  Calendar, 
  DollarSign, 
  Plane,
  Activity,
  BarChart3,
  Eye,
  UserCheck,
  Globe,
  ArrowLeft,
  LogOut,
  Shield
} from 'lucide-react'
import { toast } from 'sonner'
import { apiService } from '@/services/api'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts'
import type { Page } from '@/types'

interface AdminDashboardProps {
  onNavigate: (page: Page) => void
  onLogout?: () => void
}

export function AdminDashboard({ onNavigate, onLogout }: AdminDashboardProps) {
  const [stats, setStats] = useState({
    totalUsers: 1250,
    activeTrips: 45,
    monthlyRevenue: 28500,
    tripRequests: 12
  })
  const [loading, setLoading] = useState(false)

  // Données pour les graphiques
  const monthlyData = [
    { month: 'Jan', users: 120, revenue: 15000, trips: 25 },
    { month: 'Fév', users: 180, revenue: 22000, trips: 32 },
    { month: 'Mar', users: 250, revenue: 28500, trips: 45 },
    { month: 'Avr', users: 320, revenue: 35000, trips: 58 },
    { month: 'Mai', users: 420, revenue: 42000, trips: 72 },
    { month: 'Jun', users: 520, revenue: 48000, trips: 85 }
  ]

  const categoryData = [
    { name: 'Culture', value: 35, color: '#3B82F6' },
    { name: 'Aventure', value: 25, color: '#10B981' },
    { name: 'Shopping', value: 20, color: '#F59E0B' },
    { name: 'Détente', value: 15, color: '#EF4444' },
    { name: 'Affaires', value: 5, color: '#8B5CF6' }
  ]

  const pendingTrips = [
    {
      id: 1,
      title: "Alger - Tokyo",
      organizer: "Karim Benali",
      participants: 8,
      price: "1200€",
      date: "15 Avril 2024",
      status: "pending"
    },
    {
      id: 2,
      title: "Oran - Londres",
      organizer: "Sarah Mansouri",
      participants: 12,
      price: "680€",
      date: "22 Avril 2024",
      status: "pending"
    },
    {
      id: 3,
      title: "Constantine - Rome",
      organizer: "Ahmed Kouti",
      participants: 15,
      price: "450€",
      date: "28 Avril 2024",
      status: "pending"
    }
  ]

  const recentUsers = [
    {
      id: 1,
      name: "Leila Benaissa",
      email: "leila@email.com",
      joinDate: "Aujourd'hui",
      trips: 0,
      status: "active"
    },
    {
      id: 2,
      name: "Youcef Khalil",
      email: "youcef@email.com",
      joinDate: "Hier",
      trips: 2,
      status: "active"
    },
    {
      id: 3,
      name: "Fatima Belkacem",
      email: "fatima@email.com",
      joinDate: "Il y a 2 jours",
      trips: 1,
      status: "active"
    }
  ]

  useEffect(() => {
    const loadStats = async () => {
      setLoading(true)
      try {
        const adminStats = await apiService.getAdminStats()
        setStats(adminStats)
      } catch (error) {
        console.error('Error loading admin stats:', error)
        // Utiliser les données par défaut en cas d'erreur
      } finally {
        setLoading(false)
      }
    }

    loadStats()
  }, [])

  const handleApproveTrip = (tripId: number) => {
    toast.success(`Voyage ${tripId} approuvé`)
  }

  const handleRejectTrip = (tripId: number) => {
    toast.error(`Voyage ${tripId} rejeté`)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Shield className="w-8 h-8 text-blue-600 mr-3" />
              <div>
                <h1 className="text-xl font-bold text-gray-900">Pack&Go Admin</h1>
                <p className="text-sm text-gray-600">Tableau de bord administrateur</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <Button
                variant="outline"
                onClick={() => onNavigate('landing')}
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Retour au site
              </Button>
              <Button
                variant="outline"
                onClick={onLogout}
              >
                <LogOut className="w-4 h-4 mr-2" />
                Déconnexion
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Utilisateurs totaux</p>
                  <p className="text-3xl font-bold text-blue-600">{stats.totalUsers}</p>
                </div>
                <Users className="w-12 h-12 text-blue-600" />
              </div>
              <div className="flex items-center mt-2 text-sm">
                <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
                <span className="text-green-500">+12%</span>
                <span className="text-gray-500 ml-1">ce mois</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Voyages actifs</p>
                  <p className="text-3xl font-bold text-green-600">{stats.activeTrips}</p>
                </div>
                <Plane className="w-12 h-12 text-green-600" />
              </div>
              <div className="flex items-center mt-2 text-sm">
                <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
                <span className="text-green-500">+8%</span>
                <span className="text-gray-500 ml-1">ce mois</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Revenus mensuels</p>
                  <p className="text-3xl font-bold text-purple-600">{stats.monthlyRevenue}€</p>
                </div>
                <DollarSign className="w-12 h-12 text-purple-600" />
              </div>
              <div className="flex items-center mt-2 text-sm">
                <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
                <span className="text-green-500">+15%</span>
                <span className="text-gray-500 ml-1">ce mois</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Demandes en attente</p>
                  <p className="text-3xl font-bold text-orange-600">{stats.tripRequests}</p>
                </div>
                <Activity className="w-12 h-12 text-orange-600" />
              </div>
              <div className="flex items-center mt-2 text-sm">
                <span className="text-gray-500">Nécessite une action</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList>
            <TabsTrigger value="overview">Vue d'ensemble</TabsTrigger>
            <TabsTrigger value="trips">Voyages</TabsTrigger>
            <TabsTrigger value="users">Utilisateurs</TabsTrigger>
            <TabsTrigger value="analytics">Analyses</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid lg:grid-cols-2 gap-6">
              {/* Graphique mensuel */}
              <Card>
                <CardHeader>
                  <CardTitle>Évolution mensuelle</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={monthlyData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip />
                      <Line type="monotone" dataKey="users" stroke="#3B82F6" strokeWidth={2} />
                      <Line type="monotone" dataKey="trips" stroke="#10B981" strokeWidth={2} />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Répartition par catégorie */}
              <Card>
                <CardHeader>
                  <CardTitle>Répartition par catégorie</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={categoryData}
                        cx="50%"
                        cy="50%"
                        outerRadius={100}
                        fill="#8884d8"
                        dataKey="value"
                        label={({ name, value }) => `${name}: ${value}%`}
                      >
                        {categoryData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="trips" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Voyages en attente d'approbation</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {pendingTrips.map((trip) => (
                    <div key={trip.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div>
                        <h4 className="font-medium">{trip.title}</h4>
                        <p className="text-sm text-gray-600">Par {trip.organizer}</p>
                        <div className="flex items-center space-x-4 text-xs text-gray-500 mt-1">
                          <span>{trip.participants} participants</span>
                          <span>{trip.price}</span>
                          <span>{trip.date}</span>
                        </div>
                      </div>
                      <div className="flex space-x-2">
                        <Button size="sm" onClick={() => handleApproveTrip(trip.id)}>
                          Approuver
                        </Button>
                        <Button size="sm" variant="outline" onClick={() => handleRejectTrip(trip.id)}>
                          Rejeter
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="users" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Nouveaux utilisateurs</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentUsers.map((user) => (
                    <div key={user.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div>
                        <h4 className="font-medium">{user.name}</h4>
                        <p className="text-sm text-gray-600">{user.email}</p>
                        <div className="flex items-center space-x-4 text-xs text-gray-500 mt-1">
                          <span>Inscrit {user.joinDate}</span>
                          <span>{user.trips} voyages</span>
                        </div>
                      </div>
                      <Badge variant={user.status === 'active' ? 'default' : 'secondary'}>
                        {user.status === 'active' ? 'Actif' : 'Inactif'}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Revenus mensuels</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={400}>
                  <BarChart data={monthlyData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="revenue" fill="#8884d8" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}