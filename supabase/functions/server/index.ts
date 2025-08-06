import { serve } from 'https://deno.land/std@0.168.0/http/server.ts'
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
}

// Configuration Supabase
const supabaseUrl = Deno.env.get('SUPABASE_URL')!
const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
const supabase = createClient(supabaseUrl, supabaseServiceKey)

// Store simple en mémoire pour les données de démonstration
const memoryStore = new Map()

serve(async (req: Request) => {
  // Gérer les requêtes OPTIONS pour CORS
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    const url = new URL(req.url)
    const path = url.pathname

    // Route de santé
    if (path.endsWith('/health')) {
      return new Response(
        JSON.stringify({ status: 'OK', service: 'Pack&Go API International', version: '2.0' }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    // Initialisation des données de démonstration
    if (path.endsWith('/init-demo-data') && req.method === 'POST') {
      // Vérifier si déjà initialisé
      if (memoryStore.has('initialized')) {
        return new Response(
          JSON.stringify({
            success: true,
            message: 'Données déjà initialisées'
          }),
          { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        )
      }

      // Données de démonstration enrichies
      const demoTrips = [
        // Destinations nationales
        {
          id: 'trip-1',
          title: 'Escapade à Tlemcen',
          destination: 'Tlemcen, Algérie',
          duration: 3,
          price: 25000,
          image: 'https://images.unsplash.com/photo-1589900047958-473c7db0d1a8?w=800',
          description: 'Découvrez la perle de l\'ouest algérien',
          category: 'Culture',
          maxParticipants: 12,
          participants: [],
          status: 'active',
          type: 'national',
          savings: '35%',
          originalPrice: 38500,
          createdAt: new Date().toISOString()
        },
        {
          id: 'trip-2',
          title: 'Aventure au Sahara',
          destination: 'Taghit, Algérie',
          duration: 5,
          price: 45000,
          image: 'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?w=800',
          description: 'Expérience unique dans le désert',
          category: 'Aventure',
          maxParticipants: 8,
          participants: [],
          status: 'active',
          type: 'national',
          savings: '40%',
          originalPrice: 75000,
          createdAt: new Date().toISOString()
        },
        // Destinations internationales
        {
          id: 'trip-int-1',
          title: 'Paris Romantique',
          destination: 'Paris, France',
          duration: 7,
          price: 145000,
          image: 'https://images.unsplash.com/photo-1431274172761-fca41d930114?w=800',
          description: 'Découvrez la Ville Lumière',
          category: 'Culture',
          maxParticipants: 20,
          participants: [],
          status: 'active',
          type: 'international',
          savings: '38%',
          originalPrice: 234000,
          country: 'France',
          continent: 'Europe',
          createdAt: new Date().toISOString()
        },
        {
          id: 'trip-int-2',
          title: 'Rome Éternelle',
          destination: 'Rome, Italie',
          duration: 6,
          price: 128000,
          image: 'https://images.unsplash.com/photo-1552832230-c0197047daf9?w=800',
          description: 'Histoire à chaque coin de rue',
          category: 'Culture',
          maxParticipants: 18,
          participants: [],
          status: 'active',
          type: 'international',
          savings: '35%',
          originalPrice: 197000,
          country: 'Italie',
          continent: 'Europe',
          createdAt: new Date().toISOString()
        },
        {
          id: 'trip-int-3',
          title: 'Tokyo Moderne',
          destination: 'Tokyo, Japon',
          duration: 7,
          price: 215000,
          image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800',
          description: 'Technologie et tradition',
          category: 'Culture',
          maxParticipants: 12,
          participants: [],
          status: 'active',
          type: 'international',
          savings: '37%',
          originalPrice: 341000,
          country: 'Japon',
          continent: 'Asie',
          createdAt: new Date().toISOString()
        }
      ]

      // Stocker en mémoire
      demoTrips.forEach(trip => {
        memoryStore.set(`trip:${trip.id}`, trip)
      })
      memoryStore.set('initialized', true)

      return new Response(
        JSON.stringify({
          success: true,
          message: 'Données initialisées',
          stats: {
            trips: demoTrips.length,
            countries: ['Algérie', 'France', 'Italie', 'Japon'],
            continents: ['Afrique', 'Europe', 'Asie']
          }
        }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    // Récupérer tous les voyages
    if (path.endsWith('/trips') && req.method === 'GET') {
      const trips = Array.from(memoryStore.entries())
        .filter(([key]) => key.startsWith('trip:'))
        .map(([, value]) => value)

      return new Response(
        JSON.stringify({ trips }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    // Récupérer un voyage spécifique
    if (path.includes('/trips/') && req.method === 'GET') {
      const tripId = path.split('/trips/')[1]
      const trip = memoryStore.get(`trip:${tripId}`)

      if (!trip) {
        return new Response(
          JSON.stringify({ error: 'Voyage non trouvé' }),
          { status: 404, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        )
      }

      return new Response(
        JSON.stringify({ trip }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    // Créer utilisateur de test
    if (path.endsWith('/create-test-user') && req.method === 'POST') {
      try {
        const { data, error } = await supabase.auth.admin.createUser({
          email: 'test@packandgo.com',
          password: 'test123',
          user_metadata: { name: 'Utilisateur Test', type: 'individual' },
          email_confirm: true
        })

        if (error && !error.message.includes('already')) {
          throw error
        }

        return new Response(
          JSON.stringify({ 
            success: true, 
            message: 'Utilisateur de test disponible',
            existing: !!error
          }),
          { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        )
      } catch (error) {
        return new Response(
          JSON.stringify({ 
            success: false, 
            error: error.message,
            canContinue: true
          }),
          { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        )
      }
    }

    // Route par défaut
    return new Response(
      JSON.stringify({ error: 'Route non trouvée' }),
      { status: 404, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )

  } catch (error) {
    console.error('Server error:', error)
    return new Response(
      JSON.stringify({ error: 'Erreur serveur interne' }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )
  }
})