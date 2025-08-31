// src/app/components/Dashboard.tsx
'use client'

import { useAuth0 } from '@auth0/auth0-react'
import { useDevice } from '../providers/device-provider'
import { useState, useEffect } from 'react'
import DeviceLimitModal from './DeviceLimitModal'
import DeviceList from './DeviceList'
import UserProfile from './UserProfile'

export default function Dashboard() {
  const { user, logout } = useAuth0()
  const { 
    currentDevice, 
    activeSessions, 
    checkDeviceLimit, 
    registerDevice, 
    removeDevice,
    maxDevices 
  } = useDevice()
  
  const [showModal, setShowModal] = useState(false)
  const [isLoggingOut, setIsLoggingOut] = useState(false)

  useEffect(() => {
    if (user && currentDevice) {
      const checkLimit = async () => {
        const exceeded = await checkDeviceLimit(user.sub!)
        if (exceeded) {
          setShowModal(true)
        } else {
          await registerDevice(user.sub!)
        }
      }
      checkLimit()
    }
  }, [user, currentDevice, checkDeviceLimit, registerDevice])

  const handleLogout = async () => {
    setIsLoggingOut(true)
    try {
      if (user?.sub && currentDevice) {
        await removeDevice(user.sub, currentDevice.id)
      }
      logout({ logoutParams: { returnTo: window.location.origin } })
    } catch (error) {
      console.error('Logout error:', error)
      setIsLoggingOut(false)
    }
  }

  const handleForceLogin = async () => {
    if (user?.sub) {
      await registerDevice(user.sub, true)
      setShowModal(false)
    }
  }

  const handleCancelLogin = () => {
    setShowModal(false)
    handleLogout()
  }

  if (showModal) {
    return (
      <DeviceLimitModal
        onForceLogin={handleForceLogin}
        onCancel={handleCancelLogin}
        existingDevices={activeSessions}
        maxDevices={maxDevices}
      />
    )
  }

  return (
    <div className="min-h-screen p-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <header className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <div className="flex justify-between items-center">
            <h1 className="text-3xl font-bold bg-gradient-to-r from-primary-600 to-purple-600 bg-clip-text text-transparent">
              SecureApp Dashboard
            </h1>
            <button
              onClick={handleLogout}
              disabled={isLoggingOut}
              className="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-lg font-medium transition-colors disabled:opacity-50"
            >
              {isLoggingOut ? 'Logging out...' : 'Logout'}
            </button>
          </div>
        </header>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* User Profile */}
          <UserProfile user={user} />
          
          {/* Device Management */}
          <DeviceList 
            sessions={activeSessions}
            currentDevice={currentDevice}
            maxDevices={maxDevices}
            onRemoveDevice={(deviceId) => removeDevice(user!.sub!, deviceId)}
          />
        </div>
      </div>
    </div>
  )
}