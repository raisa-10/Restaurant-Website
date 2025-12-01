'use client'

import { useState, useEffect } from 'react'
import { useAppSelector } from '@/store/hooks'
import AuthModal from './AuthModal'

interface AuthWrapperProps {
  children: React.ReactNode
}

export default function AuthWrapper({ children }: AuthWrapperProps) {
  const [showAuthModal, setShowAuthModal] = useState(false)
  const [mounted, setMounted] = useState(false)
  const { isLoggedIn } = useAppSelector((state) => state.auth)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (mounted && !isLoggedIn) {
      setShowAuthModal(true)
    } else {
      setShowAuthModal(false)
    }
  }, [mounted, isLoggedIn])

  // Show loading state during hydration
  if (!mounted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 via-red-50 to-pink-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-orange-500"></div>
      </div>
    )
  }

  // Show only auth modal if not logged in
  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-100 via-red-100 to-pink-100 dark:from-gray-900 dark:via-gray-800 dark:to-slate-900 flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-4">
          <div className="w-32 h-32 bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-8 shadow-2xl">
            <div className="w-24 h-24 bg-white dark:bg-gray-800 rounded-full flex items-center justify-center">
              <span className="text-4xl font-bold bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent">R</span>
            </div>
          </div>
          <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Welcome to <span className="bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">Bella Vista</span>
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 mb-8 leading-relaxed">
            Experience fine dining with our exquisite menu and talented chefs. Please sign in to continue your culinary journey.
          </p>
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl p-8 shadow-xl">
            <h2 className="text-2xl font-semibold text-gray-800 dark:text-white mb-4">
              🍽️ What awaits you:
            </h2>
            <ul className="text-left text-gray-600 dark:text-gray-300 space-y-3">
              <li className="flex items-center">
                <span className="w-2 h-2 bg-orange-500 rounded-full mr-3"></span>
                20+ Gourmet dishes from world-class chefs
              </li>
              <li className="flex items-center">
                <span className="w-2 h-2 bg-red-500 rounded-full mr-3"></span>
                Personalized favorites and cart management
              </li>
              <li className="flex items-center">
                <span className="w-2 h-2 bg-pink-500 rounded-full mr-3"></span>
                Easy table booking and reservation system
              </li>
            </ul>
          </div>
        </div>
        <AuthModal 
          isOpen={showAuthModal} 
          onClose={() => {}} // Prevent closing until authenticated
          preventClose={true}
        />
      </div>
    )
  }

  // Show full app content if logged in
  return <>{children}</>
}