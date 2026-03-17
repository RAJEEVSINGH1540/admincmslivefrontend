// src/components/vendor/VendorPage.jsx
import React, { useState } from 'react'
import { useVendorAuth } from '../../context/VendorAuthContext'
import VendorLogin from './VendorLogin'
import VendorRegistrationForm from './VendorRegistrationForm'
import VendorProfileCard from './VendorProfileCard'

const VendorPage = () => {
  const { vendor, isAuthenticated, loading, logout } = useVendorAuth()
  const [showRegister, setShowRegister] = useState(false)

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-gray-300 border-t-red-600 rounded-full animate-spin" />
      </div>
    )
  }

  // If logged in, show profile
  if (isAuthenticated && vendor) {
    const vendorData = {
      name: vendor.name,
      email: vendor.email,
      isVerified: vendor.verificationStatus === 'VERIFIED' || vendor.isEmailVerified,
      details: [
        { label: "Organisation", value: vendor.organisation || '—' },
        { label: "Designation", value: vendor.designation || '—' },
        { label: "Phone", value: vendor.phoneNumber || '—' },
        { label: "Licence Number", value: vendor.licenseNumber || '—' },
        // Include additional fields
        ...(vendor.additionalFields
          ? Object.entries(vendor.additionalFields).map(([key, value]) => ({
              label: key.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase()),
              value: value || '—'
            }))
          : []
        ),
      ],
    }

    return (
      <VendorProfileCard
        vendorData={vendorData}
        onLogout={() => logout(true)}
      />
    )
  }

  // Show login or register
  if (showRegister) {
    return <VendorRegistrationForm onSwitchToLogin={() => setShowRegister(false)} />
  }

  return <VendorLogin onSwitchToRegister={() => setShowRegister(true)} />
}

export default VendorPage