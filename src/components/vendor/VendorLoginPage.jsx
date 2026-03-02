// src/components/vendor/VendorLoginPage.jsx
import { useState } from 'react'
import { vendorAuthApi } from '../../api/vendorAuthApi'

const VendorLoginPage = ({ onSwitchToRegister, onSwitchToForgot }) => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState(null)
  const [needsVerification, setNeedsVerification] = useState(false)
  const [resending, setResending] = useState(false)
  const [resent, setResent] = useState(false)
  const [loggedIn, setLoggedIn] = useState(false)
  const [userData, setUserData] = useState(null)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError(null)
    setNeedsVerification(false)

    if (!email.trim()) { setError('Email is required'); return }
    if (!password.trim()) { setError('Password is required'); return }

    try {
      setSubmitting(true)
      const data = await vendorAuthApi.login({ email: email.trim(), password })

      // Store tokens
      localStorage.setItem('vendor_access_token', data.accessToken)
      localStorage.setItem('vendor_refresh_token', data.refreshToken)
      localStorage.setItem('vendor_user', JSON.stringify(data))

      setUserData(data)
      setLoggedIn(true)
    } catch (err) {
      const msg = err.message || 'Login failed'
      if (msg.toLowerCase().includes('verify')) {
        setNeedsVerification(true)
      }
      setError(msg)
    } finally {
      setSubmitting(false)
    }
  }

  const handleResend = async () => {
    try {
      setResending(true)
      await vendorAuthApi.resendVerification(email.trim())
      setResent(true)
    } catch (err) {
      setError(err.message || 'Failed to resend')
    } finally {
      setResending(false)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('vendor_access_token')
    localStorage.removeItem('vendor_refresh_token')
    localStorage.removeItem('vendor_user')
    setLoggedIn(false)
    setUserData(null)
    setEmail('')
    setPassword('')
  }

  // ==================== LOGGED IN VIEW ====================
  if (loggedIn && userData) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 py-12 sm:py-16">
        <div className="w-full max-w-lg">
          {/* Welcome Card */}
          <div className="bg-white rounded-2xl sm:rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
            {/* Header */}
            <div className="bg-gradient-to-r from-redrose-600 to-redrose-700 px-5 py-6 sm:px-8 sm:py-8 text-center">
              <div className="mx-auto mb-3 size-14 sm:size-16 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                <span className="text-white text-xl sm:text-2xl font-bold">
                  {userData.name?.charAt(0)?.toUpperCase() || 'V'}
                </span>
              </div>
              <h2 className="text-lg sm:text-xl font-bold text-white">
                Welcome, {userData.name}!
              </h2>
              <p className="text-redrose-100 text-xs sm:text-sm mt-1">{userData.email}</p>
            </div>

            {/* Profile Info */}
            <div className="p-5 sm:p-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { label: 'Organisation', value: userData.organisation },
                  { label: 'Designation', value: userData.designation },
                  { label: 'Phone', value: userData.phoneNumber },
                  { label: 'License No.', value: userData.licenseNumber },
                ].filter(item => item.value).map((item) => (
                  <div key={item.label} className="bg-gray-50 rounded-xl p-3 sm:p-4">
                    <p className="text-[10px] sm:text-[11px] text-redrose-600 font-semibold uppercase tracking-wider mb-0.5">
                      {item.label}
                    </p>
                    <p className="text-sm sm:text-base text-gray-900 font-medium truncate">
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>

              {/* Status Badges */}
              <div className="flex flex-wrap gap-2 mt-4 sm:mt-5">
                <span className="text-[10px] sm:text-xs px-3 py-1 rounded-full font-medium bg-green-100 text-green-700">
                  ✓ Verified
                </span>
                <span className="text-[10px] sm:text-xs px-3 py-1 rounded-full font-medium bg-blue-100 text-blue-700">
                  {userData.role}
                </span>
              </div>

              {/* Logout */}
              <button
                onClick={handleLogout}
                className="w-full mt-5 sm:mt-6 py-3 sm:py-3.5 border border-red-200 text-red-600 text-sm font-semibold rounded-xl hover:bg-red-50 transition-all cursor-pointer"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  // ==================== LOGIN FORM ====================
  const inputCls =
    'w-full px-3.5 py-3 sm:px-4 sm:py-3.5 border border-gray-200 rounded-xl text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:border-redrose-500 focus:ring-2 focus:ring-redrose-500/10 bg-gray-50/50 transition-all'

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12 sm:py-16">
      <div className="w-full max-w-md">
        {/* Logo / Brand */}
        <div className="text-center mb-6 sm:mb-8">
          <div className="mx-auto mb-3 sm:mb-4 size-12 sm:size-14 rounded-2xl bg-redrose-600 flex items-center justify-center shadow-lg shadow-redrose-600/25">
            <svg
              className="size-6 sm:size-7 text-white"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
              />
            </svg>
          </div>
          <h1 className="text-xl sm:text-2xl font-bold text-gray-900">Vendor Login</h1>
          <p className="text-xs sm:text-sm text-gray-500 mt-1">
            Sign in to your vendor account
          </p>
        </div>

        {/* Form Card */}
        <div className="bg-white rounded-2xl sm:rounded-3xl shadow-xl border border-gray-100 p-5 sm:p-8">
          <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
            {/* Email */}
            <div>
              <label className="block text-[10px] sm:text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5 sm:mb-2">
                Email <span className="text-redrose-500">*</span>
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                required
                autoComplete="email"
                className={inputCls}
              />
            </div>

            {/* Password */}
            <div>
              <div className="flex items-center justify-between mb-1.5 sm:mb-2">
                <label className="text-[10px] sm:text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Password <span className="text-redrose-500">*</span>
                </label>
                <button
                  type="button"
                  onClick={onSwitchToForgot}
                  className="text-[10px] sm:text-xs text-redrose-600 font-medium hover:underline cursor-pointer"
                >
                  Forgot Password?
                </button>
              </div>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  required
                  autoComplete="current-password"
                  className={inputCls}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 cursor-pointer p-1"
                >
                  {showPassword ? (
                    <svg className="size-4 sm:size-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88" />
                    </svg>
                  ) : (
                    <svg className="size-4 sm:size-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  )}
                </button>
              </div>
            </div>

            {/* Error */}
            {error && (
              <div className="flex items-start gap-2.5 sm:gap-3 p-3 sm:p-4 bg-red-50 border border-red-200 rounded-xl">
                <svg
                  className="size-4 sm:size-5 text-red-500 shrink-0 mt-0.5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <div className="min-w-0">
                  <p className="text-xs sm:text-sm text-red-700 font-medium break-words">
                    {error}
                  </p>
                  {needsVerification && (
                    <button
                      type="button"
                      onClick={handleResend}
                      disabled={resending || resent}
                      className="mt-2 text-[10px] sm:text-xs text-redrose-600 font-semibold hover:underline cursor-pointer disabled:opacity-50"
                    >
                      {resent
                        ? '✓ Verification email sent!'
                        : resending
                        ? 'Sending...'
                        : 'Resend verification email'}
                    </button>
                  )}
                </div>
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3 sm:py-3.5 bg-redrose-600 hover:bg-redrose-700 text-white text-sm font-semibold rounded-xl shadow-lg shadow-redrose-600/25 transition-all disabled:opacity-50 cursor-pointer active:scale-[0.98]"
            >
              {submitting ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="animate-spin rounded-full size-4 border-2 border-white/30 border-t-white" />
                  Signing in...
                </span>
              ) : (
                'Sign In'
              )}
            </button>

            {/* Divider */}
            <div className="relative py-2">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-200" />
              </div>
              <div className="relative flex justify-center">
                <span className="bg-white px-3 text-[10px] sm:text-xs text-gray-400 uppercase tracking-wider">
                  or
                </span>
              </div>
            </div>

            {/* Register Link */}
            <p className="text-center text-xs sm:text-sm text-gray-500">
              Don't have an account?{' '}
              <button
                type="button"
                onClick={onSwitchToRegister}
                className="text-redrose-600 font-semibold hover:underline cursor-pointer"
              >
                Register Now
              </button>
            </p>
          </form>
        </div>

        {/* Footer */}
        <p className="text-center text-[10px] sm:text-xs text-gray-400 mt-6">
          Your information is secure and encrypted.
        </p>
      </div>
    </div>
  )
}

export default VendorLoginPage