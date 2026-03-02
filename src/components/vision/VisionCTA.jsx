// src/components/vision/VisionCTA.jsx
import { useState, useEffect, useRef } from 'react'

export default function VisionCTA({ data }) {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true) },
      { threshold: 0.3 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  const trustBadges = data.trustBadges || []

  return (
    <div ref={sectionRef} className="py-24 sm:py-32 bg-white relative overflow-hidden">
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-redrose-600/[0.03] rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-redrose-600/[0.03] rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`relative rounded-3xl overflow-hidden border border-gray-200 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
          <div className="absolute inset-0 bg-gradient-to-br from-white via-gray-50 to-redrose-50/30" />

          {/* Grid pattern */}
          <div className="absolute inset-0 opacity-[0.03]">
            <div className="h-full w-full" style={{
              backgroundImage: `linear-gradient(rgba(0,0,0,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.2) 1px, transparent 1px)`,
              backgroundSize: '40px 40px',
            }} />
          </div>

          {/* Corner accents */}
          <div className="absolute top-0 left-0 w-32 h-32 border-l-2 border-t-2 border-redrose-600/20 rounded-tl-3xl" />
          <div className="absolute bottom-0 right-0 w-32 h-32 border-r-2 border-b-2 border-redrose-600/20 rounded-br-3xl" />

          <div className="relative z-10 px-8 sm:px-16 py-16 sm:py-24 text-center">
            {/* Icon */}
            <div className="inline-flex items-center justify-center w-20 h-20 bg-redrose-600/10 border border-redrose-600/20 rounded-3xl mb-8">
              <svg className="w-10 h-10 text-redrose-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21m-3.75 3H21m-3.75 3H21" />
              </svg>
            </div>

            {/* Heading */}
            {(data.ctaHeading1 || data.ctaHighlightText) && (
              <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black text-gray-900 leading-tight mb-6">
                {data.ctaHeading1}
                {data.ctaHighlightText && (
                  <>
                    <br />
                    <span className="text-redrose-600">{data.ctaHighlightText}</span>
                  </>
                )}
              </h2>
            )}

            {/* Divider */}
            <div className="flex items-center justify-center gap-3 mb-8">
              <div className="w-12 h-px bg-gray-300" />
              <div className="w-2.5 h-2.5 bg-redrose-600 rotate-45" />
              <div className="w-12 h-px bg-gray-300" />
            </div>

            {/* Description */}
            {data.ctaDescription && (
              <div className="max-w-2xl mx-auto text-gray-600 text-lg sm:text-xl leading-relaxed mb-10 prose prose-lg max-w-none"
                dangerouslySetInnerHTML={{ __html: data.ctaDescription }} />
            )}

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              {data.ctaPrimaryButtonText && (
                <a href={data.ctaPrimaryButtonLink || '#contact'}
                  className="group inline-flex items-center gap-3 px-8 py-4 bg-redrose-600 hover:bg-redrose-700 text-white font-bold text-lg rounded-xl shadow-lg shadow-redrose-600/20 hover:shadow-xl hover:shadow-redrose-600/30 transition-all duration-300 hover:-translate-y-0.5">
                  {data.ctaPrimaryButtonText}
                  <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                  </svg>
                </a>
              )}
              {data.ctaSecondaryButtonText && (
                <a href={data.ctaSecondaryButtonLink || '#gallery'}
                  className="group inline-flex items-center gap-3 px-8 py-4 bg-white border-2 border-gray-900 hover:bg-gray-900 hover:text-white text-gray-900 font-bold text-lg rounded-xl transition-all duration-300 hover:-translate-y-0.5">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909M3.75 21h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v13.5A1.5 1.5 0 003.75 21z" />
                  </svg>
                  {data.ctaSecondaryButtonText}
                </a>
              )}
            </div>

            {/* Trust Badges */}
            {trustBadges.length > 0 && (
              <div className="mt-16 pt-10 border-t border-gray-200">
                {data.ctaTrustLabel && (
                  <p className="text-gray-400 text-sm mb-6 tracking-wider uppercase">{data.ctaTrustLabel}</p>
                )}
                <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-12">
                  {trustBadges.map((badge, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-gray-500 hover:text-gray-900 transition-colors duration-300">
                      <svg className="w-5 h-5 text-redrose-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
                      </svg>
                      <span className="font-semibold text-sm">{badge.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}