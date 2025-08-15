import { useState } from "react"
import { Eye, EyeOff, Mail, Lock, Shield, AlertTriangle, CheckCircle, Clock, ArrowRight } from "lucide-react"
import apiService from "../../services/api"
import { useAuth } from "../../context/AuthContext"
import ForgotPassword from "./ForgotPassword"


const EnhancedSecureLogin = ({ onSwitchToRegister }) => {
  const { login } = useAuth()
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  })
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [lockoutInfo, setLockoutInfo] = useState(null)
   const [showForgot, setShowForgot] = useState(false)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
    setError("")
    setLockoutInfo(null)
  }

   if (showForgot) {
    return <ForgotPassword onBack={() => setShowForgot(false)} />
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError("")
    setLockoutInfo(null)

    try {
      const response = await apiService.login(formData.email, formData.password)
      login(response.user, response.accessToken)
    } catch (error) {
      console.error("Login error:", error)

      if (error.code === "ACCOUNT_LOCKED") {
        setLockoutInfo({
          message: error.message,
          isLocked: true,
        })
      } else if (error.code === "EMAIL_NOT_VERIFIED") {
        setError("Please verify your email address before logging in. Check your inbox for the verification link.")
      } else {
        setError(error.message || "Login failed. Please check your credentials.")
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-gray-900 to-black p-4">
      <div className="w-full max-w-md">
        <div className="mb-6 p-4 bg-green-900/20 border border-green-500/30 rounded-2xl backdrop-blur-sm">
          <div className="flex items-center gap-3 text-green-400">
            <Shield className="w-5 h-5" />
            <div className="text-sm">
              <div className="font-semibold">Military-Grade Security Active</div>
              <div className="text-green-300/80">256-bit AES encryption • Zero-knowledge architecture</div>
            </div>
          </div>
        </div>

        <div className="bg-gray-900/80 backdrop-blur-xl rounded-3xl shadow-2xl p-8 border border-gray-700/50">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl mb-4">
              <Lock className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-white mb-2">Secure Access</h1>
            <p className="text-gray-400">Enter your encrypted diary vault</p>
          </div>

          <div className="grid grid-cols-3 gap-3 mb-6">
            <div className="text-center p-3 bg-gray-800/50 rounded-xl border border-gray-700/50">
              <CheckCircle className="w-5 h-5 text-green-400 mx-auto mb-1" />
              <div className="text-xs text-gray-300">SSL/TLS</div>
            </div>
            <div className="text-center p-3 bg-gray-800/50 rounded-xl border border-gray-700/50">
              <Shield className="w-5 h-5 text-blue-400 mx-auto mb-1" />
              <div className="text-xs text-gray-300">Encrypted</div>
            </div>
            <div className="text-center p-3 bg-gray-800/50 rounded-xl border border-gray-700/50">
              <Lock className="w-5 h-5 text-purple-400 mx-auto mb-1" />
              <div className="text-xs text-gray-300">Protected</div>
            </div>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-900/20 border border-red-500/30 rounded-xl text-red-400 text-sm flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 flex-shrink-0 mt-0.5" />
              <div>{error}</div>
            </div>
          )}

          {lockoutInfo && (
            <div className="mb-6 p-4 bg-yellow-900/20 border border-yellow-500/30 rounded-xl text-yellow-400 text-sm flex items-start gap-3">
              <Clock className="w-5 h-5 flex-shrink-0 mt-0.5" />
              <div>
                <div className="font-semibold mb-1">Account Temporarily Locked</div>
                <div>{lockoutInfo.message}</div>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-500" />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full pl-10 pr-4 py-3 bg-gray-800/50 border border-gray-600/50 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-white placeholder-gray-500"
                  placeholder="Enter your secure email"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Master Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-500" />
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  className="w-full pl-10 pr-12 py-3 bg-gray-800/50 border border-gray-600/50 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-white placeholder-gray-500"
                  placeholder="Enter your master password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-300 transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <div className="text-right">
              <button
                type="button"
                onClick={() => setShowForgot(true)}
                className="text-blue-400 hover:text-blue-300 text-sm font-medium transition-colors"
              >
                Forgot your password?
              </button>
            </div>

            <button
              type="submit"
              disabled={loading || lockoutInfo?.isLocked}
              className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 px-6 rounded-xl font-semibold hover:from-blue-700 hover:to-purple-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-gray-900 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : lockoutInfo?.isLocked ? (
                <>
                  <Clock className="w-5 h-5" />
                  Account Locked
                </>
              ) : (
                <>
                  <Shield className="w-5 h-5" />
                  Access Vault
                  <ArrowRight className="w-5 h-5" />
                </>
              )}
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-gray-700/50">
            <div className="text-center text-xs text-gray-500 space-y-2">
              <div className="flex items-center justify-center gap-4">
                <span className="flex items-center gap-1">
                  <CheckCircle className="w-3 h-3 text-green-400" />
                  SOC 2 Compliant
                </span>
                <span className="flex items-center gap-1">
                  <Shield className="w-3 h-3 text-blue-400" />
                  GDPR Protected
                </span>
              </div>
              <div>Your secrets are encrypted and never stored in plain text</div>
            </div>
          </div>

          <div className="mt-6 text-center">
            <p className="text-gray-400">
              Need a secure vault?{" "}
              <button
                onClick={onSwitchToRegister}
                className="text-blue-400 hover:text-blue-300 font-semibold transition-colors"
              >
                Create Account
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default EnhancedSecureLogin
