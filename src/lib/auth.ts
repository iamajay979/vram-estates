'use client'

import Cookies from 'js-cookie'

const TOKEN_KEY = 'vram_auth_token'
const USER_KEY = 'vram_user'

export interface StoredUser {
  id: string
  name: string
  email: string
  role: 'admin' | 'agent' | 'client'
}

// Demo users — in production this would be backed by real API/DB
const DEMO_USERS = [
  {
    id: '1',
    name: 'Rajiv Sharma',
    email: 'admin@vramestates.com',
    password: 'Admin@123!',
    role: 'admin' as const,
  },
  {
    id: '2',
    name: 'Priya Mehta',
    email: 'agent@vramestates.com',
    password: 'Agent@123!',
    role: 'agent' as const,
  },
  {
    id: '3',
    name: 'Arjun Kumar',
    email: 'client@vramestates.com',
    password: 'Client@123!',
    role: 'client' as const,
  },
]

export function login(email: string, password: string): { success: boolean; user?: StoredUser; error?: string } {
  // Rate limiting simulation (in prod use server-side rate limiting)
  const attempts = parseInt(sessionStorage.getItem('login_attempts') || '0', 10)
  const lastAttempt = parseInt(sessionStorage.getItem('last_attempt') || '0', 10)
  const now = Date.now()

  if (attempts >= 5 && now - lastAttempt < 15 * 60 * 1000) {
    return { success: false, error: 'Too many failed attempts. Please wait 15 minutes.' }
  }

  const user = DEMO_USERS.find((u) => u.email === email && u.password === password)

  if (!user) {
    sessionStorage.setItem('login_attempts', String(attempts + 1))
    sessionStorage.setItem('last_attempt', String(now))
    return { success: false, error: 'Invalid email or password' }
  }

  sessionStorage.removeItem('login_attempts')
  sessionStorage.removeItem('last_attempt')

  const storedUser: StoredUser = { id: user.id, name: user.name, email: user.email, role: user.role }

  // Secure cookie settings
  Cookies.set(TOKEN_KEY, btoa(JSON.stringify({ userId: user.id, exp: Date.now() + 7 * 86400000 })), {
    expires: 7,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    path: '/',
  })
  Cookies.set(USER_KEY, JSON.stringify(storedUser), {
    expires: 7,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    path: '/',
  })

  return { success: true, user: storedUser }
}

export function logout(): void {
  Cookies.remove(TOKEN_KEY, { path: '/' })
  Cookies.remove(USER_KEY, { path: '/' })
}

export function getStoredUser(): StoredUser | null {
  try {
    const userStr = Cookies.get(USER_KEY)
    const tokenStr = Cookies.get(TOKEN_KEY)
    if (!userStr || !tokenStr) return null

    const token = JSON.parse(atob(tokenStr))
    if (token.exp < Date.now()) {
      logout()
      return null
    }
    return JSON.parse(userStr) as StoredUser
  } catch {
    return null
  }
}

export function isAuthenticated(): boolean {
  return getStoredUser() !== null
}
