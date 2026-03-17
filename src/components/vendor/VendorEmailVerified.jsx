// src/components/vendor/VendorEmailVerified.jsx
import React from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BadgeCheck, AlertCircle } from 'lucide-react';

const VendorEmailVerified = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const status = searchParams.get('status');
  const message = searchParams.get('message');

  const isSuccess = status === 'success';

  return (
    <div className="min-h-screen flex items-center justify-center py-10 font-sans">
      <motion.div
        className="w-[92%] max-w-md bg-white border border-gray-200 p-8 text-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        {isSuccess ? (
          <>
            <BadgeCheck className="mx-auto text-green-500 mb-4" size={48} fill="#22c55e" stroke="white" />
            <h1 className="text-2xl font-semibold text-gray-900 mb-2">Email Verified!</h1>
            <p className="text-gray-600 text-sm mb-6">
              Your email has been verified successfully. Your account is now pending admin approval.
              You will receive an email once your account is verified by the admin.
            </p>
          </>
        ) : (
          <>
            <AlertCircle className="mx-auto text-red-500 mb-4" size={48} />
            <h1 className="text-2xl font-semibold text-gray-900 mb-2">Verification Failed</h1>
            <p className="text-red-600 text-sm mb-6">
              {message || 'Email verification failed. The link may have expired.'}
            </p>
          </>
        )}

        <button
          onClick={() => navigate('/vendor')}
          className="w-full py-2.5 px-4 border border-red-700 text-red-700 font-bold text-sm tracking-widest uppercase rounded-md hover:bg-red-50 transition-colors"
        >
          Go to Vendor Login
        </button>
      </motion.div>
    </div>
  );
};

export default VendorEmailVerified;