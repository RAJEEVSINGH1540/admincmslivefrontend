import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import axiosInstance from '../../api/axiosInstance';

// Fallback image
import FallbackPipesBgImage from '../../assets/contact/formbgpipe.png';

export default function ContactForm({ pageData }) {

  // Extract data from API or use defaults
  const formBgImage = pageData?.formBackgroundImageUrl || FallbackPipesBgImage || 'https://picsum.photos/1920/1080?random=5';
  const formHeading = pageData?.formHeading || 'If you have any inquiries, <br />\nPlease do not hesitate to contact us:';
  const formFields = pageData?.formFields || [];
  const topicOptions = pageData?.topicOptions || [];

  // Check if content is rich text
  const isHtml = (str) => /<[^>]+>/.test(str);

  // Default field names that map to top-level submission fields
  const defaultFieldNames = ['topic', 'name', 'email', 'message'];

  // All active fields sorted by order, with fallback defaults
  const activeFields = useMemo(() => {
    if (formFields.length === 0) {
      return [
        { fieldName: 'topic', label: 'Choose Topic', fieldType: 'select', required: true, placeholder: 'Select a topic...', isDefault: true },
        { fieldName: 'name', label: 'Name', fieldType: 'text', required: true, placeholder: '', isDefault: true },
        { fieldName: 'email', label: 'Email', fieldType: 'email', required: true, placeholder: '', isDefault: true },
        { fieldName: 'message', label: 'Message', fieldType: 'textarea', required: true, placeholder: '', isDefault: true },
      ];
    }
    return formFields.filter(f => f.active);
  }, [formFields]);

  // Build default topic options if none from API
  const activeTopics = useMemo(() => {
    if (topicOptions.length === 0) {
      return [
        { label: 'General Inquiry', value: 'General Inquiry' },
        { label: 'Engineering & Construction', value: 'Engineering & Construction' },
        { label: 'Manufacturing Facility', value: 'Manufacturing Facility' },
      ];
    }
    return topicOptions.filter(t => t.active);
  }, [topicOptions]);

  // Build initial values dynamically
  const initialValues = useMemo(() => {
    const values = {};
    activeFields.forEach((field) => {
      values[field.fieldName] = '';
    });
    return values;
  }, [activeFields]);

  // Dynamic Validation
  const validate = (values) => {
    const errors = {};
    activeFields.forEach((field) => {
      if (field.required && !values[field.fieldName]) {
        if (field.fieldType === 'select') {
          errors[field.fieldName] = 'Please select a topic';
        } else {
          errors[field.fieldName] = 'Required';
        }
      }
      if (field.fieldType === 'email' && values[field.fieldName]) {
        if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i.test(values[field.fieldName])) {
          errors[field.fieldName] = 'Invalid email address';
        }
      }
    });
    return errors;
  };

  // Submit Handler
  const onSubmit = async (values, { setSubmitting, resetForm }) => {
    try {
      const submissionData = {
        topic: values.topic || '',
        name: values.name || '',
        email: values.email || '',
        message: values.message || '',
        additionalFields: {},
      };

      // Collect custom fields into additionalFields
      activeFields.forEach((field) => {
        if (!defaultFieldNames.includes(field.fieldName) && values[field.fieldName]) {
          submissionData.additionalFields[field.fieldName] = values[field.fieldName];
        }
      });

      await axiosInstance.post('/contact/submit', submissionData);
      alert("Message sent successfully!");
      resetForm();
    } catch (err) {
      alert("Failed to send message. Please try again.");
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  // Render a single form field based on its type
  const renderField = (field) => {
    const commonClasses = "w-full bg-[#f2f2f2] p-3 md:p-4 text-sm md:text-base outline-none focus:ring-2 focus:ring-[#D71B34] transition-all";
    const fontStyle = { fontFamily: "'Poppins', sans-serif" };

    switch (field.fieldType) {
      case 'select':
        return (
          <div className="relative">
            <Field
              as="select"
              name={field.fieldName}
              className={`${commonClasses} text-gray-700 cursor-pointer appearance-none`}
              style={fontStyle}
            >
              <option value="">{field.placeholder || 'Select a topic...'}</option>
              {activeTopics.map((opt, idx) => (
                <option key={idx} value={opt.value}>{opt.label}</option>
              ))}
            </Field>
            <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none">
              <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
              </svg>
            </div>
          </div>
        );

      case 'textarea':
        return (
          <Field
            as="textarea"
            name={field.fieldName}
            placeholder={field.placeholder || ''}
            className={`${commonClasses} resize-none min-h-[120px] md:min-h-[160px]`}
            style={fontStyle}
          />
        );

      case 'email':
        return (
          <Field
            type="email"
            name={field.fieldName}
            placeholder={field.placeholder || ''}
            className={commonClasses}
            style={fontStyle}
          />
        );

      case 'tel':
        return (
          <Field
            type="tel"
            name={field.fieldName}
            placeholder={field.placeholder || ''}
            className={commonClasses}
            style={fontStyle}
          />
        );

      case 'number':
        return (
          <Field
            type="number"
            name={field.fieldName}
            placeholder={field.placeholder || ''}
            className={commonClasses}
            style={fontStyle}
          />
        );

      default: // text
        return (
          <Field
            type="text"
            name={field.fieldName}
            placeholder={field.placeholder || ''}
            className={commonClasses}
            style={fontStyle}
          />
        );
    }
  };

  return (
    // Outer section has a white background so the bottom half of the form sits on white
    <section className="w-full bg-white pb-16 md:pb-24 flex flex-col items-center">

      {/* 1. Top Hero Image Banner */}
      {/* Fixed Height: Forces exactly 40vh on mobile, 50vh on tablet, and 60vh on desktop */}
      <div
        className="relative w-full flex items-center justify-center overflow-hidden h-[45vh] md:h-[55vh] xl:h-[60vh] min-h-[350px]"
      >
        {/* Background Image */}
        <div
          className="absolute inset-0 z-0 bg-cover bg-center"
          style={{
            backgroundImage: `url(${formBgImage})`
          }}
        />
        {/* Red Overlay strictly confined to the image area. Opacity reduced to 60% (/60) for image clarity */}
        <div className="absolute inset-0 z-0 bg-[#D71B34]/60" />

        {/* Centered Text Container */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          // Shifted up slightly so it looks perfectly centered despite the form overlapping the bottom
          className="relative z-10 text-center px-4 -mt-16 md:-mt-24 w-full"
        >
          {isHtml(formHeading) ? (
            <div
              className="text-white font-normal leading-tight md:leading-relaxed tracking-wide"
              style={{
                fontFamily: "'Poppins', sans-serif",
                fontSize: "clamp(20px, 3.5vw, 42px)"
              }}
              dangerouslySetInnerHTML={{ __html: formHeading }}
            />
          ) : (
            <h2
              className="text-white font-normal leading-tight md:leading-relaxed tracking-wide"
              style={{
                fontFamily: "'Poppins', sans-serif",
                fontSize: "clamp(20px, 3.5vw, 42px)"
              }}
            >
              {formHeading}
            </h2>
          )}
        </motion.div>
      </div>

      {/* 2. White Form Container (Separated and Overlapping) */}
      {/* Increased the negative margin on larger screens so the form consistently overlaps the image */}
      <div className="relative z-20 w-[92%] max-w-[800px] mx-auto -mt-20 md:-mt-32 xl:-mt-40">

        {/* White Form Card with Shadow */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="w-full bg-white p-6 sm:p-10 md:p-14 shadow-2xl rounded-sm"
        >
          {/* Formik Wrapper */}
          <Formik
            initialValues={initialValues}
            validate={validate}
            onSubmit={onSubmit}
            enableReinitialize
          >
            {({ isSubmitting }) => (
              <Form className="flex flex-col gap-4 md:gap-6 w-full">

                {activeFields.map((field, index) => (
                  <div
                    key={field.fieldName}
                    className={`flex flex-col gap-1 md:gap-2 relative ${index > 0 ? 'mt-1 md:mt-2' : ''}`}
                  >
                    <label
                      className="text-black font-medium text-sm md:text-base"
                      style={{ fontFamily: "'Poppins', sans-serif" }}
                    >
                      {field.label}
                    </label>
                    {renderField(field)}
                    <ErrorMessage
                      name={field.fieldName}
                      component="span"
                      className="text-red-500 text-xs absolute -bottom-4 md:-bottom-5"
                    />
                  </div>
                ))}

                {/* Submit Button */}
                <div className="flex justify-center mt-4 md:mt-8">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="bg-[#D71B34] hover:bg-[#b0162a] disabled:bg-gray-400 text-white px-10 py-3 md:px-20 md:py-4 text-base md:text-lg font-medium transition-colors w-full md:w-auto rounded-sm"
                    style={{ fontFamily: "'Poppins', sans-serif" }}
                  >
                    {isSubmitting ? 'Sending...' : 'Send'}
                  </button>
                </div>

              </Form>
            )}
          </Formik>
        </motion.div>

      </div>
    </section>
  );
}