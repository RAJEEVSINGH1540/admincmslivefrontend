// src/components/vendor/VendorPage.jsx
import { useState } from 'react'
import VendorLoginPage from './VendorLoginPage'
import VendorRegisterPage from './VendorRegisterPage'
import VendorForgotPasswordPage from './VendorForgotPasswordPage'

const VendorPage = () => {
  const [view, setView] = useState('login')

  return (
    <section id="vendor" className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50">
      {view === 'login' && (
        <VendorLoginPage
          onSwitchToRegister={() => setView('register')}
          onSwitchToForgot={() => setView('forgot')}
        />
      )}
      {view === 'register' && (
        <VendorRegisterPage
          onSwitchToLogin={() => setView('login')}
        />
      )}
      {view === 'forgot' && (
        <VendorForgotPasswordPage
          onSwitchToLogin={() => setView('login')}
        />
      )}
    </section>
  )
}

export default VendorPage