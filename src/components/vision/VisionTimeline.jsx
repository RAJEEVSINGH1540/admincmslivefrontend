// src/components/vision/VisionTimeline.jsx
import { useState, useEffect, useRef } from 'react'

function TimelineItem({ milestone, idx, total, isVisible }) {
  const isLeft = milestone.side === 'left'

  return (
    <div
      className={`relative flex items-center mb-12 last:mb-0 transition-all duration-700 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
      }`}
      style={{ transitionDelay: `${idx * 150}ms` }}
    >
      {/* Desktop */}
      <div className="hidden lg:grid lg:grid-cols-[1fr_auto_1fr] gap-8 w-full items-center">
        <div className={`${isLeft ? '' : 'order-3'}`}>
          {isLeft && (
            <div className="text-right p-6 bg-white rounded-2xl border border-gray-200 shadow-sm hover:shadow-lg hover:border-redrose-200 transition-all duration-300 group">
              <span className="text-4xl mb-3 block group-hover:scale-110 transition-transform duration-300">{milestone.icon}</span>
              <div className="text-redrose-600 text-sm font-bold tracking-wider mb-1">{milestone.year}</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{milestone.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{milestone.description}</p>
            </div>
          )}
        </div>
        <div className="flex flex-col items-center relative z-10">
          <div className="w-5 h-5 bg-redrose-500 rounded-full border-4 border-white shadow-lg shadow-redrose-500/30" />
        </div>
        <div className={`${isLeft ? 'order-3' : ''}`}>
          {!isLeft && (
            <div className="text-left p-6 bg-white rounded-2xl border border-gray-200 shadow-sm hover:shadow-lg hover:border-redrose-200 transition-all duration-300 group">
              <span className="text-4xl mb-3 block group-hover:scale-110 transition-transform duration-300">{milestone.icon}</span>
              <div className="text-redrose-600 text-sm font-bold tracking-wider mb-1">{milestone.year}</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{milestone.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{milestone.description}</p>
            </div>
          )}
        </div>
      </div>

      {/* Mobile */}
      <div className="lg:hidden flex gap-4 w-full">
        <div className="flex flex-col items-center">
          <div className="w-4 h-4 bg-redrose-500 rounded-full border-4 border-white shadow-lg shadow-redrose-500/30 relative z-10" />
          {idx < total - 1 && <div className="w-0.5 h-full bg-redrose-200 mt-2" />}
        </div>
        <div className="flex-1 pb-8">
          <div className="p-5 bg-white rounded-2xl border border-gray-200 shadow-sm">
            <span className="text-3xl mb-2 block">{milestone.icon}</span>
            <div className="text-redrose-600 text-sm font-bold tracking-wider mb-1">{milestone.year}</div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">{milestone.title}</h3>
            <p className="text-gray-600 text-sm leading-relaxed">{milestone.description}</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function VisionTimeline({ data }) {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true) },
      { threshold: 0.1 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  const milestones = data.milestones || []
  if (milestones.length === 0) return null

  return (
    <div ref={sectionRef} className="py-24 sm:py-32 bg-white relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className={`text-center max-w-3xl mx-auto mb-20 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
          {data.timelineBadge && (
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gray-100 text-gray-700 text-sm font-semibold mb-6">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {data.timelineBadge}
            </div>
          )}
          {data.timelineHeading && (
            <h2 className="text-4xl sm:text-5xl font-black text-gray-900 mb-6">{data.timelineHeading}</h2>
          )}
          {data.timelineSubtitle && (
            <p className="text-gray-600 text-lg leading-relaxed">{data.timelineSubtitle}</p>
          )}
        </div>

        {/* Timeline */}
        <div className="relative">
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-redrose-300 via-redrose-500 to-redrose-300 -translate-x-1/2" />
          {milestones.map((milestone, idx) => (
            <TimelineItem key={idx} milestone={milestone} idx={idx} total={milestones.length} isVisible={isVisible} />
          ))}
        </div>
      </div>
    </div>
  )
}