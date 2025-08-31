// src/app/logged-out/page.tsx
'use client'

import { useAuth0 } from '@auth0/auth0-react'
import { useEffect } from 'react'

export default function LoggedOut() {
  const { logout } = useAuth0()

  useEffect(() => {
    // Clear any remaining auth state
    const timer = setTimeout(() => {
      logout({ 
        logoutParams: { returnTo: window.location.origin },
        localOnly: false 
      })
    }, 3000)

    return () => clearTimeout(timer)
  }, [logout])

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-500 to-pink-600 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl p-8 w-full max-w-md text-center">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-red-100 rounded-full mb-6">
          <svg className="w-10 h-10 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.864-.833-2.634 0L5.232 15.5c-.77.833.192 2.5 1.732 2.5z" />
          </svg>
        </div>
        
        <h1 className="text-3xl font-bold text-gray-800 mb-4">
          Session Ended
        </h1>
        
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
          <p className="text-red-800">
            <strong>You have been logged out</strong> because you exceeded the maximum number of concurrent devices allowed for your account.
          </p>
        </div>
        
        <p className="text-gray-600 mb-6">
          Another device logged in using your account, which caused this session to be terminated for security reasons.
        </p>
        
        <div className="space-y-3">
          <button
            onClick={() => window.location.href = '/'}
            className="w-full bg-gradient-to-r from-primary-500 to-purple-600 text-white py-3 px-6 rounded-lg font-medium transition-all duration-300 hover:scale-105"
          >
            Login Again
          </button>
          
          <p className="text-sm text-gray-500">
            Redirecting to login page in 3 seconds...
          </p>
        </div>
      </div>
    </div>
  )
}
