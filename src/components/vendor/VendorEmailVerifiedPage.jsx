// src/components/vendor/VendorEmailVerifiedPage.jsx
const VendorEmailVerifiedPage = ({ status, message, onGoToLogin }) => {
  const isSuccess = status === 'success'

  return (
    <section className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-lg border border-gray-100 p-8 text-center">
        <div className={`mx-auto mb-6 size-16 rounded-full flex items-center justify-center ${isSuccess ? 'bg-green-50' : 'bg-red-50'}`}>
          {isSuccess ? (
            <svg className="size-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          ) : (
            <svg className="size-8 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          )}
        </div>
        <h2 className="text-xl font-bold text-gray-900 mb-3">
          {isSuccess ? 'Email Verified!' : 'Verification Failed'}
        </h2>
        <p className="text-sm text-gray-500 mb-6">
          {isSuccess
            ? 'Your email has been verified successfully. You can now login.'
            : message || 'The verification link is invalid or has expired.'}
        </p>
        <button
          onClick={onGoToLogin}
          className="px-8 py-3 bg-redrose-600 hover:bg-redrose-700 text-white text-sm font-semibold rounded-xl cursor-pointer transition-all"
        >
          {isSuccess ? 'Login Now' : 'Back to Login'}
        </button>
      </div>
    </section>
  )
}

export default VendorEmailVerifiedPage