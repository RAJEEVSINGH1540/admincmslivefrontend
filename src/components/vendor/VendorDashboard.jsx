// src/components/vendor/VendorDashboard.jsx
import { useVendorAuth } from '../../context/VendorAuthContext'

const VendorDashboard = () => {
  const { user, logout } = useVendorAuth()

  return (
    <section className="min-h-screen bg-gray-50 py-16 px-4">
      <div className="max-w-3xl mx-auto">
        {/* Welcome Card */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 sm:p-10 mb-6">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                Welcome, {user?.name}!
              </h1>
              <p className="text-sm text-gray-500 mt-1">
                Vendor Dashboard · {user?.email}
              </p>
            </div>
            <button
              onClick={logout}
              className="px-6 py-2.5 border border-red-200 text-red-600 text-sm font-semibold rounded-xl hover:bg-red-50 transition-all cursor-pointer"
            >
              Logout
            </button>
          </div>
        </div>

        {/* Profile Info */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 sm:p-10">
          <h2 className="text-lg font-bold text-gray-900 mb-6">Profile Information</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {[
              { label: 'Name', value: user?.name },
              { label: 'Email', value: user?.email },
              { label: 'Organisation', value: user?.organisation },
              { label: 'Designation', value: user?.designation },
              { label: 'Phone Number', value: user?.phoneNumber },
              { label: 'License Number', value: user?.licenseNumber },
              { label: 'Role', value: user?.role },
              { label: 'Email Verified', value: user?.isEmailVerified ? '✓ Verified' : '✗ Not Verified' },
            ]
              .filter((item) => item.value)
              .map((item) => (
                <div key={item.label}>
                  <p className="text-[10px] text-redrose-600 font-semibold uppercase tracking-widest mb-1">
                    {item.label}
                  </p>
                  <p className="text-sm text-gray-900 font-medium">{item.value}</p>
                </div>
              ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default VendorDashboard