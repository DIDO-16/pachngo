import { Hono } from 'npm:hono'
import { cors } from 'npm:hono/cors'
import { logger } from 'npm:hono/logger'
import { createClient } from 'npm:@supabase/supabase-js@2'
import * as kv from './kv_store.tsx'

const app = new Hono()

// Configuration CORS et logging
app.use('*', cors({
  origin: '*',
  allowMethods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowHeaders: ['Content-Type', 'Authorization']
}))
app.use('*', logger(console.log))

const supabase = createClient(
  Deno.env.get('SUPABASE_URL')!,
  Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
)

// Routes d'authentification
app.post('/make-server-401b5ba1/auth/signup', async (c) => {
  try {
    const { email, password, name, type = 'individual' } = await c.req.json()
    
    const { data, error } = await supabase.auth.admin.createUser({
      email,
      password,
      user_metadata: { name, type },
      email_confirm: true
    })

    if (error) {
      console.log('Signup error:', error)
      return c.json({ error: error.message }, 400)
    }

    // Stocker le profil utilisateur
    await kv.set(`user:${data.user.id}`, {
      id: data.user.id,
      email,
      name,
      type,
      createdAt: new Date().toISOString(),
      preferences: {},
      stats: {
        tripsJoined: 0,
        groupsCreated: 0,
        rating: 5.0
      }
    })

    return c.json({ user: data.user })
  } catch (error) {
    console.log('Signup server error:', error)
    return c.json({ error: 'Erreur lors de l\'inscription' }, 500)
  }
})

// Routes des voyages
app.get('/make-server-401b5ba1/trips', async (c) => {
  try {
    const trips = await kv.getByPrefix('trip:')
    return c.json({ trips })
  } catch (error) {
    console.log('Get trips error:', error)
    return c.json({ error: 'Erreur lors de la récupération des voyages' }, 500)
  }
})

app.get('/make-server-401b5ba1/trips/:id', async (c) => {
  try {
    const id = c.req.param('id')
    const trip = await kv.get(`trip:${id}`)
    
    if (!trip) {
      return c.json({ error: 'Voyage non trouvé' }, 404)
    }

    return c.json({ trip })
  } catch (error) {
    console.log('Get trip error:', error)
    return c.json({ error: 'Erreur lors de la récupération du voyage' }, 500)
  }
})

app.post('/make-server-401b5ba1/trips', async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1]
    const { data: { user }, error: authError } = await supabase.auth.getUser(accessToken)
    
    if (!user?.id) {
      return c.json({ error: 'Non autorisé' }, 401)
    }

    const tripData = await c.req.json()
    const tripId = crypto.randomUUID()
    
    const trip = {
      id: tripId,
      ...tripData,
      createdBy: user.id,
      createdAt: new Date().toISOString(),
      status: 'active',
      participants: [],
      maxParticipants: tripData.maxParticipants || 10
    }

    await kv.set(`trip:${tripId}`, trip)
    
    return c.json({
      success: true,
      trip
    })
  } catch (error) {
    console.log('Create trip error:', error)
    return c.json({ error: 'Erreur lors de la création du voyage' }, 500)
  }
})

// Routes des groupes
app.get('/make-server-401b5ba1/groups', async (c) => {
  try {
    const groups = await kv.getByPrefix('group:')
    return c.json({ groups })
  } catch (error) {
    console.log('Get groups error:', error)
    return c.json({ error: 'Erreur lors de la récupération des groupes' }, 500)
  }
})

app.post('/make-server-401b5ba1/groups', async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1]
    const { data: { user }, error: authError } = await supabase.auth.getUser(accessToken)
    
    if (!user?.id) {
      return c.json({ error: 'Non autorisé' }, 401)
    }

    const groupData = await c.req.json()
    const groupId = crypto.randomUUID()
    
    const group = {
      id: groupId,
      ...groupData,
      createdBy: user.id,
      createdAt: new Date().toISOString(),
      members: [user.id],
      status: 'open'
    }

    await kv.set(`group:${groupId}`, group)
    
    return c.json({
      success: true,
      group
    })
  } catch (error) {
    console.log('Create group error:', error) 
    return c.json({ error: 'Erreur lors de la création du groupe' }, 500)
  }
})

app.post('/make-server-401b5ba1/groups/:id/join', async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1]
    const { data: { user }, error: authError } = await supabase.auth.getUser(accessToken)
    
    if (!user?.id) {
      return c.json({ error: 'Non autorisé' }, 401)
    }

    const groupId = c.req.param('id')
    const group = await kv.get(`group:${groupId}`)
    
    if (!group) {
      return c.json({ error: 'Groupe non trouvé' }, 404)
    }

    if (group.members.includes(user.id)) {
      return c.json({ error: 'Déjà membre du groupe' }, 400)
    }

    group.members.push(user.id)
    await kv.set(`group:${groupId}`, group)
    
    return c.json({
      success: true,
      message: 'Rejoint le groupe avec succès'
    })
  } catch (error) {
    console.log('Join group error:', error)
    return c.json({ error: 'Erreur lors de l\'adhésion au groupe' }, 500)
  }
})

// Routes des réservations
app.post('/make-server-401b5ba1/bookings', async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1]
    const { data: { user }, error: authError } = await supabase.auth.getUser(accessToken)
    
    if (!user?.id) {
      return c.json({ error: 'Non autorisé' }, 401)
    }

    const bookingData = await c.req.json()
    const bookingId = crypto.randomUUID()
    
    const booking = {
      id: bookingId,
      userId: user.id,
      tripId: bookingData.tripId,
      participants: bookingData.participants,
      totalPrice: bookingData.totalPrice,
      status: 'pending',
      createdAt: new Date().toISOString(),
      paymentMethod: bookingData.paymentMethod || 'cash'
    }

    await kv.set(`booking:${bookingId}`, booking)
    
    return c.json({
      success: true,
      booking
    })
  } catch (error) {
    console.log('Create booking error:', error)
    return c.json({ error: 'Erreur lors de la création de la réservation' }, 500)
  }
})

// Routes du profil utilisateur
app.get('/make-server-401b5ba1/profile', async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1]
    const { data: { user }, error: authError } = await supabase.auth.getUser(accessToken)
    
    if (!user?.id) {
      return c.json({ error: 'Non autorisé' }, 401)
    }

    const profile = await kv.get(`user:${user.id}`)
    const userBookings = await kv.getByPrefix(`booking:`) 
    const userGroups = await kv.getByPrefix(`group:`)
    
    const bookings = userBookings.filter(b => b.userId === user.id)
    const groups = userGroups.filter(g => g.members.includes(user.id))
    
    return c.json({
      profile,
      bookings,
      groups
    })
  } catch (error) {
    console.log('Get profile error:', error)
    return c.json({ error: 'Erreur lors de la récupération du profil' }, 500)
  }
})

// Routes entreprise
app.get('/make-server-401b5ba1/business/trips', async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1]
    const { data: { user }, error: authError } = await supabase.auth.getUser(accessToken)
    
    if (!user?.id) {
      return c.json({ error: 'Non autorisé' }, 401)
    }

    const userProfile = await kv.get(`user:${user.id}`)
    if (userProfile?.type !== 'business') {
      return c.json({ error: 'Accès réservé aux entreprises' }, 403)
    }

    const businessTrips = await kv.getByPrefix('business-trip:')
    return c.json({ trips: businessTrips })
  } catch (error) {
    console.log('Get business trips error:', error)
    return c.json({ error: 'Erreur lors de la récupération des voyages entreprise' }, 500)
  }
})

// Initialisation des données de démonstration enrichies
app.post('/make-server-401b5ba1/init-demo-data', async (c) => {
  try {
    console.log('Initialisation des données de démonstration internationales...')
    
    // Vérifier si les données ont déjà été initialisées
    const existingTrip = await kv.get('trip:trip-1')
    if (existingTrip) {
      console.log('Données déjà initialisées')
      return c.json({
        success: true,
        message: 'Données de démonstration déjà initialisées'
      })
    }

    // Voyages de démonstration enrichis avec destinations internationales
    const demoTrips = [
      // Destinations nationales (Algérie)
      {
        id: 'trip-1',
        title: 'Escapade à Tlemcen',
        destination: 'Tlemcen, Algérie',
        duration: 3,
        price: 25000,
        image: 'https://images.unsplash.com/photo-1589900047958-473c7db0d1a8?w=800',
        description: 'Découvrez la perle de l\'ouest algérien avec ses mosquées historiques et ses jardins andalous',
        category: 'Culture',
        difficulty: 'Facile',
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
        description: 'Expérience unique dans le désert avec bivouac sous les étoiles',
        category: 'Aventure',
        difficulty: 'Modéré',
        maxParticipants: 8,
        participants: [],
        status: 'active',
        type: 'national',
        savings: '40%',
        originalPrice: 75000,
        createdAt: new Date().toISOString()
      },
      {
        id: 'trip-3',
        title: 'Constantine la Millénaire',
        destination: 'Constantine, Algérie',
        duration: 4,
        price: 32000,
        image: 'https://images.unsplash.com/photo-1539650116574-75c0c6d73dd3?w=800',
        description: 'Explorez la ville des ponts suspendus et son riche patrimoine',
        category: 'Culture',
        difficulty: 'Facile',
        maxParticipants: 15,
        participants: [],
        status: 'active',
        type: 'national',
        savings: '42%',
        originalPrice: 55000,
        createdAt: new Date().toISOString()
      },

      // Destinations internationales - Europe
      {
        id: 'trip-int-1',
        title: 'Paris Romantique',
        destination: 'Paris, France',
        duration: 7,
        price: 145000,
        image: 'https://images.unsplash.com/photo-1431274172761-fca41d930114?w=800',
        description: 'Découvrez la Ville Lumière : Tour Eiffel, Louvre, Champs-Élysées',
        category: 'Culture',
        difficulty: 'Facile',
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
        description: 'Colisée, Vatican, Fontaine de Trevi - l\'histoire à chaque coin de rue',
        category: 'Culture',
        difficulty: 'Facile',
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
        title: 'Istanbul Magique',
        destination: 'Istanbul, Turquie',
        duration: 5,
        price: 98000,
        image: 'https://images.unsplash.com/photo-1541432901042-2d8bd64b4a9b?w=800',
        description: 'Entre Europe et Asie, découvrez Sainte-Sophie, le Grand Bazar',
        category: 'Culture',
        difficulty: 'Facile',
        maxParticipants: 16,
        participants: [],
        status: 'active',
        type: 'international',
        savings: '43%',
        originalPrice: 172000,
        country: 'Turquie',
        continent: 'Europe',
        createdAt: new Date().toISOString()
      },

      // Destinations internationales - Asie
      {
        id: 'trip-int-4',
        title: 'Pékin Impériale',
        destination: 'Pékin, Chine',
        duration: 8,
        price: 185000,
        image: 'https://images.unsplash.com/photo-1508804185872-d7badad00f7d?w=800',
        description: 'Grande Muraille, Cité Interdite, Temple du Ciel',
        category: 'Culture',
        difficulty: 'Modéré',
        maxParticipants: 15,
        participants: [],
        status: 'active',
        type: 'international',
        savings: '41%',
        originalPrice: 314000,
        country: 'Chine',
        continent: 'Asie',
        createdAt: new Date().toISOString()
      },
      {
        id: 'trip-int-5',
        title: 'Tokyo Moderne',
        destination: 'Tokyo, Japon',
        duration: 7,
        price: 215000,
        image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800',
        description: 'Shibuya, temples zen, sushi authentiques et technologie futuriste',
        category: 'Culture',
        difficulty: 'Modéré',
        maxParticipants: 12,
        participants: [],
        status: 'active',
        type: 'international',
        savings: '37%',
        originalPrice: 341000,
        country: 'Japon',
        continent: 'Asie',
        createdAt: new Date().toISOString()
      },

      // Destinations internationales - Amérique
      {
        id: 'trip-int-6',
        title: 'New York Électrique',
        destination: 'New York, États-Unis',
        duration: 6,
        price: 245000,
        image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=800',
        description: 'Times Square, Central Park, Statue de la Liberté, Broadway',
        category: 'Urbain',
        difficulty: 'Facile',
        maxParticipants: 14,
        participants: [],
        status: 'active',
        type: 'international',
        savings: '39%',
        originalPrice: 402000,
        country: 'États-Unis',
        continent: 'Amérique',
        createdAt: new Date().toISOString()
      },
      {
        id: 'trip-int-7',
        title: 'Toronto Cosmopolite',
        destination: 'Toronto, Canada',
        duration: 5,
        price: 168000,
        image: 'https://images.unsplash.com/photo-1517935706615-2717063c2225?w=800',
        description: 'CN Tower, Chutes du Niagara, quartiers multiculturels',
        category: 'Urbain',
        difficulty: 'Facile',
        maxParticipants: 16,
        participants: [],
        status: 'active',
        type: 'international',
        savings: '36%',
        originalPrice: 262000,
        country: 'Canada',
        continent: 'Amérique',
        createdAt: new Date().toISOString()
      }
    ]

    // Groupes de démonstration enrichis
    const demoGroups = [
      {
        id: 'group-1',
        name: 'Explorateurs Alger',
        description: 'Groupe d\'amateurs de voyages basé à Alger, spécialisé dans les destinations nationales et internationales',
        category: 'Culture',
        memberCount: 24,
        members: [],
        status: 'open',
        interests: ['Culture', 'Histoire', 'Gastronomie'],
        nextTrip: 'Paris, France',
        createdAt: new Date().toISOString()
      },
      {
        id: 'group-2',
        name: 'Aventuriers Internationaux',
        description: 'Pour les passionnés d\'aventures à travers le monde',
        category: 'Aventure',
        memberCount: 18,
        members: [],
        status: 'open',
        interests: ['Aventure', 'Nature', 'Sport'],
        nextTrip: 'Tokyo, Japon',
        createdAt: new Date().toISOString()
      },
      {
        id: 'group-3',
        name: 'Nomades Urbains',
        description: 'Explorons les plus grandes métropoles mondiales ensemble',
        category: 'Urbain',
        memberCount: 31,
        members: [],
        status: 'open',
        interests: ['Architecture', 'Shopping', 'Vie nocturne'],
        nextTrip: 'New York, États-Unis',
        createdAt: new Date().toISOString()
      }
    ]

    // Voyages d'affaires enrichis
    const businessTrips = [
      {
        id: 'business-1',
        title: 'Séminaire Leadership - Paris',
        destination: 'Paris, France',
        duration: 3,
        price: 185000,
        image: 'https://images.unsplash.com/photo-1431274172761-fca41d930114?w=800',
        description: 'Formation leadership dans un cadre prestigieux parisien',
        category: 'Formation',
        maxParticipants: 25,
        type: 'business',
        services: ['Formation', 'Hôtel 4*', 'Repas d\'affaires', 'Transport'],
        createdAt: new Date().toISOString()
      },
      {
        id: 'business-2',
        title: 'Team Building - Rome',
        destination: 'Rome, Italie',
        duration: 4,
        price: 165000,
        image: 'https://images.unsplash.com/photo-1552832230-c0197047daf9?w=800',
        description: 'Renforcement d\'équipe dans la Ville Éternelle',
        category: 'Team Building',
        maxParticipants: 20,
        type: 'business',
        services: ['Activités groupe', 'Hôtel 4*', 'Repas', 'Guides'],
        createdAt: new Date().toISOString()
      }
    ]

    // Sauvegarder toutes les données
    for (const trip of demoTrips) {
      await kv.set(`trip:${trip.id}`, trip)
    }

    for (const group of demoGroups) {
      await kv.set(`group:${group.id}`, group)
    }

    for (const businessTrip of businessTrips) {
      await kv.set(`business-trip:${businessTrip.id}`, businessTrip)
    }

    console.log(`Données initialisées: ${demoTrips.length} voyages, ${demoGroups.length} groupes, ${businessTrips.length} voyages d'affaires`)

    return c.json({
      success: true,
      message: 'Données de démonstration internationales initialisées',
      stats: {
        trips: demoTrips.length,
        groups: demoGroups.length,
        businessTrips: businessTrips.length,
        countries: ['Algérie', 'France', 'Italie', 'Turquie', 'Chine', 'Japon', 'États-Unis', 'Canada'],
        continents: ['Afrique', 'Europe', 'Asie', 'Amérique']
      }
    })
  } catch (error) {
    console.log('Init demo data error:', error)
    return c.json({ error: 'Erreur lors de l\'initialisation' }, 500)
  }
})

// Route pour créer l'utilisateur de test si nécessaire
app.post('/make-server-401b5ba1/create-test-user', async (c) => {
  try {
    // Vérifier d'abord si l'utilisateur existe dans notre KV store
    const testUserProfile = await kv.get('user:test@packandgo.com')
    if (testUserProfile) {
      return c.json({ 
        success: true, 
        message: 'Utilisateur de test disponible',
        existing: true
      })
    }

    // Essayer de créer l'utilisateur de test
    const { data: testUser, error: createError } = await supabase.auth.admin.createUser({
      email: 'test@packandgo.com',
      password: 'test123',
      user_metadata: { name: 'Utilisateur Test', type: 'individual' },
      email_confirm: true
    })

    if (createError) {
      // Si l'utilisateur existe déjà dans Supabase, c'est OK
      if (createError.message.includes('already registered') || 
          createError.message.includes('already exists') ||
          createError.message.includes('email already taken')) {
        
        // Créer juste le profil dans le KV store avec un ID fictif
        const fakeUserId = 'test-user-' + Date.now()
        await kv.set(`user:test@packandgo.com`, {
          id: fakeUserId,
          email: 'test@packandgo.com',
          name: 'Utilisateur Test',
          type: 'individual',
          createdAt: new Date().toISOString(),
          preferences: { language: 'fr', currency: 'DZD' },
          stats: {
            tripsJoined: 3,
            groupsCreated: 1,
            rating: 4.9
          }
        })
        
        return c.json({ 
          success: true, 
          message: 'Utilisateur de test configuré',
          existing: true,
          userId: fakeUserId
        })
      }
      
      // Pour toute autre erreur, ne pas bloquer l'application
      console.log('Impossible de créer l\'utilisateur de test:', createError.message)
      return c.json({ 
        success: false, 
        error: createError.message,
        canContinue: true
      }, 200)
    }

    if (testUser?.user) {
      // Stocker le profil dans le KV store
      await kv.set(`user:${testUser.user.id}`, {
        id: testUser.user.id,
        email: 'test@packandgo.com',
        name: 'Utilisateur Test',
        type: 'individual',
        createdAt: new Date().toISOString(),
        preferences: { language: 'fr', currency: 'DZD' },
        stats: {
          tripsJoined: 3,
          groupsCreated: 1,
          rating: 4.9
        }
      })

      // Aussi stocker avec l'email comme clé pour faciliter la recherche
      await kv.set(`user:test@packandgo.com`, {
        id: testUser.user.id,
        email: 'test@packandgo.com',
        name: 'Utilisateur Test',
        type: 'individual',
        createdAt: new Date().toISOString(),
        preferences: { language: 'fr', currency: 'DZD' },
        stats: {
          tripsJoined: 3,
          groupsCreated: 1,
          rating: 4.9
        }
      })

      return c.json({ 
        success: true, 
        message: 'Utilisateur de test créé avec succès',
        userId: testUser.user.id 
      })
    }

    // Si nous arrivons ici, quelque chose s'est mal passé mais on continue
    return c.json({ 
      success: false, 
      error: 'Création échouée sans erreur explicite',
      canContinue: true
    }, 200)

  } catch (error) {
    console.log('Erreur lors de la configuration de l\'utilisateur de test:', error)
    
    // Ne pas faire échouer l'initialisation
    return c.json({ 
      success: false, 
      error: error.message || 'Erreur inconnue',
      canContinue: true
    }, 200)
  }
})

// Route pour vérifier le statut de l'application
app.get('/make-server-401b5ba1/status', async (c) => {
  try {
    // Vérifier si des données existent
    const trips = await kv.getByPrefix('trip:')
    const hasData = trips && trips.length > 0
    
    // Vérifier si l'utilisateur de test existe
    const testUser = await kv.get('user:test@packandgo.com')
    const hasTestUser = !!testUser
    
    // Compter les destinations par type
    const nationalTrips = trips?.filter(t => t.type === 'national').length || 0
    const internationalTrips = trips?.filter(t => t.type === 'international').length || 0
    
    return c.json({ 
      status: 'OK', 
      service: 'Pack&Go API International',
      hasData,
      hasTestUser,
      dataCount: trips ? trips.length : 0,
      tripTypes: {
        national: nationalTrips,
        international: internationalTrips
      }
    })
  } catch (error) {
    return c.json({ 
      status: 'OK', 
      service: 'Pack&Go API International',
      hasData: false,
      hasTestUser: false,
      error: 'Erreur lors de la vérification du statut'
    })
  }
})

// Route de santé
app.get('/make-server-401b5ba1/health', (c) => {
  return c.json({ status: 'OK', service: 'Pack&Go API International', version: '2.0' })
})

Deno.serve(app.fetch)