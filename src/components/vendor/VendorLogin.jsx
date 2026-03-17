// src/components/vendor/VendorLogin.jsx
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, EyeOff } from 'lucide-react';
import { useFormik } from 'formik';
import { useMediaQuery } from 'react-responsive';
import * as Yup from 'yup';
import Vendor from '../../assets/vendor/vendor.png';
import { vendorLogin, forgotPassword } from '../../api/vendorApi';
import { useVendorAuth } from '../../context/VendorAuthContext';

const VendorLogin = ({ onSwitchToRegister }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [apiError, setApiError] = useState('');
  const [apiLoading, setApiLoading] = useState(false);
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');
  const [forgotLoading, setForgotLoading] = useState(false);
  const [forgotMessage, setForgotMessage] = useState('');
  const [forgotError, setForgotError] = useState('');
  const { login } = useVendorAuth();

  const isTabletPortraitOrBelow = useMediaQuery({ query: '(max-width: 1023px)' });
  const bgImage = Vendor || 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?q=80&w=2070&auto=format&fit=crop';

  const validationSchema = Yup.object({
    email: Yup.string()
      .email('Please enter a valid email address')
      .required('Email is required'),
    password: Yup.string()
      .min(6, 'Password must be at least 6 characters')
      .required('Password is required'),
  });

  const formik = useFormik({
    initialValues: {
      email: '',
      password: '',
    },
    validationSchema,
    onSubmit: async (values) => {
      setApiError('');
      setApiLoading(true);
      try {
        const res = await vendorLogin({
          email: values.email,
          password: values.password,
        });
        login(res.data);
      } catch (err) {
        setApiError(err.message || 'Login failed. Please try again.');
      } finally {
        setApiLoading(false);
      }
    },
  });

  const handleForgotPassword = async (e) => {
    e.preventDefault();
    setForgotError('');
    setForgotMessage('');

    if (!forgotEmail.trim()) {
      setForgotError('Please enter your email address');
      return;
    }

    setForgotLoading(true);
    try {
      await forgotPassword({ email: forgotEmail });
      setForgotMessage('Password reset link sent to your email. Please check your inbox.');
      setForgotEmail('');
    } catch (err) {
      setForgotError(err.message || 'Failed to send reset link.');
    } finally {
      setForgotLoading(false);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
    exit: { opacity: 0, transition: { duration: 0.2 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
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
        <AnimatePresence mode="wait">

          {/* ====== FORGOT PASSWORD VIEW ====== */}
          {showForgotPassword ? (
            <motion.div
              key="forgot-password"
              className="w-full max-w-[clamp(320px,100%,480px)] border border-gray-200 p-[clamp(1rem,1.5vw,2rem)] bg-white"
              initial="hidden"
              animate="visible"
              exit="exit"
              variants={containerVariants}
            >
              <motion.div variants={itemVariants} className="mb-[clamp(1.5rem,4vw,2.5rem)]">
                <h1 className="text-[clamp(1.5rem,2.5vw,2.5rem)] text-gray-900 mb-[clamp(0.25rem,1vw,0.5rem)] tracking-tight font-semibold">
                  Forgot Password
                </h1>
                <p className="text-[clamp(0.675rem,1.4vw,1rem)] text-gray-600">
                  Enter your email to receive a password reset link
                </p>
              </motion.div>

              {forgotMessage && (
                <motion.div variants={itemVariants} className="mb-4 p-3 bg-green-50 border border-green-200 rounded-md">
                  <p className="text-green-700 text-sm">{forgotMessage}</p>
                </motion.div>
              )}

              {forgotError && (
                <motion.div variants={itemVariants} className="mb-4 p-3 bg-red-50 border border-red-200 rounded-md">
                  <p className="text-red-600 text-sm">{forgotError}</p>
                </motion.div>
              )}

              <form className="space-y-[clamp(.7rem,2.5vw,1.5rem)]" onSubmit={handleForgotPassword}>
                <motion.div variants={itemVariants} className="space-y-[clamp(0.25rem,1vw,0.5rem)]">
                  <label htmlFor="forgotEmail" className="block text-[clamp(0.875rem,1vw,0.9rem)] text-gray-800">
                    Email
                  </label>
                  <input
                    id="forgotEmail"
                    type="email"
                    placeholder="Enter Email Address"
                    value={forgotEmail}
                    onChange={(e) => setForgotEmail(e.target.value)}
                    className="w-full px-[clamp(0.5rem,2vw,1rem)] py-[clamp(0.5rem,1.5vw,0.75rem)] bg-gray-100 border border-transparent rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:bg-white transition-all text-sm placeholder-gray-400"
                  />
                </motion.div>

                <motion.div variants={itemVariants} className="pt-[clamp(0.5rem,1.5vw,1rem)]">
                  <button
                    type="submit"
                    disabled={forgotLoading}
                    className="w-full py-[clamp(0.6rem,1.5vw,0.85rem)] px-4 border border-red-700 text-red-700 font-bold text-[clamp(0.75rem,1.2vw,0.875rem)] tracking-widest uppercase rounded-md hover:bg-red-50 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 transition-colors disabled:opacity-50"
                  >
                    {forgotLoading ? 'Sending...' : 'Send Reset Link'}
                  </button>
                </motion.div>

                <motion.div variants={itemVariants} className="text-center pt-[clamp(0.4rem,2vw,1rem)]">
                  <button
                    type="button"
                    onClick={() => { setShowForgotPassword(false); setForgotError(''); setForgotMessage(''); }}
                    className="text-[clamp(0.755rem,1.4vw,0.85rem)] text-gray-700 hover:text-red-700 uppercase tracking-wide underline transition-colors"
                  >
                    Back to Sign In
                  </button>
                </motion.div>
              </form>
            </motion.div>

          ) : (

            /* ====== LOGIN VIEW ====== */
            <motion.div
              key="login"
              className="w-full max-w-[clamp(320px,100%,480px)] border border-gray-200 p-[clamp(1rem,1.5vw,2rem)] bg-white"
              initial="hidden"
              animate="visible"
              exit="exit"
              variants={containerVariants}
            >
              <motion.div variants={itemVariants} className="mb-[clamp(1.5rem,4vw,2.5rem)]">
                <h1 className="text-[clamp(1.5rem,2.5vw,2.5rem)] text-gray-900 mb-[clamp(0.25rem,1vw,0.5rem)] tracking-tight font-semibold">
                  Vendor Login
                </h1>
                <p className="text-[clamp(0.675rem,1.4vw,1rem)] text-gray-600">
                  Sign In to your vendor account
                </p>
              </motion.div>

              {apiError && (
                <motion.div variants={itemVariants} className="mb-4 p-3 bg-red-50 border border-red-200 rounded-md">
                  <p className="text-red-600 text-sm">{apiError}</p>
                </motion.div>
              )}

              <form className="space-y-[clamp(.7rem,2.5vw,1.5rem)]" onSubmit={formik.handleSubmit}>

                {/* Email Field */}
                <motion.div variants={itemVariants} className="space-y-[clamp(0.25rem,1vw,0.5rem)]">
                  <label htmlFor="email" className="block text-[clamp(0.875rem,1vw,0.9rem)] text-gray-800">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="Enter Email Address"
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    value={formik.values.email}
                    className={`w-full px-[clamp(0.5rem,2vw,1rem)] py-[clamp(0.5rem,1.5vw,0.75rem)] bg-gray-100 border ${formik.touched.email && formik.errors.email ? 'border-red-500' : 'border-transparent'} rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:bg-white transition-all text-sm placeholder-gray-400`}
                  />
                  {formik.touched.email && formik.errors.email ? (
                    <div className="text-red-600 text-[clamp(0.7rem,1vw,0.75rem)] mt-1 font-medium">
                      {formik.errors.email}
                    </div>
                  ) : null}
                </motion.div>

                {/* Password Field */}
                <motion.div variants={itemVariants} className="space-y-[clamp(0.25rem,1vw,0.5rem)]">
                  <label htmlFor="password" className="block text-[clamp(0.875rem,1vw,0.9rem)] text-gray-800">
                    Password
                  </label>
                  <div className="relative">
                    <input
                      id="password"
                      name="password"
                      type={showPassword ? "text" : "password"}
                      placeholder="Enter Password"
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      value={formik.values.password}
                      className={`w-full px-[clamp(0.5rem,2vw,1rem)] py-[clamp(0.5rem,1.5vw,0.75rem)] bg-gray-100 border ${formik.touched.password && formik.errors.password ? 'border-red-500' : 'border-transparent'} rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:bg-white transition-all text-sm placeholder-gray-400 pr-10`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600 focus:outline-none"
                    >
                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                  {formik.touched.password && formik.errors.password ? (
                    <div className="text-red-600 text-[clamp(0.5rem,1vw,0.75rem)] mt-1 font-medium">
                      {formik.errors.password}
                    </div>
                  ) : null}
                </motion.div>

                {/* Forgot Password Link */}
                <motion.div variants={itemVariants} className="flex justify-end -mt-1">
                  <button
                    type="button"
                    onClick={() => { setShowForgotPassword(true); setApiError(''); }}
                    className="text-xs sm:text-sm text-red-700 hover:text-red-800 hover:underline transition-colors font-medium"
                  >
                    Forgot Password?
                  </button>
                </motion.div>

                {/* Submit Button */}
                <motion.div variants={itemVariants} className="pt-[clamp(0.25rem,1vw,0.5rem)]">
                  <button
                    type="submit"
                    disabled={apiLoading}
                    className="w-full py-[clamp(0.6rem,1.5vw,0.85rem)] px-4 border border-red-700 text-red-700 font-bold text-[clamp(0.75rem,1.2vw,0.875rem)] tracking-widest uppercase rounded-md hover:bg-red-50 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 transition-colors disabled:opacity-50"
                  >
                    {apiLoading ? 'Signing In...' : 'Sign In'}
                  </button>
                </motion.div>

                {/* Register Link */}
                <motion.div variants={itemVariants} className="text-center pt-[clamp(0.4rem,2vw,1rem)]">
                  <button
                    type="button"
                    onClick={onSwitchToRegister}
                    className="text-[clamp(0.755rem,1.4vw,0.85rem)] text-gray-700 hover:text-red-700 uppercase tracking-wide underline transition-colors"
                  >
                    Register as a new supplier
                  </button>
                </motion.div>

              </form>
            </motion.div>
          )}

        </AnimatePresence>
      </div>

    </div>
  );
};

export default VendorLogin;