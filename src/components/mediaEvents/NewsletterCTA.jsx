// src/components/mediaEvents/NewsletterCTA.jsx
import { useState, useEffect, useRef } from 'react'

export default function NewsletterCTA({ data }) {
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef(null)
  useEffect(() => { const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) setIsVisible(true) }, { threshold: 0.3 }); if (ref.current) o.observe(ref.current); return () => o.disconnect() }, [])

  return (
    <div ref={ref} className="py-24 sm:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`relative rounded-3xl overflow-hidden border border-gray-200 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
          <div className="absolute inset-0 bg-gradient-to-br from-white via-gray-50 to-redrose-50/30" />
          <div className="absolute inset-0 opacity-[0.03]"><div className="h-full w-full" style={{ backgroundImage: `linear-gradient(rgba(0,0,0,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.2) 1px, transparent 1px)`, backgroundSize: '40px 40px' }} /></div>
          <div className="absolute top-0 left-0 w-32 h-32 border-l-2 border-t-2 border-redrose-600/20 rounded-tl-3xl" />
          <div className="absolute bottom-0 right-0 w-32 h-32 border-r-2 border-b-2 border-redrose-600/20 rounded-br-3xl" />
          <div className="relative z-10 px-8 sm:px-16 py-16 sm:py-20 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-redrose-600/10 border border-redrose-600/20 rounded-2xl mb-6">
              <svg className="w-8 h-8 text-redrose-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" /></svg>
            </div>
            {(data.ctaHeading || data.ctaHighlightText) && <h2 className="text-3xl sm:text-5xl font-black text-gray-900 mb-4">{data.ctaHeading} <span className="text-redrose-600">{data.ctaHighlightText}</span></h2>}
            <div className="flex items-center justify-center gap-3 mb-6"><div className="w-12 h-px bg-gray-300" /><div className="w-2.5 h-2.5 bg-redrose-600 rotate-45" /><div className="w-12 h-px bg-gray-300" /></div>
            {data.ctaDescription && <div className="max-w-xl mx-auto text-gray-600 text-lg mb-8 prose max-w-none" dangerouslySetInnerHTML={{ __html: data.ctaDescription }} />}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 max-w-lg mx-auto">
              <input type="email" placeholder={data.ctaPlaceholder || 'Enter your email'} className="w-full sm:flex-1 px-5 py-3.5 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-redrose-600/20 focus:border-redrose-600" />
              <button className="w-full sm:w-auto px-8 py-3.5 bg-redrose-600 hover:bg-redrose-700 text-white font-bold text-sm rounded-xl shadow-lg shadow-redrose-600/20 hover:shadow-redrose-600/30 transition-all hover:-translate-y-0.5">{data.ctaButtonText || 'Subscribe'}</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}