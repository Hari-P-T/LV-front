// src/app/providers/device-provider.tsx
'use client'

import { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { useUser } from '@auth0/auth0-react'

interface Device {
  id: string
  userAgent: string
  loginTime: number
  location: string
}

interface Session {
  deviceId: string
  userAgent: string
  loginTime: number
  location: string
  userId: string
}

interface DeviceContextType {
  currentDevice: Device | null
  activeSessions: Session[]
  maxDevices: number
  checkDeviceLimit: (userId: string) => Promise<boolean>
  registerDevice: (userId: string, forceLogin?: boolean) => Promise<void>
  removeDevice: (userId: string, deviceId: string) => Promise<void>
}

const DeviceContext = createContext<DeviceContextType | undefined>(undefined)

export const useDevice = () => {
  const context = useContext(DeviceContext)
  if (!context) {
    throw new Error('useDevice must be used within a DeviceProvider')
  }
  return context
}

interface DeviceProviderProps {
  children: ReactNode
}

export const DeviceProvider = ({ children }: DeviceProviderProps) => {
  const { user, isAuthenticated } = useUser()
  const [currentDevice, setCurrentDevice] = useState<Device | null>(null)
  const [activeSessions, setActiveSessions] = useState<Session[]>([])
  const [maxDevices] = useState(3) // Configurable

  // Generate unique device ID
  const generateDeviceId = (): string => {
    return 'device_' + Math.random().toString(36).substr(2, 9) + '_' + Date.now()
  }

  // Initialize device
  useEffect(() => {
    const deviceId = generateDeviceId()
    const device: Device = {
      id: deviceId,
      userAgent: navigator.userAgent,
      loginTime: Date.now(),
      location: 'Unknown Location' // Could integrate with IP geolocation
    }
    setCurrentDevice(device)
  }, [])

  // API calls (replace with actual FastAPI endpoints)
  const apiCall = async (endpoint: string, method = 'GET', data: any = null) => {
    const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000'
    
    // In real implementation, get Auth0 token
    // const token = await getAccessTokenSilently()
    
    const response = await fetch(`${baseUrl}${endpoint}`, {
      method,
      headers: {
        'Content-Type': 'application/json',
        // 'Authorization': `Bearer ${token}`
      },
      body: data ? JSON.stringify(data) : null,
    })
    
    if (!response.ok) {
      throw new Error(`API call failed: ${response.statusText}`)
    }
    
    return response.json()
  }

  // Check device limit
  const checkDeviceLimit = async (userId: string): Promise<boolean> => {
    try {
      // TODO: Replace with actual API call
      // const sessions = await apiCall(`/users/${userId}/sessions`)
      
      // For demo, use localStorage
      const sessions = JSON.parse(localStorage.getItem(`sessions_${userId}`) || '[]')
      setActiveSessions(sessions)
      
      return sessions.length >= maxDevices
    } catch (error) {
      console.error('Error checking device limit:', error)
      return false
    }
  }

  // Register current device
  const registerDevice = async (userId: string, forceLogin = false): Promise<void> => {
    try {
      if (!currentDevice) return

      // TODO: Replace with actual API call
      // await apiCall(`/users/${userId}/sessions`, 'POST', {
      //   deviceId: currentDevice.id,
      //   userAgent: currentDevice.userAgent,
      //   forceLogin
      // })

      // For demo, use localStorage
      const sessions = JSON.parse(localStorage.getItem(`sessions_${userId}`) || '[]')
      
      // If force login, remove oldest session
      if (forceLogin && sessions.length >= maxDevices) {
        sessions.shift() // Remove oldest
      }

      // Check if device already registered
      const existingIndex = sessions.findIndex((s: Session) => s.deviceId === currentDevice.id)
      if (existingIndex === -1) {
        // Add new session
        const newSession: Session = {
          deviceId: currentDevice.id,
          userAgent: currentDevice.userAgent,
          loginTime: currentDevice.loginTime,
          location: currentDevice.location,
          userId
        }
        sessions.push(newSession)
      }

      localStorage.setItem(`sessions_${userId}`, JSON.stringify(sessions))
      setActiveSessions(sessions)
      
      // Trigger storage event for other tabs
      window.dispatchEvent(new StorageEvent('storage', {
        key: `sessions_${userId}`,
        newValue: JSON.stringify(sessions)
      }))

    } catch (error) {
      console.error('Error registering device:', error)
    }
  }

  // Remove device
  const removeDevice = async (userId: string, deviceId: string): Promise<void> => {
    try {
      // TODO: Replace with actual API call
      // await apiCall(`/users/${userId}/sessions/${deviceId}`, 'DELETE')

      // For demo, use localStorage
      const sessions = JSON.parse(localStorage.getItem(`sessions_${userId}`) || '[]')
      const updatedSessions = sessions.filter((s: Session) => s.deviceId !== deviceId)
      
      localStorage.setItem(`sessions_${userId}`, JSON.stringify(updatedSessions))
      setActiveSessions(updatedSessions)

      // Trigger storage event for other tabs
      window.dispatchEvent(new StorageEvent('storage', {
        key: `sessions_${userId}`,
        newValue: JSON.stringify(updatedSessions)
      }))

    } catch (error) {
      console.error('Error removing device:', error)
    }
  }

  // Listen for session changes from other tabs
  useEffect(() => {
    if (!user?.sub) return

    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === `sessions_${user.sub}`) {
        const updatedSessions = JSON.parse(e.newValue || '[]')
        setActiveSessions(updatedSessions)
        
        // Check if current device was removed
        const currentDeviceExists = updatedSessions.some((s: Session) => s.deviceId === currentDevice?.id)
        if (!currentDeviceExists && isAuthenticated) {
          // Current device was logged out
          window.location.href = '/logged-out'
        }
      }
    }

    window.addEventListener('storage', handleStorageChange)
    return () => window.removeEventListener('storage', handleStorageChange)
  }, [user?.sub, currentDevice?.id, isAuthenticated])

  // Load sessions on user change
  useEffect(() => {
    if (user?.sub) {
      const sessions = JSON.parse(localStorage.getItem(`sessions_${user.sub}`) || '[]')
      setActiveSessions(sessions)
    }
  }, [user?.sub])

  const value: DeviceContextType = {
    currentDevice,
    activeSessions,
    maxDevices,
    checkDeviceLimit,
    registerDevice,
    removeDevice
  }

  return (
    <DeviceContext.Provider value={value}>
      {children}
    </DeviceContext.Provider>
  )
}
