// src/app/components/DeviceLimitModal.tsx
'use client'

interface Session {
  deviceId: string
  userAgent: string
  loginTime: number
  location: string
  userId: string
}

interface DeviceLimitModalProps {
  onForceLogin: () => void
  onCancel: () => void
  existingDevices: Session[]
  maxDevices: number
}

export default function DeviceLimitModal({ 
  onForceLogin, 
  onCancel, 
  existingDevices, 
  maxDevices 
}: DeviceLimitModalProps) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md transform transition-all duration-300">
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-red-100 rounded-full mb-4">
            <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.864-.833-2.634 0L5.232 15.5c-.77.833.192 2.5 1.732 2.5z" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">
            Device Limit Exceeded
          </h2>
          <p className="text-gray-600">
            You have reached the maximum of <strong>{maxDevices}</strong> concurrent devices.
          </p>
        </div>

        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
          <h3 className="font-semibold text-yellow-800 mb-3">Your Active Devices:</h3>
          <div className="space-y-2">
            {existingDevices.slice(0, 3).map((device, index) => (
              <div key={device.deviceId} className="text-sm">
                <div className="flex justify-between items-center bg-white rounded p-2">
                  <span className="font-medium">Device {index + 1}</span>
                  <span className="text-gray-500">
                    {new Date(device.loginTime).toLocaleDateString()}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center text-sm text-gray-600 mb-6">
          You can either cancel this login or force login by automatically logging out your oldest device.
        </div>

        <div className="flex space-x-3">
          <button
            onClick={onCancel}
            className="flex-1 bg-gray-500 hover:bg-gray-600 text-white py-3 px-6 rounded-lg font-medium transition-colors"
          >
            Cancel Login
          </button>
          <button
            onClick={onForceLogin}
            className="flex-1 bg-red-500 hover:bg-red-600 text-white py-3 px-6 rounded-lg font-medium transition-colors"
          >
            Force Login
          </button>
        </div>
      </div>
    </div>
  )
}