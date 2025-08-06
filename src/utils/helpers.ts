import { COUNTRIES } from './constants'

export const getCountryFlag = (destination: string): string => {
  for (const [country, flag] of Object.entries(COUNTRIES)) {
    if (destination.includes(country)) {
      return flag
    }
  }
  return '🌍'
}

export const getContinentFromDestination = (destination: string, type: string): string => {
  if (type === 'national') return 'Afrique'
  if (destination.includes('France') || destination.includes('Italie') || 
      destination.includes('Turquie') || destination.includes('Royaume-Uni')) return 'Europe'
  if (destination.includes('Chine') || destination.includes('Japon')) return 'Asie'
  if (destination.includes('États-Unis') || destination.includes('Canada')) return 'Amérique'
  return 'Autre'
}

export const formatPrice = (price: number, currency: string = 'DA'): string => {
  return `${price.toLocaleString()} ${currency}`
}

export const formatDate = (date: string | Date): string => {
  const d = new Date(date)
  return d.toLocaleDateString('fr-FR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
}

export const calculateSavings = (originalPrice: number, currentPrice: number): string => {
  const savings = ((originalPrice - currentPrice) / originalPrice) * 100
  return `${Math.round(savings)}%`
}