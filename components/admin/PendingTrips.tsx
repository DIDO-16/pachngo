import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Check, X } from 'lucide-react';

interface Trip {
  id: number;
  title: string;
  organizer: string;
  participants: number;
  price: string;
  date: string;
  status: string;
}

interface PendingTripsProps {
  trips: Trip[];
  onApprove: (tripId: number) => void;
  onReject: (tripId: number) => void;
}

export default function PendingTrips({ trips, onApprove, onReject }: PendingTripsProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Voyages en attente d'approbation</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {trips.slice(0, 3).map((trip) => (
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
                <Button size="sm" onClick={() => onApprove(trip.id)}>
                  <Check className="w-4 h-4" />
                </Button>
                <Button size="sm" variant="outline" onClick={() => onReject(trip.id)}>
                  <X className="w-4 h-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}