// src/components/vendor/VendorRegisterPage.jsx
import { useState } from 'react'
import useVendorForm from '../../hooks/useVendorForm'
import Loader from '../ui/Loader'
import ErrorState from '../ui/ErrorState'
import { vendorAuthApi } from '../../api/vendorAuthApi'

const VendorRegisterPage = ({ onSwitchToLogin }) => {
    const { formConfig, loading, error, refetch } = useVendorForm()
    const [formValues, setFormValues] = useState({})
    const [password, setPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')
    const [showPassword, setShowPassword] = useState(false)
    const [submitting, setSubmitting] = useState(false)
    const [submitted, setSubmitted] = useState(false)
    const [submitError, setSubmitError] = useState(null)
    const [registeredEmail, setRegisteredEmail] = useState('')

    if (loading) return <Loader />
    if (error) return <ErrorState message={error} onRetry={refetch} />

    const activeFields = (formConfig?.fields || [])
        .filter((f) => f.isActive !== false)
        .sort((a, b) => (a.sortOrder || 0) - (b.sortOrder || 0))

    const handleChange = (fieldName, value) => {
        setFormValues((prev) => ({ ...prev, [fieldName]: value }))
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setSubmitError(null)

        for (const field of activeFields) {
            if (field.isRequired && !formValues[field.fieldName]?.trim()) {
                setSubmitError(`${field.fieldLabel} is required`)
                return
            }
        }

        if (password.length < 8) {
            setSubmitError('Password must be at least 8 characters')
            return
        }
        if (password !== confirmPassword) {
            setSubmitError('Passwords do not match')
            return
        }

        const coreNames = [
            'name', 'organisation', 'designation', 'email',
            'phone_number', 'phoneNumber', 'license_number', 'licenseNumber',
        ]

        const payload = {
            name: formValues.name || '',
            organisation: formValues.organisation || '',
            designation: formValues.designation || '',
            email: formValues.email || '',
            password,
            confirmPassword,
            phoneNumber: formValues.phone_number || formValues.phoneNumber || '',
            licenseNumber: formValues.license_number || formValues.licenseNumber || '',
            additionalFields: {},
        }

        Object.entries(formValues).forEach(([key, val]) => {
            if (!coreNames.includes(key) && val) payload.additionalFields[key] = val
        })

        try {
            setSubmitting(true)
            await vendorAuthApi.register(payload)
            setRegisteredEmail(formValues.email || '')
            setSubmitted(true)
        } catch (err) {
            setSubmitError(err.message || 'Registration failed')
        } finally {
            setSubmitting(false)
        }
    }

    const resetForm = () => {
        setSubmitted(false)
        setFormValues({})
        setPassword('')
        setConfirmPassword('')
        setSubmitError(null)
    }

    const inputCls =
        'w-full px-3.5 py-3 sm:px-4 sm:py-3.5 border border-gray-200 rounded-xl text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:border-redrose-500 focus:ring-2 focus:ring-redrose-500/10 bg-gray-50/50 transition-all'

    // ==================== SUCCESS ====================
    if (submitted) {
        return (
            <div className="min-h-screen flex items-center justify-center px-4 py-12 sm:py-16">
                <div className="w-full max-w-md">
                    <div className="bg-white rounded-2xl sm:rounded-3xl shadow-xl border border-gray-100 p-6 sm:p-10 text-center">
                        {/* Icon */}
                        <div className="mx-auto mb-5 sm:mb-6 size-14 sm:size-16 rounded-full bg-green-50 flex items-center justify-center">
                            <svg
                                className="size-7 sm:size-8 text-green-600"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                                strokeWidth={2}
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                                />
                            </svg>
                        </div>
                        <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2 sm:mb-3">
                            Check Your Email
                        </h2>
                        <p className="text-xs sm:text-sm text-gray-500 leading-relaxed mb-3 sm:mb-4 max-w-xs mx-auto">
                            We sent a verification link to{' '}
                            <strong className="text-gray-800 break-all">{registeredEmail}</strong>.
                            Click the link to verify your account.
                        </p>
                        <p className="text-[10px] sm:text-xs text-gray-400 mb-6 sm:mb-8">
                            Link expires in 24 hours.
                        </p>

                        <div className="space-y-3">
                            <button
                                onClick={onSwitchToLogin}
                                className="w-full py-3 sm:py-3.5 bg-redrose-600 hover:bg-redrose-700 text-white text-sm font-semibold rounded-xl shadow-lg shadow-redrose-600/25 transition-all cursor-pointer active:scale-[0.98]"
                            >
                                Go to Login
                            </button>
                            <button
                                onClick={resetForm}
                                className="w-full py-3 sm:py-3.5 border border-gray-200 text-gray-600 text-sm font-medium rounded-xl hover:bg-gray-50 transition-all cursor-pointer"
                            >
                                Register Another
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        )
    }

    // ==================== REGISTER FORM ====================
    return (
        <div className="min-h-screen flex items-center justify-center px-4 py-12 sm:py-16">
            <div className="w-full max-w-2xl">
                {/* Header */}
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
                                d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z"
                            />
                        </svg>
                    </div>

                    {formConfig?.formHeading ? (
                        <div
                            className="text-xl sm:text-2xl font-bold text-gray-900 leading-tight"
                            dangerouslySetInnerHTML={{ __html: formConfig.formHeading }}
                        />
                    ) : (
                        <h1 className="text-xl sm:text-2xl font-bold text-gray-900">
                            Vendor Registration
                        </h1>
                    )}

                    {formConfig?.formDescription && (
                        <div
                            className="
                                mx-auto mt-3
                                max-w-sm sm:max-w-md md:max-w-lg lg:max-w-xl xl:max-w-2xl
                                text-xs sm:text-sm md:text-base
                                leading-relaxed sm:leading-loose
                                text-gray-500
                                px-3 sm:px-4 md:px-0
                                break-words"
                            dangerouslySetInnerHTML={{ __html: formConfig.formDescription }}
                        />
                    )}
                </div>

                {/* Form Card */}
                <div className="bg-white rounded-2xl sm:rounded-3xl shadow-xl border border-gray-100 p-5 sm:p-8 lg:p-10">
                    <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-6">
                        {/* Dynamic Fields */}
                        {activeFields.length > 0 ? (
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                                {activeFields.map((field) => (
                                    <div
                                        key={field.id || field.fieldName}
                                        className={field.fieldType === 'textarea' ? 'sm:col-span-2' : ''}
                                    >
                                        <label className="block text-[10px] sm:text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5 sm:mb-2">
                                            {field.fieldLabel}
                                            {field.isRequired && (
                                                <span className="text-redrose-500 ml-0.5">*</span>
                                            )}
                                        </label>
                                        {field.fieldType === 'textarea' ? (
                                            <textarea
                                                value={formValues[field.fieldName] || ''}
                                                onChange={(e) => handleChange(field.fieldName, e.target.value)}
                                                placeholder={field.placeholder || ''}
                                                required={field.isRequired}
                                                rows={4}
                                                className={`${inputCls} resize-none`}
                                            />
                                        ) : (
                                            <input
                                                type={field.fieldType || 'text'}
                                                value={formValues[field.fieldName] || ''}
                                                onChange={(e) => handleChange(field.fieldName, e.target.value)}
                                                placeholder={field.placeholder || ''}
                                                required={field.isRequired}
                                                className={inputCls}
                                            />
                                        )}
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-8 sm:py-10">
                                <svg
                                    className="size-10 sm:size-12 text-gray-200 mx-auto mb-3"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                    strokeWidth={1}
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                                    />
                                </svg>
                                <p className="text-xs sm:text-sm text-gray-400">
                                    Form is being configured. Check back later.
                                </p>
                            </div>
                        )}

                        {/* Password Section */}
                        {activeFields.length > 0 && (
                            <>
                                {/* Divider */}
                                <div className="relative">
                                    <div className="absolute inset-0 flex items-center">
                                        <div className="w-full border-t border-gray-200" />
                                    </div>
                                    <div className="relative flex justify-center">
                                        <span className="bg-white px-3 text-[10px] sm:text-xs text-gray-400 uppercase tracking-wider">
                                            Set Password
                                        </span>
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                                    {/* Password */}
                                    <div>
                                        <label className="block text-[10px] sm:text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5 sm:mb-2">
                                            Password <span className="text-redrose-500">*</span>
                                        </label>
                                        <div className="relative">
                                            <input
                                                type={showPassword ? 'text' : 'password'}
                                                value={password}
                                                onChange={(e) => setPassword(e.target.value)}
                                                placeholder="Min 8 characters"
                                                required
                                                minLength={8}
                                                autoComplete="new-password"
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
                                        <p className="text-[10px] text-gray-400 mt-1">
                                            Must be at least 8 characters
                                        </p>
                                    </div>

                                    {/* Confirm Password */}
                                    <div>
                                        <label className="block text-[10px] sm:text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5 sm:mb-2">
                                            Confirm Password <span className="text-redrose-500">*</span>
                                        </label>
                                        <input
                                            type={showPassword ? 'text' : 'password'}
                                            value={confirmPassword}
                                            onChange={(e) => setConfirmPassword(e.target.value)}
                                            placeholder="Re-enter password"
                                            required
                                            autoComplete="new-password"
                                            className={inputCls}
                                        />
                                        {/* Match indicator */}
                                        {confirmPassword && (
                                            <p
                                                className={`text-[10px] mt-1 font-medium ${password === confirmPassword
                                                    ? 'text-green-600'
                                                    : 'text-red-500'
                                                    }`}
                                            >
                                                {password === confirmPassword
                                                    ? '✓ Passwords match'
                                                    : '✗ Passwords do not match'}
                                            </p>
                                        )}
                                    </div>
                                </div>
                            </>
                        )}

                        {/* Error */}
                        {submitError && (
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
                                <p className="text-xs sm:text-sm text-red-700 font-medium break-words">
                                    {submitError}
                                </p>
                            </div>
                        )}

                        {/* Submit */}
                        {activeFields.length > 0 && (
                            <button
                                type="submit"
                                disabled={submitting}
                                className="w-full py-3 sm:py-3.5 bg-redrose-600 hover:bg-redrose-700 text-white text-sm font-semibold rounded-xl shadow-lg shadow-redrose-600/25 transition-all disabled:opacity-50 cursor-pointer active:scale-[0.98]"
                            >
                                {submitting ? (
                                    <span className="flex items-center justify-center gap-2">
                                        <span className="animate-spin rounded-full size-4 border-2 border-white/30 border-t-white" />
                                        Creating Account...
                                    </span>
                                ) : (
                                    'Create Account'
                                )}
                            </button>
                        )}

                        {/* Divider */}
                        <div className="relative py-1">
                            <div className="absolute inset-0 flex items-center">
                                <div className="w-full border-t border-gray-200" />
                            </div>
                            <div className="relative flex justify-center">
                                <span className="bg-white px-3 text-[10px] sm:text-xs text-gray-400 uppercase tracking-wider">
                                    or
                                </span>
                            </div>
                        </div>

                        {/* Login Link */}
                        <p className="text-center text-xs sm:text-sm text-gray-500">
                            Already have an account?{' '}
                            <button
                                type="button"
                                onClick={onSwitchToLogin}
                                className="text-redrose-600 font-semibold hover:underline cursor-pointer"
                            >
                                Sign In
                            </button>
                        </p>
                    </form>
                </div>

                {/* Footer */}
                <p className="text-center text-[10px] sm:text-xs text-gray-400 mt-6">
                    A verification email will be sent to confirm your account.
                </p>
            </div>
        </div>
    )
}

export default VendorRegisterPage