import { useState } from 'react'
import { contactApi } from '../../api/aboutApi'

const ContactFormSection = ({ heading, fields, topicOptions }) => {
  const [formData, setFormData] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState(null)

  const activeFields = fields?.filter((f) => f.isActive !== false) || []
  const activeTopics = topicOptions?.filter((t) => t.isActive !== false) || []

  const handleChange = (fieldName, value) => {
    setFormData((prev) => ({ ...prev, [fieldName]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError(null)

    // Build submission
    const submission = {
      topic: formData.topic || '',
      name: formData.name || '',
      email: formData.email || '',
      message: formData.message || '',
      additionalFields: {},
    }

    // Collect additional fields
    activeFields.forEach((field) => {
      if (!['topic', 'name', 'email', 'message'].includes(field.fieldName)) {
        if (formData[field.fieldName]) {
          submission.additionalFields[field.fieldName] = formData[field.fieldName]
        }
      }
    })

    try {
      setSubmitting(true)
      await contactApi.submitForm(submission)
      setSubmitted(true)
      setFormData({})
    } catch (err) {
      setError(err.message || 'Failed to send. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  // Success state
  if (submitted) {
    return (
      <div className="bg-gray-100 py-16 sm:py-20">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <div className="bg-white rounded-lg p-10 sm:p-14 shadow-sm">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-5">
              <svg className="w-8 h-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-black mb-2">Message Sent!</h3>
            <p className="text-gray-500 text-sm mb-6">
              Thank you for reaching out. We&apos;ll get back to you shortly.
            </p>
            <button
              onClick={() => setSubmitted(false)}
              className="text-sm font-semibold text-redrose-600 hover:text-redrose-700 transition-colors cursor-pointer"
            >
              Send another message
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="relative">
      {/* Form wrapper with gray background */}
      <div className="bg-gray-100">
        <div className="max-w-2xl mx-auto px-4 sm:px-6">
          {/* Heading area - overlap with content image if present */}
          {heading && (
            <div className="pt-0">
              {/* This intentionally has no top padding to flow from the content image */}
            </div>
          )}

          {/* Form Card */}
          <div className="bg-white rounded-lg shadow-sm py-8 sm:py-10 px-6 sm:px-10 -mt-1">
            <form onSubmit={handleSubmit} className="space-y-6">
              {activeFields.map((field) => (
                <div key={field.id || field.fieldName}>
                  {/* Label */}
                  <label className="block text-[10px] sm:text-xs font-semibold text-gray-500 tracking-widest uppercase mb-2">
                    {field.fieldLabel}
                    {field.isRequired && (
                      <span className="text-redrose-600 ml-0.5">*</span>
                    )}
                  </label>

                  {/* Dropdown */}
                  {field.fieldType === 'dropdown' ? (
                    <div className="relative">
                      <select
                        value={formData[field.fieldName] || ''}
                        onChange={(e) => handleChange(field.fieldName, e.target.value)}
                        required={field.isRequired}
                        className="w-full px-4 py-3 bg-[#f5f3ef] border-0 text-sm text-gray-800 appearance-none cursor-pointer focus:outline-none focus:ring-1 focus:ring-redrose-600/30 transition-all"
                      >
                        <option value="">Select...</option>
                        {activeTopics.map((opt, i) => (
                          <option key={opt.id || i} value={opt.optionValue}>
                            {opt.optionLabel}
                          </option>
                        ))}
                      </select>
                      {/* Custom dropdown arrow */}
                      <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                        <svg className="w-4 h-4 text-redrose-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                        </svg>
                      </div>
                    </div>
                  ) : field.fieldType === 'textarea' ? (
                    /* Textarea */
                    <textarea
                      value={formData[field.fieldName] || ''}
                      onChange={(e) => handleChange(field.fieldName, e.target.value)}
                      required={field.isRequired}
                      placeholder={field.placeholder}
                      rows={5}
                      className="w-full px-4 py-3 bg-[#f5f3ef] border-0 text-sm text-gray-800 placeholder-gray-400 resize-none focus:outline-none focus:ring-1 focus:ring-redrose-600/30 transition-all"
                    />
                  ) : (
                    /* Text, Email, Tel, Number inputs */
                    <input
                      type={field.fieldType || 'text'}
                      value={formData[field.fieldName] || ''}
                      onChange={(e) => handleChange(field.fieldName, e.target.value)}
                      required={field.isRequired}
                      placeholder={field.placeholder}
                      className="w-full px-4 py-3 bg-[#f5f3ef] border-0 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-redrose-600/30 transition-all"
                    />
                  )}
                </div>
              ))}

              {/* Error */}
              {error && (
                <div className="bg-red-50 border border-red-200 rounded-lg px-4 py-3">
                  <p className="text-red-600 text-sm">{error}</p>
                </div>
              )}

              {/* Submit Button — matches PDF exactly */}
              <button
                type="submit"
                disabled={submitting}
                className="w-full py-4 bg-redrose-800 hover:bg-redrose-900 text-white text-sm font-bold tracking-[0.2em] uppercase transition-colors disabled:opacity-60 cursor-pointer"
              >
                {submitting ? (
                  <span className="flex items-center justify-center gap-2">
                    <span className="animate-spin rounded-full h-4 w-4 border-2 border-white/30 border-t-white" />
                    SENDING...
                  </span>
                ) : (
                  'S E N D'
                )}
              </button>
            </form>
          </div>

          {/* Bottom padding */}
          <div className="h-12 sm:h-16" />
        </div>
      </div>
    </div>
  )
}

export default ContactFormSection