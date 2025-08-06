import React from 'react'
import { Plane } from 'lucide-react'
import { APP_CONFIG } from '@/utils/constants'

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <Plane className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold">{APP_CONFIG.name}</span>
            </div>
            <p className="text-gray-400 text-sm">
              {APP_CONFIG.description} qui révolutionne la façon de découvrir l'Algérie et le monde.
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
          <p>&copy; 2024 {APP_CONFIG.name}. Tous droits réservés. Version {APP_CONFIG.version}</p>
        </div>
      </div>
    </footer>
  )
}