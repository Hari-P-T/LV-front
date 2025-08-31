// src/app/components/DeviceList.tsx
'use client'

import { useState } from 'react'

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

interface DeviceListProps {
  sessions: Session[]
  currentDevice: Device | null
  maxDevices: number
  onRemoveDevice: (deviceId: string) => Promise<void>
}

export default function DeviceList({ sessions, currentDevice, maxDevices, onRemoveDevice }: DeviceListProps) {
  const [removingDevice, setRemovingDevice] = useState<string | null>(null)

  const handleRemoveDevice = async (deviceId: string) => {
    setRemovingDevice(deviceId)
    try {
      await onRemoveDevice(deviceId)
    } catch (error) {
      console.error('Error removing device:', error)
    }
    setRemovingDevice(null)
  }

  const getDeviceIcon = (userAgent: string) => {
    if (userAgent?.includes('Mobile')) return '📱'
    if (userAgent?.includes('Tablet')) return '📱'
    return '💻'
  }

  const getDeviceType = (userAgent: string) => {
    if (userAgent?.includes('Mobile')) return 'Mobile Device'
    if (userAgent?.includes('Tablet')) return 'Tablet'
    return 'Desktop/Laptop'
  }

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Active Devices</h2>
        <div className="bg-primary-100 text-primary-700 px-3 py-1 rounded-full text-sm font-medium">
          {sessions.length}/{maxDevices} devices
        </div>
      </div>

      <div className="mb-4">
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-start">
            <svg className="h-5 w-5 text-blue-500 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <div className="ml-3">
              <p className="text-sm text-blue-700">
                You can be logged in on up to <strong>{maxDevices}</strong> devices simultaneously. 
                If you exceed this limit, you'll be asked to log out an existing device.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        {sessions.length === 0 ? (
          <div className="text-center text-gray-500 py-8">
            <svg className="w-16 h-16 mx-auto text-gray-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            <p>No active devices found</p>
          </div>
        ) : (
          sessions.map((session, index) => {
            const isCurrentDevice = session.deviceId === currentDevice?.id
            return (
              <div
                key={session.deviceId}
                className={`border rounded-lg p-4 transition-all duration-200 ${
                  isCurrentDevice 
                    ? 'border-green-300 bg-green-50' 
                    : 'border-gray-200 bg-gray-50 hover:bg-gray-100'
                }`}
              >
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center mb-2">
                      <span className="text-2xl mr-3">
                        {getDeviceIcon(session.userAgent)}
                      </span>
                      <div>
                        <h3 className="font-semibold text-gray-800">
                          Device {index + 1}
                          {isCurrentDevice && (
                            <span className="ml-2 bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">
                              This Device
                            </span>
                          )}
                        </h3>
                        <p className="text-sm text-gray-600">
                          {getDeviceType(session.userAgent)}
                        </p>
                      </div>
                    </div>
                    
                    <div className="text-sm text-gray-500 space-y-1">
                      <p>
                        <span className="font-medium">Login:</span>{' '}
                        {new Date(session.loginTime).toLocaleString()}
                      </p>
                      <p>
                        <span className="font-medium">Location:</span>{' '}
                        {session.location || 'Unknown'}
                      </p>
                      <p className="font-mono text-xs bg-gray-200 px-2 py-1 rounded">
                        ID: {session.deviceId.substring(0, 20)}...
                      </p>
                    </div>
                  </div>

                  {!isCurrentDevice && (
                    <button
                      onClick={() => handleRemoveDevice(session.deviceId)}
                      disabled={removingDevice === session.deviceId}
                      className="ml-4 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors disabled:opacity-50"
                    >
                      {removingDevice === session.deviceId ? (
                        <div className="flex items-center">
                          <svg className="animate-spin h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                          </svg>
                          Removing...
                        </div>
                      ) : (
                        'Remove'
                      )}
                    </button>
                  )}
                </div>
              </div>
            )
          })
        )}
      </div>

      {sessions.length >= maxDevices && (
        <div className="mt-4 bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <div className="flex items-start">
            <svg className="h-5 w-5 text-yellow-500 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.864-.833-2.634 0L5.232 15.5c-.77.833.192 2.5 1.732 2.5z" />
            </svg>
            <div className="ml-3">
              <p className="text-sm text-yellow-700">
                <strong>Device limit reached!</strong> You're using all {maxDevices} available device slots.
                To log in on a new device, you'll need to remove an existing one.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}