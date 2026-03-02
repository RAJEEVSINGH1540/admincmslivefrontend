// src/components/mediaEvents/EventsSection.jsx
import { useState, useEffect, useRef } from 'react'

export default function EventsSection({ data }) {
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef(null)
  useEffect(() => { const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) setIsVisible(true) }, { threshold: 0.1 }); if (ref.current) o.observe(ref.current); return () => o.disconnect() }, [])

  const items = data.events || []
  if (!items.length) return null

  return (
    <div ref={ref} className="py-24 sm:py-32 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center max-w-3xl mx-auto mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
          {data.eventsBadge && <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-redrose-100 text-redrose-700 text-sm font-semibold mb-6"><svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>{data.eventsBadge}</div>}
          {data.eventsHeading && <h2 className="text-4xl sm:text-5xl font-black text-gray-900 mb-6">{data.eventsHeading}</h2>}
          {data.eventsSubtitle && <p className="text-gray-600 text-lg">{data.eventsSubtitle}</p>}
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {items.map((e, idx) => (
            <div key={idx} className={`group bg-white rounded-2xl border border-gray-200 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`} style={{ transitionDelay: `${idx * 150}ms` }}>
              <div className="relative h-48 overflow-hidden">
                {e.imageUrl && <img src={e.imageUrl} alt={e.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />}
                <div className="absolute top-3 left-3"><span className="text-xs px-3 py-1 rounded-full font-bold text-white capitalize" style={{ backgroundColor: e.statusColor || '#6b7280' }}>{e.status}</span></div>
              </div>
              <div className="p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-redrose-600 transition-colors">{e.title}</h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">{e.description}</p>
                <div className="space-y-2 text-sm text-gray-500">
                  <div className="flex items-center gap-2"><svg className="w-4 h-4 text-redrose-600 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>{e.date}{e.time && ` · ${e.time}`}</div>
                  <div className="flex items-center gap-2"><svg className="w-4 h-4 text-redrose-600 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>{e.location}</div>
                </div>
                {e.registerUrl && <a href={e.registerUrl} className="mt-4 inline-flex items-center gap-2 px-5 py-2.5 bg-redrose-600 hover:bg-redrose-700 text-white text-sm font-bold rounded-xl transition-all hover:-translate-y-0.5">Register Now<svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg></a>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}