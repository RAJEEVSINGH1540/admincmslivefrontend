// src/components/mediaEvents/PressReleases.jsx
import { useState, useEffect, useRef } from 'react'

export default function PressReleases({ data }) {
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef(null)
  useEffect(() => { const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) setIsVisible(true) }, { threshold: 0.1 }); if (ref.current) o.observe(ref.current); return () => o.disconnect() }, [])

  const items = data.pressReleases || []
  if (!items.length) return null

  return (
    <div ref={ref} className="py-24 sm:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center max-w-3xl mx-auto mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
          {data.pressBadge && <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-redrose-100 text-redrose-700 text-sm font-semibold mb-6"><svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" /></svg>{data.pressBadge}</div>}
          {data.pressHeading && <h2 className="text-4xl sm:text-5xl font-black text-gray-900 mb-6">{data.pressHeading}</h2>}
          {data.pressSubtitle && <p className="text-gray-600 text-lg">{data.pressSubtitle}</p>}
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {items.map((p, idx) => (
            <div key={idx} className={`group bg-white rounded-2xl border border-gray-200 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`} style={{ transitionDelay: `${idx * 150}ms` }}>
              {p.imageUrl && <div className="relative h-48 overflow-hidden"><img src={p.imageUrl} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" /><div className="absolute top-3 left-3"><span className="text-xs px-3 py-1 rounded-full font-bold text-white" style={{ backgroundColor: p.tagColor || '#6b7280' }}>{p.category}</span></div></div>}
              <div className="p-6">
                <div className="flex items-center gap-2 text-xs text-gray-500 mb-3"><svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>{p.date}</div>
                <h3 className="text-lg font-bold text-gray-900 mb-3 group-hover:text-redrose-600 transition-colors line-clamp-2">{p.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-4 line-clamp-3">{p.summary}</p>
                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <span className="text-xs text-gray-500 font-medium">{p.source}</span>
                  {p.sourceUrl && <a href={p.sourceUrl} className="text-redrose-600 text-xs font-bold hover:underline flex items-center gap-1">Read More<svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg></a>}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}