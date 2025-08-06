import React, { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { ArrowLeft, Users, MapPin, Tag } from 'lucide-react'
import { useAuth } from '@/hooks/useAuth'
import { apiService } from '@/services/api'
import { toast } from 'sonner'
import { TRIP_CATEGORIES } from '@/utils/constants'

interface CreateGroupPageProps {
  onBack: () => void
  onSuccess: () => void
}

export function CreateGroupPage({ onBack, onSuccess }: CreateGroupPageProps) {
  const { user } = useAuth()
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    category: '',
    location: '',
    maxMembers: 20,
    isPrivate: false
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!user) {
      toast.error('Vous devez être connecté pour créer un groupe')
      return
    }

    if (!formData.name || !formData.description || !formData.category) {
      toast.error('Veuillez remplir tous les champs obligatoires')
      return
    }

    setLoading(true)
    try {
      await apiService.createGroup({
        ...formData,
        memberCount: 1,
        members: [user.id],
        status: 'open',
        createdBy: user.id,
        createdAt: new Date().toISOString()
      })

      toast.success('Groupe créé avec succès!')
      onSuccess()
    } catch (error: any) {
      console.error('Create group error:', error)
      toast.error(error.message || 'Erreur lors de la création du groupe')
    } finally {
      setLoading(false)
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target
    setFormData({
      ...formData,
      [name]: type === 'number' ? parseInt(value) || 0 : value
    })
  }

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
          <h1 className="text-3xl font-bold text-gray-900">Créer un groupe</h1>
          <p className="text-gray-600 mt-2">
            Rassemblez des voyageurs partageant vos centres d'intérêt
          </p>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-8">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Users className="w-5 h-5 mr-2" />
              Informations du groupe
            </CardTitle>
          </CardHeader>

          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Nom du groupe */}
              <div className="space-y-2">
                <Label htmlFor="name">Nom du groupe *</Label>
                <Input
                  id="name"
                  name="name"
                  placeholder="Ex: Explorateurs d'Alger"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                />
              </div>

              {/* Description */}
              <div className="space-y-2">
                <Label htmlFor="description">Description *</Label>
                <Textarea
                  id="description"
                  name="description"
                  placeholder="Décrivez votre groupe, vos objectifs et le type de voyages que vous souhaitez organiser..."
                  value={formData.description}
                  onChange={handleInputChange}
                  className="h-32"
                  required
                />
              </div>

              {/* Catégorie */}
              <div className="space-y-2">
                <Label htmlFor="category">Catégorie *</Label>
                <Select 
                  value={formData.category} 
                  onValueChange={(value) => setFormData({ ...formData, category: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Choisir une catégorie" />
                  </SelectTrigger>
                  <SelectContent>
                    {TRIP_CATEGORIES.map((category) => (
                      <SelectItem key={category} value={category}>
                        <div className="flex items-center">
                          <Tag className="w-4 h-4 mr-2" />
                          {category}
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Localisation */}
              <div className="space-y-2">
                <Label htmlFor="location">Localisation principale</Label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <Input
                    id="location"
                    name="location"
                    placeholder="Ex: Alger, Algérie"
                    value={formData.location}
                    onChange={handleInputChange}
                    className="pl-10"
                  />
                </div>
              </div>

              {/* Nombre maximum de membres */}
              <div className="space-y-2">
                <Label htmlFor="maxMembers">Nombre maximum de membres</Label>
                <Input
                  id="maxMembers"
                  name="maxMembers"
                  type="number"
                  min="5"
                  max="100"
                  value={formData.maxMembers}
                  onChange={handleInputChange}
                />
                <p className="text-sm text-gray-600">
                  Entre 5 et 100 membres recommandé
                </p>
              </div>

              {/* Type de groupe */}
              <div className="space-y-2">
                <Label>Type de groupe</Label>
                <div className="space-y-2">
                  <label className="flex items-center space-x-2">
                    <input
                      type="radio"
                      name="isPrivate"
                      checked={!formData.isPrivate}
                      onChange={() => setFormData({ ...formData, isPrivate: false })}
                      className="text-blue-600"
                    />
                    <span>Public - Tout le monde peut voir et rejoindre le groupe</span>
                  </label>
                  <label className="flex items-center space-x-2">
                    <input
                      type="radio"
                      name="isPrivate"
                      checked={formData.isPrivate}
                      onChange={() => setFormData({ ...formData, isPrivate: true })}
                      className="text-blue-600"
                    />
                    <span>Privé - Sur invitation uniquement</span>
                  </label>
                </div>
              </div>

              {/* Règles du groupe */}
              <div className="bg-blue-50 p-4 rounded-lg">
                <h3 className="font-semibold text-blue-800 mb-2">Règles de la communauté</h3>
                <ul className="text-sm text-blue-700 space-y-1">
                  <li>• Respectez les autres membres</li>
                  <li>• Partagez des informations utiles et vérifiées</li>
                  <li>• Maintenez un environnement positif et bienveillant</li>
                  <li>• Respectez les décisions du groupe pour les voyages</li>
                </ul>
              </div>

              {/* Boutons */}
              <div className="flex gap-4 pt-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={onBack}
                  className="flex-1"
                >
                  Annuler
                </Button>
                <Button
                  type="submit"
                  disabled={loading}
                  className="flex-1 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
                >
                  {loading ? 'Création...' : 'Créer le groupe'}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}