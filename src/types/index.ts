export interface User {
  id: string
  name: string
  email: string
  role: 'admin' | 'agent' | 'client'
  avatar?: string
  createdAt: string
}

export interface AuthState {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
}

export interface Property {
  id: string
  title: string
  slug: string
  developer: string
  location: string
  city: 'Gurgaon' | 'Delhi NCR' | 'Noida' | 'California'
  type: 'Apartment' | 'Villa' | 'Penthouse' | 'Commercial' | 'Plot'
  status: 'Ready to Move' | 'Under Construction' | 'Upcoming'
  price: string
  pricePerSqft?: string
  area: string
  bedrooms?: number
  image: string
  gallery?: string[]
  highlights: string[]
  description: string
  rera?: string
  possession?: string
  isFeatured?: boolean
  isLuxury?: boolean
}

export interface Developer {
  id: string
  name: string
  logo: string
  projectCount: number
  description: string
  established: string
  projects: string[]
}

export interface TeamMember {
  id: string
  name: string
  designation: string
  experience: string
  image: string
  linkedin?: string
  bio: string
  specialization: string[]
}

export interface Testimonial {
  id: string
  name: string
  designation: string
  company?: string
  rating: number
  review: string
  project: string
  avatar?: string
}

export interface NavItem {
  label: string
  href: string
  children?: NavItem[]
}

export interface JWTPayload {
  userId: string
  email: string
  role: string
  iat: number
  exp: number
}
