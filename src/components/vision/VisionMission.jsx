// src/components/vision/VisionMission.jsx
import { useState, useEffect, useRef } from 'react'

export default function VisionMission({ data }) {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true)
      },
      { threshold: 0.2 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  const pillars = data.visionPillars || []
  const metrics = data.missionMetrics || []

  return (
    <div ref={sectionRef} className="py-24 sm:py-32 bg-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/2 h-full opacity-[0.03]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 35px, #000 35px, #000 36px)`,
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Vision */}
          <div
            className={`transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-16'
            }`}
          >
            {data.visionLabel && (
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-px bg-redrose-600" />
                <span className="text-redrose-600 text-sm font-bold tracking-[0.2em] uppercase">
                  {data.visionLabel}
                </span>
              </div>
            )}
            {data.visionHeading && (
              <h2
                className="text-4xl sm:text-5xl font-black text-gray-900 leading-tight mb-6"
                dangerouslySetInnerHTML={{ __html: data.visionHeading }}
              />
            )}
            {data.visionDescription && (
              <div
                className="text-gray-600 text-lg leading-relaxed mb-8 prose prose-lg max-w-none"
                dangerouslySetInnerHTML={{ __html: data.visionDescription }}
              />
            )}

            {pillars.length > 0 && (
              <div className="space-y-4">
                {pillars.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-4 p-4 rounded-xl bg-gray-50 border border-gray-100 hover:border-redrose-200 hover:bg-redrose-50/50 transition-all duration-300 group cursor-default"
                  >
                    <span className="text-2xl group-hover:scale-110 transition-transform duration-300">
                      {item.icon}
                    </span>
                    <span className="text-gray-700 font-medium">{item.text}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Mission */}
          <div
            className={`transition-all duration-1000 delay-300 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-16'
            }`}
          >
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-br from-redrose-500/5 to-redrose-600/10 rounded-3xl -rotate-2" />
              <div className="absolute -inset-4 bg-gradient-to-tl from-redrose-500/5 to-transparent rounded-3xl rotate-1" />

              <div className="relative bg-white rounded-2xl shadow-xl border border-gray-100 p-8 sm:p-10">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-14 h-14 bg-gradient-to-br from-redrose-500 to-redrose-700 rounded-2xl flex items-center justify-center shadow-lg shadow-redrose-500/25">
                    <svg
                      className="w-7 h-7 text-white"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M13 10V3L4 14h7v7l9-11h-7z"
                      />
                    </svg>
                  </div>
                  <div>
                    {data.missionLabel && (
                      <span className="text-redrose-600 text-sm font-bold tracking-[0.2em] uppercase block">
                        {data.missionLabel}
                      </span>
                    )}
                    {data.missionHeading && (
                      <h3 className="text-2xl font-black text-gray-900">
                        {data.missionHeading}
                      </h3>
                    )}
                  </div>
                </div>

                {data.missionDescription && (
                  <div
                    className="text-gray-600 text-lg leading-relaxed mb-8 prose prose-lg max-w-none"
                    dangerouslySetInnerHTML={{ __html: data.missionDescription }}
                  />
                )}

                {metrics.length > 0 && (
                  <div className="grid grid-cols-2 gap-4">
                    {metrics.map((metric, idx) => (
                      <div
                        key={idx}
                        className="p-4 rounded-xl text-center hover:scale-105 transition-transform duration-300"
                        style={{
                          backgroundColor: metric.bgColor || '#f9fafb',
                          color: metric.textColor || '#374151',
                          border: `1px solid ${metric.borderColor || '#e5e7eb'}`,
                        }}
                      >
                        <div className="text-xl font-black">{metric.value}</div>
                        <div className="text-xs font-medium mt-1 opacity-80">
                          {metric.label}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}