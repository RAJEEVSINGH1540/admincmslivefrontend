// src/components/vision/VisionCommitment.jsx
import { useState, useEffect, useRef } from 'react'

const COMMITMENT_ICONS = {
  user: (
    <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
    </svg>
  ),
  globe: (
    <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" />
    </svg>
  ),
  heart: (
    <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
    </svg>
  ),
}

const DEFAULT_COMMITMENT_ICON = (
  <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0112 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0112 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.746 3.746 0 011.043 3.296A3.745 3.745 0 0121 12z" />
  </svg>
)

export default function VisionCommitment({ data }) {
  const [isVisible, setIsVisible] = useState(false)
  const [activeTab, setActiveTab] = useState(0)
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true) },
      { threshold: 0.2 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  const commitments = data.commitments || []
  if (commitments.length === 0) return null

  const getIcon = (name) => COMMITMENT_ICONS[name] || DEFAULT_COMMITMENT_ICON

  return (
    <div ref={sectionRef} className="py-24 sm:py-32 bg-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-redrose-50/50 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <div className={`text-center max-w-3xl mx-auto mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
          {data.commitmentBadge && (
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-redrose-100 text-redrose-700 text-sm font-semibold mb-6">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0112 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0112 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.746 3.746 0 011.043 3.296A3.745 3.745 0 0121 12z" />
              </svg>
              {data.commitmentBadge}
            </div>
          )}
          {data.commitmentHeading && (
            <h2 className="text-4xl sm:text-5xl font-black text-gray-900 mb-6">{data.commitmentHeading}</h2>
          )}
          {data.commitmentSubtitle && (
            <p className="text-gray-600 text-lg leading-relaxed">{data.commitmentSubtitle}</p>
          )}
        </div>

        {/* Tabs */}
        <div className={`flex flex-wrap justify-center gap-3 mb-12 transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          {commitments.map((c, idx) => (
            <button key={idx} onClick={() => setActiveTab(idx)}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm transition-all duration-300 cursor-pointer ${
                activeTab === idx
                  ? 'bg-redrose-600 text-white shadow-lg shadow-redrose-500/25'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}>
              {getIcon(c.iconName)}
              {c.title}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className={`transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
          {commitments.map((commitment, idx) => (
            <div key={idx} className={`transition-all duration-500 ${activeTab === idx ? 'opacity-100 scale-100 block' : 'opacity-0 scale-95 hidden'}`}>
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                {/* Left */}
                <div>
                  <div className="w-16 h-16 bg-gradient-to-br from-redrose-500 to-redrose-700 rounded-2xl flex items-center justify-center text-white mb-6 shadow-xl shadow-redrose-500/25">
                    {getIcon(commitment.iconName)}
                  </div>
                  <h3 className="text-3xl font-black text-gray-900 mb-4">{commitment.title}</h3>
                  <p className="text-gray-600 text-lg leading-relaxed mb-8">{commitment.description}</p>

                  {/* Quote */}
                  {data.commitmentQuote && (
                    <div className="relative p-6 bg-gray-50 rounded-2xl border-l-4 border-redrose-500">
                      <svg className="absolute top-4 right-4 w-8 h-8 text-redrose-200" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10H14.017zM0 21v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151C7.563 6.068 6 8.789 6 11h4v10H0z" />
                      </svg>
                      <div className="text-gray-700 italic leading-relaxed prose prose-sm max-w-none" dangerouslySetInnerHTML={{ __html: data.commitmentQuote }} />
                      {data.commitmentQuoteAuthor && (
                        <p className="text-redrose-600 font-semibold mt-3 text-sm">{data.commitmentQuoteAuthor}</p>
                      )}
                    </div>
                  )}
                </div>

                {/* Right - Checklist */}
                {commitment.items?.length > 0 && (
                  <div className="bg-gradient-to-br from-gray-50 to-white rounded-3xl border border-gray-200 p-8 sm:p-10">
                    <h4 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
                      <div className="w-8 h-8 bg-redrose-100 rounded-lg flex items-center justify-center">
                        <svg className="w-4 h-4 text-redrose-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </div>
                      What This Means For You
                    </h4>
                    <div className="space-y-4">
                      {commitment.items.map((item, itemIdx) => (
                        <div key={itemIdx} className="flex items-start gap-4 p-4 bg-white rounded-xl border border-gray-100 hover:border-redrose-200 hover:shadow-md transition-all duration-300">
                          <div className="flex-shrink-0 w-6 h-6 bg-green-100 rounded-full flex items-center justify-center mt-0.5">
                            <svg className="w-3.5 h-3.5 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                            </svg>
                          </div>
                          <span className="text-gray-700 font-medium">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}