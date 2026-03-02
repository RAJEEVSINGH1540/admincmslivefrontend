// src/components/vision/VisionHero.jsx
import { useState, useEffect } from 'react'

export default function VisionHero({ data }) {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 200)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-white">
      {/* Subtle grid */}
      <div className="absolute inset-0 opacity-[0.04]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(rgba(0,0,0,0.3) 1px, transparent 1px),
              linear-gradient(90deg, rgba(0,0,0,0.3) 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      {/* Floating accents */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-redrose-600/5 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-redrose-600/4 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      <div className="absolute top-1/2 left-1/3 w-48 h-48 bg-redrose-600/3 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '2s' }} />

      {/* Decorative circles */}
      <div className="absolute top-0 right-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-1/2 -right-1/4 w-[800px] h-[800px] border border-gray-200/60 rounded-full" />
        <div className="absolute -top-1/2 -right-1/4 w-[1000px] h-[1000px] border border-gray-200/40 rounded-full" />
        <div className="absolute -top-1/2 -right-1/4 w-[1200px] h-[1200px] border border-gray-200/20 rounded-full" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Badge */}
        {data.heroBadgeText && (
          <div
            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-redrose-600/30 bg-redrose-600/5 mb-8 transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <div className="w-2 h-2 bg-redrose-600 rounded-full animate-pulse" />
            <span className="text-redrose-600 text-sm font-semibold tracking-widest uppercase">
              {data.heroBadgeText}
            </span>
          </div>
        )}

        {/* Main heading */}
        <h1
          className={`text-5xl sm:text-6xl lg:text-8xl font-black text-gray-900 leading-[0.9] tracking-tight mb-8 transition-all duration-1000 delay-200 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
          }`}
        >
          {data.heroHeading1}
          <br />
          <span className="relative inline-block mt-2">
            <span className="relative z-10 text-redrose-600">
              {data.heroHighlightWord}
            </span>
            <span className="absolute bottom-2 left-0 w-full h-4 bg-redrose-600/10 -skew-x-6" />
          </span>
          {data.heroHeading2 && ` ${data.heroHeading2}`}
        </h1>

        {/* Subtitle */}
        {data.heroSubtitle && (
          <div
            className={`max-w-2xl mx-auto text-lg sm:text-xl text-gray-600 leading-relaxed mb-12 transition-all duration-1000 delay-400 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
            }`}
            dangerouslySetInnerHTML={{ __html: data.heroSubtitle }}
          />
        )}

        {/* Divider */}
        <div
          className={`flex items-center justify-center gap-4 mb-12 transition-all duration-1000 delay-500 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="w-16 h-px bg-gray-300" />
          <div className="w-3 h-3 border-2 border-redrose-600 rotate-45" />
          <div className="w-16 h-px bg-gray-300" />
        </div>

        {/* Scroll indicator */}
        {data.heroScrollText && (
          <div
            className={`flex flex-col items-center gap-3 transition-all duration-1000 delay-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <span className="text-gray-400 text-xs tracking-[0.3em] uppercase">
              {data.heroScrollText}
            </span>
            <div className="w-px h-16 bg-gradient-to-b from-redrose-600 to-transparent relative">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2 h-2 bg-redrose-600 rounded-full animate-bounce" />
            </div>
          </div>
        )}
      </div>

      {/* Bottom accent */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-redrose-600/30 to-transparent" />
    </div>
  )
}