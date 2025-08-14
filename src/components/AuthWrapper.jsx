"use client"

import { useState } from "react"
import { useAuth } from "../context/AuthContext"
import Login from "./Login"
import Register from "./Register"
import DiaryApp from "./DiaryApp"

const AuthWrapper = () => {
  const { user, loading } = useAuth()
  const [isLogin, setIsLogin] = useState(true)

  if (loading) {
    return (
      <div className="auth-container">
        <div className="auth-form">
          <h2>Loading...</h2>
        </div>
      </div>
    )
  }

  if (!user) {
    return isLogin ? (
      <Login onSwitchToRegister={() => setIsLogin(false)} />
    ) : (
      <Register onSwitchToLogin={() => setIsLogin(true)} />
    )
  }

  return <DiaryApp />
}

export default AuthWrapper
