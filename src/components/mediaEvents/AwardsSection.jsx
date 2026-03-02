// src/components/mediaEvents/AwardsSection.jsx
import { useState, useEffect, useRef } from 'react'

export default function AwardsSection({ data }) {
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef(null)
  useEffect(() => { const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) setIsVisible(true) }, { threshold: 0.1 }); if (ref.current) o.observe(ref.current); return () => o.disconnect() }, [])

  const items = data.awards || []
  if (!items.length) return null

  return (
    <div ref={ref} className="py-24 sm:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center max-w-3xl mx-auto mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
          {data.awardsBadge && <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-redrose-100 text-redrose-700 text-sm font-semibold mb-6"><svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" /></svg>{data.awardsBadge}</div>}
          {data.awardsHeading && <h2 className="text-4xl sm:text-5xl font-black text-gray-900 mb-6">{data.awardsHeading}</h2>}
          {data.awardsSubtitle && <p className="text-gray-600 text-lg">{data.awardsSubtitle}</p>}
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((a, idx) => (
            <div key={idx} className={`group bg-white rounded-2xl border border-gray-200 p-6 text-center hover:shadow-xl hover:-translate-y-1 transition-all duration-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`} style={{ transitionDelay: `${idx * 100}ms`, borderTopWidth: '4px', borderTopColor: a.accentColor || '#e5e7eb' }}>
              <div className="w-16 h-16 rounded-2xl mx-auto mb-4 flex items-center justify-center" style={{ backgroundColor: `${a.accentColor}15` }}>
                <svg className="w-8 h-8" style={{ color: a.accentColor || '#6b7280' }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M16.5 18.75h-9m9 0a3 3 0 013 3h-15a3 3 0 013-3m9 0v-3.375c0-.621-.503-1.125-1.125-1.125h-.871M7.5 18.75v-3.375c0-.621.504-1.125 1.125-1.125h.872m5.007 0H9.497m5.007 0a7.454 7.454 0 01-.982-3.172M9.497 14.25a7.454 7.454 0 00.981-3.172M5.25 4.236c-.982.143-1.954.317-2.916.52A6.003 6.003 0 007.73 9.728M5.25 4.236V4.5c0 2.108.966 3.99 2.48 5.228M5.25 4.236V2.721C7.456 2.41 9.71 2.25 12 2.25c2.291 0 4.545.16 6.75.47v1.516M18.75 4.236c.982.143 1.954.317 2.916.52A6.003 6.003 0 0016.27 9.728M18.75 4.236V4.5c0 2.108-.966 3.99-2.48 5.228m0 0a6.023 6.023 0 01-2.77.896m5.25-5.896a6.023 6.023 0 00-2.77.896" /></svg>
              </div>
              <div className="text-sm font-bold mb-1" style={{ color: a.accentColor || '#6b7280' }}>{a.year}</div>
              <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-redrose-600 transition-colors">{a.title}</h3>
              <p className="text-gray-600 text-sm mb-3 line-clamp-3">{a.description}</p>
              <p className="text-xs text-gray-400 font-medium">{a.organization}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}