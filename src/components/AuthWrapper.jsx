"use client"

import { useState } from "react"
import { useAuth } from "../context/AuthContext"
import SecureLogin from "./auth/SecureLogin"
import SecureRegister from "./auth/SecureRegister"
import DiaryApp from "./DiaryApp"

const AuthWrapper = () => {
  const { user, loading } = useAuth()
  const [isLogin, setIsLogin] = useState(true)

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-gray-900 to-black">
        <div className="text-center space-y-6">
          <div className="relative">
            <div className="animate-spin rounded-full h-16 w-16 border-4 border-transparent bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mx-auto"></div>
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 opacity-20 animate-pulse"></div>
          </div>
          <div className="space-y-2">
            <p className="text-white text-xl font-medium">Initializing Secure Vault</p>
            <p className="text-gray-400 text-sm">Verifying encryption protocols...</p>
          </div>
        </div>
      </div>
    )
  }

  if (!user) {
    return isLogin ? (
      <SecureLogin onSwitchToRegister={() => setIsLogin(false)} />
    ) : (
      <SecureRegister onSwitchToLogin={() => setIsLogin(true)} />
    )
  }

  return <DiaryApp />
}

export default AuthWrapper
