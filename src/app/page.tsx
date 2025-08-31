// src/app/page.tsx
'use client'

import { useUser } from '@auth0/auth0-react'
import LoginPage from './components/LoginPage'
import Dashboard from './components/Dashboard'
import LoadingSpinner from './components/LoadingSpinner'

export default function Home() {
  const { user, isLoading } = useUser()

  if (isLoading) return <LoadingSpinner />

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-500 to-purple-600">
      {user ? <Dashboard /> : <LoginPage />}
    </div>
  )
}