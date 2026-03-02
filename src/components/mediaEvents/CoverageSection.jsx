// src/components/mediaEvents/CoverageSection.jsx
import { useState, useEffect, useRef } from 'react'

export default function CoverageSection({ data }) {
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef(null)
  useEffect(() => { const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) setIsVisible(true) }, { threshold: 0.1 }); if (ref.current) o.observe(ref.current); return () => o.disconnect() }, [])

  const items = data.coverages || []
  if (!items.length) return null

  return (
    <div ref={ref} className="py-24 sm:py-32 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center max-w-3xl mx-auto mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
          {data.coverageBadge && <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-redrose-100 text-redrose-700 text-sm font-semibold mb-6"><svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" /></svg>{data.coverageBadge}</div>}
          {data.coverageHeading && <h2 className="text-4xl sm:text-5xl font-black text-gray-900 mb-6">{data.coverageHeading}</h2>}
          {data.coverageSubtitle && <p className="text-gray-600 text-lg">{data.coverageSubtitle}</p>}
        </div>
        <div className="space-y-4 max-w-4xl mx-auto">
          {items.map((c, idx) => (
            <a key={idx} href={c.articleUrl || '#'} target="_blank" rel="noopener noreferrer" className={`group flex items-start gap-5 bg-white rounded-2xl border border-gray-200 p-6 hover:shadow-lg hover:border-redrose-200 transition-all duration-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{ transitionDelay: `${idx * 100}ms` }}>
              <div className="w-14 h-14 bg-gray-100 rounded-xl flex items-center justify-center shrink-0 group-hover:bg-redrose-50 transition-colors">
                {c.logoUrl ? <img src={c.logoUrl} alt={c.outlet} className="w-8 h-8 object-contain" /> : <span className="text-lg font-black text-gray-400 group-hover:text-redrose-600 transition-colors">{c.outlet?.charAt(0)}</span>}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1"><span className="text-xs font-bold text-redrose-600">{c.outlet}</span><span className="text-xs text-gray-400">·</span><span className="text-xs text-gray-400">{c.date}</span></div>
                <h3 className="text-base font-bold text-gray-900 group-hover:text-redrose-600 transition-colors mb-1">{c.title}</h3>
                <p className="text-sm text-gray-600 line-clamp-2">{c.excerpt}</p>
              </div>
              <svg className="w-5 h-5 text-gray-300 group-hover:text-redrose-600 shrink-0 mt-1 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
            </a>
          ))}
        </div>
      </div>
    </div>
  )
}