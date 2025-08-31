// src/types/auth.ts
export interface User {
  sub?: string
  name?: string
  email?: string
  picture?: string
  phone_number?: string
  user_metadata?: {
    phone?: string
    [key: string]: any
  }
  updated_at?: string
}

export interface Device {
  id: string
  userAgent: string
  loginTime: number
  location: string
}

export interface Session {
  deviceId: string
  userAgent: string
  loginTime: number
  location: string
  userId: string
}