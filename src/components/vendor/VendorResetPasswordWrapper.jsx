import React, { useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Eye, EyeOff } from 'lucide-react';
import { useFormik } from 'formik';
import { useMediaQuery } from 'react-responsive';
import * as Yup from 'yup';
import Vendor from '../../assets/vendor/vendor.png';
import { resetPassword } from '../../api/vendorApi';

const VendorResetPasswordWrapper = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const token = searchParams.get('token');

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [apiError, setApiError] = useState('');
  const [apiSuccess, setApiSuccess] = useState('');
  const [apiLoading, setApiLoading] = useState(false);

  const isTabletPortraitOrBelow = useMediaQuery({ query: '(max-width: 1023px)' });
  const bgImage = Vendor || 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?q=80&w=2070&auto=format&fit=crop';

  const validationSchema = Yup.object({
    newPassword: Yup.string()
      .min(6, 'Password must be at least 6 characters')
      .required('New password is required'),
    confirmNewPassword: Yup.string()
      .oneOf([Yup.ref('newPassword'), null], 'Passwords must match')
      .required('Confirm password is required'),
  });

  const formik = useFormik({
    initialValues: {
      newPassword: '',
      confirmNewPassword: '',
    },
    validationSchema,
    onSubmit: async (values) => {
      setApiError('');
      setApiSuccess('');
      setApiLoading(true);

      try {
        await resetPassword({
          token: token,
          newPassword: values.newPassword,
          confirmNewPassword: values.confirmNewPassword,
        });
        setApiSuccess('Password reset successfully! Redirecting to login...');

        setTimeout(() => {
          navigate('/vendor');
        }, 3000);
      } catch (err) {
        setApiError(err.message || 'Failed to reset password. Please try again.');
      } finally {
        setApiLoading(false);
      }
    },
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" }
    },
  };

  const imageVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.8, ease: "easeOut" }
    },
  };

  // No token provided
  if (!token) {
    return (
      <div className="min-h-screen flex items-center justify-center py-10 font-sans">
        <motion.div
          className="w-[92%] max-w-md bg-white border border-gray-200 p-8 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-red-500 text-4xl mb-4">⚠</div>
          <h1 className="text-2xl font-semibold text-gray-900 mb-2">Invalid Reset Link</h1>
          <p className="text-gray-600 text-sm mb-6">
            This password reset link is invalid or has expired. Please request a new one.
          </p>
          <button
            onClick={() => navigate('/vendor')}
            className="w-full py-2.5 px-4 border border-red-700 text-red-700 font-bold text-sm tracking-widest uppercase rounded-md hover:bg-red-50 transition-colors"
          >
            Go to Vendor Login
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className={`flex ${isTabletPortraitOrBelow ? 'flex-col' : 'flex-row'} min-h-[clamp(500px,85vh,900px)] w-[clamp(320px,92vw,1325px)] mx-auto bg-white font-sans overflow-hidden my-[clamp(1rem,4vh,3rem)]`}>

      {/* Left Side - Image Container */}
      <div className={`${isTabletPortraitOrBelow ? 'w-full' : 'w-1/2'} flex items-center justify-center`}>
        <motion.div
          className="w-full lg:aspect-square md:aspect-[4/2] aspect-[4/2] bg-cover bg-center"
          style={{
            backgroundImage: `url('${bgImage}')`
          }}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={imageVariants}
        />
      </div>

      {/* Right Side - Form Container */}
      <div className={`${isTabletPortraitOrBelow ? 'w-full' : 'w-1/2'} flex items-center justify-center p-[clamp(1rem,4vw,3rem)]`}>
        <motion.div
          className="w-full max-w-[clamp(320px,100%,480px)] border border-gray-200 p-[clamp(1rem,1.5vw,2rem)] bg-white"
          initial="hidden"
          animate="visible"
          variants={containerVariants}
        >
          {/* Header */}
          <motion.div variants={itemVariants} className="mb-[clamp(1.5rem,4vw,2.5rem)]">
            <h1 className="text-[clamp(1.5rem,2.5vw,2.5rem)] text-gray-900 mb-[clamp(0.25rem,1vw,0.5rem)] tracking-tight font-semibold">
              Reset Password
            </h1>
            <p className="text-[clamp(0.675rem,1.4vw,1rem)] text-gray-600">
              Enter your new password below
            </p>
          </motion.div>

          {/* Success Message */}
          {apiSuccess && (
            <motion.div variants={itemVariants} className="mb-4 p-3 bg-green-50 border border-green-200 rounded-md">
              <p className="text-green-700 text-sm font-medium">{apiSuccess}</p>
            </motion.div>
          )}

          {/* Error Message */}
          {apiError && (
            <motion.div variants={itemVariants} className="mb-4 p-3 bg-red-50 border border-red-200 rounded-md">
              <p className="text-red-600 text-sm">{apiError}</p>
            </motion.div>
          )}

          {/* Hide form after success */}
          {!apiSuccess && (
            <form className="space-y-[clamp(.7rem,2.5vw,1.5rem)]" onSubmit={formik.handleSubmit}>

              {/* New Password Field */}
              <motion.div variants={itemVariants} className="space-y-[clamp(0.25rem,1vw,0.5rem)]">
                <label htmlFor="newPassword" className="block text-[clamp(0.875rem,1vw,0.9rem)] text-gray-800">
                  New Password
                </label>
                <div className="relative">
                  <input
                    id="newPassword"
                    name="newPassword"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter New Password"
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    value={formik.values.newPassword}
                    className={`w-full px-[clamp(0.5rem,2vw,1rem)] py-[clamp(0.5rem,1.5vw,0.75rem)] bg-gray-100 border ${formik.touched.newPassword && formik.errors.newPassword ? 'border-red-500' : 'border-transparent'} rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:bg-white transition-all text-sm placeholder-gray-400 pr-10`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600 focus:outline-none"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
                {formik.touched.newPassword && formik.errors.newPassword ? (
                  <div className="text-red-600 text-[clamp(0.7rem,1vw,0.75rem)] mt-1 font-medium">
                    {formik.errors.newPassword}
                  </div>
                ) : null}
              </motion.div>

              {/* Confirm Password Field */}
              <motion.div variants={itemVariants} className="space-y-[clamp(0.25rem,1vw,0.5rem)]">
                <label htmlFor="confirmNewPassword" className="block text-[clamp(0.875rem,1vw,0.9rem)] text-gray-800">
                  Confirm New Password
                </label>
                <div className="relative">
                  <input
                    id="confirmNewPassword"
                    name="confirmNewPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder="Confirm New Password"
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    value={formik.values.confirmNewPassword}
                    className={`w-full px-[clamp(0.5rem,2vw,1rem)] py-[clamp(0.5rem,1.5vw,0.75rem)] bg-gray-100 border ${formik.touched.confirmNewPassword && formik.errors.confirmNewPassword ? 'border-red-500' : 'border-transparent'} rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:bg-white transition-all text-sm placeholder-gray-400 pr-10`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600 focus:outline-none"
                  >
                    {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
                {formik.touched.confirmNewPassword && formik.errors.confirmNewPassword ? (
                  <div className="text-red-600 text-[clamp(0.7rem,1vw,0.75rem)] mt-1 font-medium">
                    {formik.errors.confirmNewPassword}
                  </div>
                ) : null}
              </motion.div>

              {/* Submit Button */}
              <motion.div variants={itemVariants} className="pt-[clamp(0.5rem,1.5vw,1rem)]">
                <button
                  type="submit"
                  disabled={apiLoading}
                  className="w-full py-[clamp(0.6rem,1.5vw,0.85rem)] px-4 border border-red-700 text-red-700 font-bold text-[clamp(0.75rem,1.2vw,0.875rem)] tracking-widest uppercase rounded-md hover:bg-red-50 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 transition-colors disabled:opacity-50"
                >
                  {apiLoading ? 'Resetting...' : 'Reset Password'}
                </button>
              </motion.div>

              {/* Back to Login */}
              <motion.div variants={itemVariants} className="text-center pt-[clamp(0.4rem,2vw,1rem)]">
                <button
                  type="button"
                  onClick={() => navigate('/vendor')}
                  className="text-[clamp(0.755rem,1.4vw,0.85rem)] text-gray-700 hover:text-red-700 uppercase tracking-wide underline transition-colors"
                >
                  Back to Sign In
                </button>
              </motion.div>

            </form>
          )}
        </motion.div>
      </div>

    </div>
  );
};

export default VendorResetPasswordWrapper;