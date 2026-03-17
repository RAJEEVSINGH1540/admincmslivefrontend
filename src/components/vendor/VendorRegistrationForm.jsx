// src/components/vendor/VendorRegistrationForm.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { vendorRegister, getActiveFormFields } from '../../api/vendorApi';

const VendorRegistrationForm = ({ onSwitchToLogin }) => {
  const navigate = useNavigate();
  const [dynamicFields, setDynamicFields] = useState([]);
  const [apiError, setApiError] = useState('');
  const [apiSuccess, setApiSuccess] = useState('');
  const [apiLoading, setApiLoading] = useState(false);
  const [fieldsLoading, setFieldsLoading] = useState(true);

  useEffect(() => {
    const fetchFields = async () => {
      try {
        const res = await getActiveFormFields();
        setDynamicFields(res.data || []);
      } catch (err) {
        console.error('Failed to fetch form fields:', err);
      } finally {
        setFieldsLoading(false);
      }
    };
    fetchFields();
  }, []);

  const buildValidationSchema = () => {
    const baseSchema = {
      name: Yup.string()
        .min(2, 'Name must be at least 2 characters')
        .required('Name is required'),
      organisation: Yup.string()
        .required('Organisation is required'),
      designation: Yup.string()
        .required('Designation is required'),
      email: Yup.string()
        .email('Please enter a valid email address')
        .required('Email is required'),
      phone: Yup.string()
        .matches(/^[0-9]+$/, 'Must be only digits')
        .min(10, 'Must be at least 10 digits')
        .required('Phone number is required'),
      licenceNumber: Yup.string()
        .required('Licence Number is required'),
      password: Yup.string()
        .min(6, 'Password must be at least 6 characters')
        .required('Password is required'),
      confirmPassword: Yup.string()
        .oneOf([Yup.ref('password'), null], 'Passwords must match')
        .required('Confirm Password is required'),
    };

    dynamicFields.forEach((field) => {
      let validator = Yup.string();
      if (field.isRequired) {
        validator = validator.required(`${field.fieldLabel} is required`);
      }
      if (field.minLength) {
        validator = validator.min(field.minLength, `Must be at least ${field.minLength} characters`);
      }
      if (field.maxLength) {
        validator = validator.max(field.maxLength, `Must be at most ${field.maxLength} characters`);
      }
      if (field.validationPattern) {
        validator = validator.matches(
          new RegExp(field.validationPattern),
          field.validationMessage || `Invalid ${field.fieldLabel}`
        );
      }
      baseSchema[`additional_${field.fieldKey}`] = validator;
    });

    return Yup.object(baseSchema);
  };

  const buildInitialValues = () => {
    const values = {
      name: '',
      organisation: '',
      designation: '',
      email: '',
      phone: '',
      licenceNumber: '',
      password: '',
      confirmPassword: '',
    };
    dynamicFields.forEach((field) => {
      values[`additional_${field.fieldKey}`] = '';
    });
    return values;
  };

  const formik = useFormik({
    initialValues: buildInitialValues(),
    validationSchema: buildValidationSchema(),
    enableReinitialize: true,
    onSubmit: async (values, { resetForm }) => {
      setApiError('');
      setApiSuccess('');
      setApiLoading(true);

      try {
        const additionalFields = {};
        dynamicFields.forEach((field) => {
          const val = values[`additional_${field.fieldKey}`];
          if (val) {
            additionalFields[field.fieldKey] = val;
          }
        });

        const payload = {
          name: values.name,
          organisation: values.organisation,
          designation: values.designation,
          email: values.email,
          phoneNumber: values.phone,
          licenseNumber: values.licenceNumber,
          password: values.password,
          confirmPassword: values.confirmPassword,
          additionalFields,
        };

        await vendorRegister(payload);
        setApiSuccess('Registration successful! Please check your email to verify your account. Redirecting...');
        resetForm();

        // Redirect to home page after 3 seconds
        setTimeout(() => {
          navigate('/');
        }, 3000);

      } catch (err) {
        setApiError(err.message || 'Registration failed. Please try again.');
      } finally {
        setApiLoading(false);
      }
    },
  });

  const getInputClasses = (fieldName) => `
    w-full px-3 py-2.5 bg-gray-100 border rounded-md focus:outline-none focus:ring-1 focus:ring-gray-300 transition-colors text-sm placeholder-gray-400
    ${formik.touched[fieldName] && formik.errors[fieldName] ? 'border-red-500' : 'border-transparent'}
  `;

  const renderDynamicField = (field) => {
    const fieldName = `additional_${field.fieldKey}`;
    const inputType = field.fieldType === 'tel' ? 'tel' :
                      field.fieldType === 'email' ? 'email' :
                      field.fieldType === 'number' ? 'number' : 'text';

    if (field.fieldType === 'textarea') {
      return (
        <div key={field.id} className="space-y-1.5">
          <label htmlFor={fieldName} className="block text-sm">
            {field.fieldLabel}{field.isRequired && ' *'}
          </label>
          <textarea
            id={fieldName}
            placeholder={field.placeholder || `Enter ${field.fieldLabel}`}
            rows={3}
            {...formik.getFieldProps(fieldName)}
            className={getInputClasses(fieldName) + ' resize-none'}
          />
          {formik.touched[fieldName] && formik.errors[fieldName] && (
            <div className="text-red-500 text-xs mt-1">{formik.errors[fieldName]}</div>
          )}
        </div>
      );
    }

    if (field.fieldType === 'select') {
      let options = [];
      try {
        options = JSON.parse(field.options || '[]');
      } catch {
        options = [];
      }

      return (
        <div key={field.id} className="space-y-1.5">
          <label htmlFor={fieldName} className="block text-sm">
            {field.fieldLabel}{field.isRequired && ' *'}
          </label>
          <select
            id={fieldName}
            {...formik.getFieldProps(fieldName)}
            className={getInputClasses(fieldName)}
          >
            <option value="">Select {field.fieldLabel}</option>
            {options.map((opt, i) => (
              <option key={i} value={opt}>{opt}</option>
            ))}
          </select>
          {formik.touched[fieldName] && formik.errors[fieldName] && (
            <div className="text-red-500 text-xs mt-1">{formik.errors[fieldName]}</div>
          )}
        </div>
      );
    }

    return (
      <div key={field.id} className="space-y-1.5">
        <label htmlFor={fieldName} className="block text-sm">
          {field.fieldLabel}{field.isRequired && ' *'}
        </label>
        <input
          id={fieldName}
          type={inputType}
          placeholder={field.placeholder || `Enter ${field.fieldLabel}`}
          {...formik.getFieldProps(fieldName)}
          className={getInputClasses(fieldName)}
        />
        {formik.touched[fieldName] && formik.errors[fieldName] && (
          <div className="text-red-500 text-xs mt-1">{formik.errors[fieldName]}</div>
        )}
      </div>
    );
  };

  if (fieldsLoading) {
    return (
      <div className="w-full min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-gray-300 border-t-red-600 rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="w-full min-h-screen flex items-center justify-center py-10 font-sans text-gray-800">
      <div className="w-[92%] max-w-3xl bg-white border border-gray-200 p-6 md:p-8 shadow-sm">

        <div className="mb-6">
          <h1 className="text-2xl md:text-3xl font-normal mb-2 text-black">
            Vendor Registration
          </h1>
          <p className="text-gray-800 text-sm">
            Register as a new vendor / supplier
          </p>
          <hr className="mt-5 border-gray-200" />
        </div>

        {/* Success Message */}
        {apiSuccess && (
          <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-md">
            <div className="flex items-start gap-3">
              <span className="text-green-600 text-lg">✓</span>
              <div>
                <p className="text-green-800 text-sm font-semibold">{apiSuccess}</p>
                <p className="text-green-600 text-xs mt-1">
                  Please verify your email first. After that, our admin team will review your registration.
                  You will receive an email once your account is approved.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Error Message */}
        {apiError && (
          <div className="mb-6 p-3 bg-red-50 border border-red-200 rounded-md">
            <p className="text-red-600 text-sm">{apiError}</p>
          </div>
        )}

        {/* Hide form after success */}
        {!apiSuccess && (
          <form onSubmit={formik.handleSubmit}>

            <div className="grid grid-cols-1 min-[648px]:grid-cols-2 gap-x-6 gap-y-5">

              {/* Name */}
              <div className="space-y-1.5">
                <label htmlFor="name" className="block text-sm">Name</label>
                <input
                  id="name"
                  type="text"
                  placeholder="Enter Full Name"
                  {...formik.getFieldProps('name')}
                  className={getInputClasses('name')}
                />
                {formik.touched.name && formik.errors.name && (
                  <div className="text-red-500 text-xs mt-1">{formik.errors.name}</div>
                )}
              </div>

              {/* Organisation */}
              <div className="space-y-1.5">
                <label htmlFor="organisation" className="block text-sm">Organisation</label>
                <input
                  id="organisation"
                  type="text"
                  placeholder="Enter Organisation"
                  {...formik.getFieldProps('organisation')}
                  className={getInputClasses('organisation')}
                />
                {formik.touched.organisation && formik.errors.organisation && (
                  <div className="text-red-500 text-xs mt-1">{formik.errors.organisation}</div>
                )}
              </div>

              {/* Designation */}
              <div className="space-y-1.5">
                <label htmlFor="designation" className="block text-sm">Designation</label>
                <input
                  id="designation"
                  type="text"
                  placeholder="Enter Designation"
                  {...formik.getFieldProps('designation')}
                  className={getInputClasses('designation')}
                />
                {formik.touched.designation && formik.errors.designation && (
                  <div className="text-red-500 text-xs mt-1">{formik.errors.designation}</div>
                )}
              </div>

              {/* Email */}
              <div className="space-y-1.5">
                <label htmlFor="email" className="block text-sm">Email</label>
                <input
                  id="email"
                  type="email"
                  placeholder="Enter Email Address"
                  {...formik.getFieldProps('email')}
                  className={getInputClasses('email')}
                />
                {formik.touched.email && formik.errors.email && (
                  <div className="text-red-500 text-xs mt-1">{formik.errors.email}</div>
                )}
              </div>

              {/* Phone */}
              <div className="space-y-1.5">
                <label htmlFor="phone" className="block text-sm">Phone</label>
                <input
                  id="phone"
                  type="tel"
                  placeholder="Enter Phone Number"
                  {...formik.getFieldProps('phone')}
                  className={getInputClasses('phone')}
                />
                {formik.touched.phone && formik.errors.phone && (
                  <div className="text-red-500 text-xs mt-1">{formik.errors.phone}</div>
                )}
              </div>

              {/* Licence Number */}
              <div className="space-y-1.5">
                <label htmlFor="licenceNumber" className="block text-sm">Licence Number</label>
                <input
                  id="licenceNumber"
                  type="text"
                  placeholder="Enter Licence Number"
                  {...formik.getFieldProps('licenceNumber')}
                  className={getInputClasses('licenceNumber')}
                />
                {formik.touched.licenceNumber && formik.errors.licenceNumber && (
                  <div className="text-red-500 text-xs mt-1">{formik.errors.licenceNumber}</div>
                )}
              </div>

              {/* Password */}
              <div className="space-y-1.5">
                <label htmlFor="password" className="block text-sm">Password</label>
                <input
                  id="password"
                  type="password"
                  placeholder="Enter Password"
                  {...formik.getFieldProps('password')}
                  className={getInputClasses('password')}
                />
                {formik.touched.password && formik.errors.password && (
                  <div className="text-red-500 text-xs mt-1">{formik.errors.password}</div>
                )}
              </div>

              {/* Confirm Password */}
              <div className="space-y-1.5">
                <label htmlFor="confirmPassword" className="block text-sm">Confirm Password</label>
                <input
                  id="confirmPassword"
                  type="password"
                  placeholder="Confirm Your Password"
                  {...formik.getFieldProps('confirmPassword')}
                  className={getInputClasses('confirmPassword')}
                />
                {formik.touched.confirmPassword && formik.errors.confirmPassword && (
                  <div className="text-red-500 text-xs mt-1">{formik.errors.confirmPassword}</div>
                )}
              </div>

              {/* Dynamic Fields from CMS */}
              {dynamicFields.map((field) => renderDynamicField(field))}

            </div>

            <div className="grid grid-cols-1 min-[460px]:grid-cols-2 gap-x-6 gap-y-6 mt-8 items-center">
              <button
                type="submit"
                disabled={apiLoading}
                className="w-full py-2.5 px-4 border border-[#d32f2f] text-[#d32f2f] font-bold text-sm tracking-[0.15em] uppercase rounded-md hover:bg-red-50 focus:outline-none focus:ring-2 focus:ring-red-500 transition-colors disabled:opacity-50"
              >
                {apiLoading ? 'Creating Account...' : 'Create Account'}
              </button>

              <div className="text-center min-[460px]:text-left text-sm text-gray-800">
                Already an Account?{' '}
                <button
                  type="button"
                  onClick={onSwitchToLogin}
                  className="text-[#d32f2f] hover:underline"
                >
                  Sign In
                </button>
              </div>
            </div>

          </form>
        )}
      </div>
    </div>
  );
};

export default VendorRegistrationForm;