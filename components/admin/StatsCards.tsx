import React from 'react';
import { Card, CardContent } from '../ui/card';
import { Users, Plane, DollarSign, TrendingUp, Bell } from 'lucide-react';

interface StatsCardsProps {
  stats: {
    totalUsers: number;
    activeTrips: number;
    monthlyRevenue: number;
    tripRequests: number;
  };
}

export default function StatsCards({ stats }: StatsCardsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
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
            <Bell className="w-12 h-12 text-orange-600" />
          </div>
          <div className="flex items-center mt-2 text-sm">
            <span className="text-gray-500">Nécessite une action</span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}