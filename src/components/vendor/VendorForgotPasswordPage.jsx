// src/components/vendor/VendorForgotPasswordPage.jsx
import { useState } from 'react'
import { vendorAuthApi } from '../../api/vendorAuthApi'

const VendorForgotPasswordPage = ({ onSwitchToLogin }) => {
  const [email, setEmail] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [sent, setSent] = useState(false)
  const [error, setError] = useState(null)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError(null)
    try {
      setSubmitting(true)
      await vendorAuthApi.forgotPassword(email.trim())
      setSent(true)
    } catch (err) {
      setError(err.message || 'Failed to send reset email')
    } finally {
      setSubmitting(false)
    }
  }

  const inputCls =
    'w-full px-3.5 py-3 sm:px-4 sm:py-3.5 border border-gray-200 rounded-xl text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:border-redrose-500 focus:ring-2 focus:ring-redrose-500/10 bg-gray-50/50 transition-all'

  if (sent) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 py-12 sm:py-16">
        <div className="w-full max-w-md">
          <div className="bg-white rounded-2xl sm:rounded-3xl shadow-xl border border-gray-100 p-6 sm:p-10 text-center">
            <div className="mx-auto mb-5 sm:mb-6 size-14 sm:size-16 rounded-full bg-green-50 flex items-center justify-center">
              <svg className="size-7 sm:size-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2 sm:mb-3">
              Check Your Email
            </h2>
            <p className="text-xs sm:text-sm text-gray-500 leading-relaxed mb-6 sm:mb-8 max-w-xs mx-auto">
              We sent a password reset link to{' '}
              <strong className="text-gray-800 break-all">{email}</strong>
            </p>
            <button
              onClick={onSwitchToLogin}
              className="w-full py-3 sm:py-3.5 bg-redrose-600 hover:bg-redrose-700 text-white text-sm font-semibold rounded-xl shadow-lg shadow-redrose-600/25 transition-all cursor-pointer active:scale-[0.98]"
            >
              Back to Login
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12 sm:py-16">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-6 sm:mb-8">
          <div className="mx-auto mb-3 sm:mb-4 size-12 sm:size-14 rounded-2xl bg-redrose-600 flex items-center justify-center shadow-lg shadow-redrose-600/25">
            <svg className="size-6 sm:size-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
            </svg>
          </div>
          <h1 className="text-xl sm:text-2xl font-bold text-gray-900">Forgot Password</h1>
          <p className="text-xs sm:text-sm text-gray-500 mt-1">
            Enter your email to receive a reset link
          </p>
        </div>

        {/* Form Card */}
        <div className="bg-white rounded-2xl sm:rounded-3xl shadow-xl border border-gray-100 p-5 sm:p-8">
          <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
            <div>
              <label className="block text-[10px] sm:text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5 sm:mb-2">
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                required
                className={inputCls}
              />
            </div>

            {error && (
              <div className="flex items-start gap-2.5 p-3 sm:p-4 bg-red-50 border border-red-200 rounded-xl">
                <svg className="size-4 sm:size-5 text-red-500 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <p className="text-xs sm:text-sm text-red-700 font-medium break-words">{error}</p>
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3 sm:py-3.5 bg-redrose-600 hover:bg-redrose-700 text-white text-sm font-semibold rounded-xl shadow-lg shadow-redrose-600/25 transition-all disabled:opacity-50 cursor-pointer active:scale-[0.98]"
            >
              {submitting ? 'Sending...' : 'Send Reset Link'}
            </button>

            <p className="text-center text-xs sm:text-sm text-gray-500">
              Remember your password?{' '}
              <button
                type="button"
                onClick={onSwitchToLogin}
                className="text-redrose-600 font-semibold hover:underline cursor-pointer"
              >
                Back to Login
              </button>
            </p>
          </form>
        </div>
      </div>
    </div>
  )
}

export default VendorForgotPasswordPage