// src/app/components/UserProfile.tsx
'use client'

import { User } from '@auth0/auth0-react'

interface UserProfileProps {
  user: User | undefined
}

export default function UserProfile({ user }: UserProfileProps) {
  if (!user) return null

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">User Profile</h2>
      
      <div className="flex items-center mb-6">
        <img
          src={user.picture || 'https://via.placeholder.com/100'}
          alt="Profile"
          className="w-20 h-20 rounded-full border-4 border-primary-200"
        />
        <div className="ml-6">
          <h3 className="text-xl font-semibold text-gray-800">
            {user.name || 'Unknown User'}
          </h3>
          <p className="text-gray-600">{user.email}</p>
        </div>
      </div>

      <div className="space-y-4">
        <div className="bg-gray-50 rounded-lg p-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Full Name
          </label>
          <p className="text-lg text-gray-900">{user.name || 'Not provided'}</p>
        </div>

        <div className="bg-gray-50 rounded-lg p-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Email Address
          </label>
          <p className="text-lg text-gray-900">{user.email}</p>
        </div>

        <div className="bg-gray-50 rounded-lg p-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Phone Number
          </label>
          <p className="text-lg text-gray-900">
            {user.phone_number || user.user_metadata?.phone || '+1-234-567-8900'}
          </p>
        </div>

        <div className="bg-gray-50 rounded-lg p-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            User ID
          </label>
          <p className="text-sm text-gray-600 font-mono bg-gray-200 px-2 py-1 rounded">
            {user.sub}
          </p>
        </div>

        <div className="bg-gray-50 rounded-lg p-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Last Login
          </label>
          <p className="text-lg text-gray-900">
            {user.updated_at ? new Date(user.updated_at).toLocaleString() : 'Now'}
          </p>
        </div>
      </div>
    </div>
  )
}