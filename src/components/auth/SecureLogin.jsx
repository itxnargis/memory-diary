import { useState } from "react"
import { Eye, EyeOff, Mail, Lock, BookOpen } from "lucide-react"
import apiService from "../../services/api"
import { useAuth } from "../../context/AuthContext"
import ForgotPassword from "./ForgotPassword"
import { GoogleLogin } from "@react-oauth/google"

// Google SVG Icon Component
const GoogleIcon = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844c-.209 1.125-.843 2.078-1.796 2.717v2.258h2.908c1.702-1.567 2.684-3.874 2.684-6.615z" fill="#4285F4"/>
    <path d="M9 18c2.43 0 4.467-.806 5.956-2.184l-2.908-2.258c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332C2.438 15.983 5.482 18 9 18z" fill="#34A853"/>
    <path d="M3.964 10.707c-.18-.54-.282-1.117-.282-1.707 0-.593.102-1.167.282-1.707V4.961H.957C.347 6.175 0 7.55 0 9c0 1.452.348 2.827.957 4.039l3.007-2.332z" fill="#FBBC05"/>
    <path d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0 5.482 0 2.438 2.017.957 4.961L3.964 7.29C4.672 5.163 6.656 3.58 9 3.58z" fill="#EA4335"/>
  </svg>
)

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

  const handleGoogleLogin = async () => {
    try {
      // Redirect to backend Google OAuth endpoint
      window.location.href = `${apiService.baseURL}/auth/google`
    } catch (error) {
      console.error("Google login error:", error)
      setError("Failed to initiate Google login. Please try again.")
    }
  }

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
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-slate-50 to-blue-50 p-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-14 h-14 bg-blue-100 rounded-full mb-4">
              <BookOpen className="w-7 h-7 text-blue-600" />
            </div>
            <h1 className="text-2xl font-semibold text-gray-900 mb-2">Welcome Back</h1>
            <p className="text-gray-500 text-sm">Sign in to your diary</p>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-100 rounded-lg text-red-700 text-sm">
              {error}
            </div>
          )}

          {lockoutInfo && (
            <div className="mb-6 p-4 bg-amber-50 border border-amber-100 rounded-lg">
              <div className="font-medium text-amber-900 mb-1">Account Temporarily Locked</div>
              <div className="text-amber-700 text-sm">{lockoutInfo.message}</div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-gray-900 placeholder-gray-400"
                  placeholder="you@example.com"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  className="w-full pl-10 pr-12 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-gray-900 placeholder-gray-400"
                  placeholder="Enter your password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <div className="text-right">
              <button
                type="button"
                onClick={() => setShowForgot(true)}
                className="text-blue-600 hover:text-blue-700 text-sm font-medium transition-colors"
              >
                Forgot password?
              </button>
            </div>

            <button
              type="submit"
              disabled={loading || lockoutInfo?.isLocked}
              className="w-full bg-blue-600 text-white py-2.5 rounded-lg font-medium hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : lockoutInfo?.isLocked ? (
                "Account Locked"
              ) : (
                "Sign In"
              )}
            </button>
          </form>

          <div className="my-6">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-200"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 bg-white text-gray-500">Or</span>
              </div>
            </div>
          </div>

         <div className="mb-6">
  <GoogleLogin
    onSuccess={async (credentialResponse) => {
      try {
        const res = await apiService.googleLogin(
          credentialResponse.credential
        )
        login(res.user, res.accessToken)
      } catch (err) {
        console.error(err)
        setError("Google login failed")
      }
    }}
    onError={() => setError("Google Sign-In failed")}
    useOneTap={false}
    render={(renderProps) => (
      <button
        type="button"
        onClick={renderProps.onClick}
        disabled={renderProps.disabled || loading}
        className="w-full bg-white border-2 border-gray-200 text-gray-700 py-3 rounded-lg font-medium hover:bg-gray-50 hover:border-gray-300 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3 shadow-sm"
      >
        <GoogleIcon />
        <span className="text-gray-800 font-semibold">
          Continue with Google
        </span>
      </button>
    )}
  />
</div>
          <div className="mt-6 pt-6 border-t border-gray-100">
            <p className="text-center text-gray-600 text-sm">
              Don't have an account?{" "}
              <button
                onClick={onSwitchToRegister}
                className="text-blue-600 hover:text-blue-700 font-medium transition-colors"
              >
                Create one
              </button>
            </p>
          </div>

          <div className="mt-6 text-center">
            <p className="text-xs text-gray-400">Your entries are encrypted and private</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default EnhancedSecureLogin