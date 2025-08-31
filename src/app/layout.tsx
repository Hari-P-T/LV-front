import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Auth0Provider } from './providers/auth0-provider'
import { DeviceProvider } from './providers/device-provider'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'SecureApp - N-Device Manager',
  description: 'Secure multi-device access management with Auth0',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Auth0Provider>
          <DeviceProvider>
            {children}
          </DeviceProvider>
        </Auth0Provider>
      </body>
    </html>
  )
}