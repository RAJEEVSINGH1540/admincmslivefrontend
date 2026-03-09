// src/components/journey/JourneyTimeline.jsx
import { useState, useRef, useEffect, useCallback } from 'react'
import axiosInstance from '../../api/axiosInstance'

const resolveUrl = (path) => {
  if (!path) return ''
  if (path.startsWith('http')) return path
  return `${axiosInstance.defaults.baseURL?.replace('/api', '')}${path}`
}

const JourneyTimeline = ({ config, milestones }) => {
  const [activeIdx, setActiveIdx] = useState(0)
  const [isTransitioning, setIsTransitioning] = useState(false)
  const [touchStart, setTouchStart] = useState(null)
  const eraScrollRef = useRef(null)
  const autoPlayRef = useRef(null)
  const [isPaused, setIsPaused] = useState(false)
  const hasMounted = useRef(false) // Track if component has mounted

  const eras = []
  const eraSet = new Set()
  milestones.forEach((m) => {
    if (!eraSet.has(m.era)) {
      eraSet.add(m.era)
      eras.push(m.era)
    }
  })

  const current = milestones[activeIdx]
  const currentEraIdx = eras.indexOf(current?.era)

  const goTo = useCallback(
    (idx) => {
      if (idx < 0 || idx >= milestones.length || idx === activeIdx || isTransitioning) return
      setIsTransitioning(true)
      setTimeout(() => {
        setActiveIdx(idx)
        setTimeout(() => setIsTransitioning(false), 50)
      }, 300)
    },
    [activeIdx, milestones.length, isTransitioning]
  )

  const goPrev = () => goTo(activeIdx - 1)
  const goNext = () => goTo(activeIdx + 1)

  const goToEra = (era) => {
    const idx = milestones.findIndex((m) => m.era === era)
    if (idx !== -1) goTo(idx)
  }

  // Auto-play
  useEffect(() => {
    if (isPaused) return
    autoPlayRef.current = setInterval(() => {
      setActiveIdx((prev) => {
        const next = prev + 1
        return next >= milestones.length ? 0 : next
      })
    }, 6000)
    return () => clearInterval(autoPlayRef.current)
  }, [isPaused, milestones.length])

  // Keyboard navigation
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'ArrowLeft') goPrev()
      if (e.key === 'ArrowRight') goNext()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [activeIdx])

  // Touch swipe
  const handleTouchStart = (e) => setTouchStart(e.touches[0].clientX)
  const handleTouchEnd = (e) => {
    if (touchStart === null) return
    const diff = touchStart - e.changedTouches[0].clientX
    if (Math.abs(diff) > 50) {
      if (diff > 0) goNext()
      else goPrev()
    }
    setTouchStart(null)
  }

  // Mark as mounted after first render
  useEffect(() => {
    hasMounted.current = true
  }, [])

  // Scroll active era dot into view — ONLY after user interaction, NOT on mount/reload
  useEffect(() => {
    if (!hasMounted.current) return // Skip on initial mount
    if (!eraScrollRef.current) return

    const activeBtn = eraScrollRef.current.querySelector('[data-active-era="true"]')
    if (activeBtn) {
      // Scroll only within the era container, not the whole page
      const container = eraScrollRef.current.querySelector('.overflow-x-auto')
      if (container) {
        const btnLeft = activeBtn.offsetLeft
        const btnWidth = activeBtn.offsetWidth
        const containerWidth = container.offsetWidth
        const scrollLeft = btnLeft - containerWidth / 2 + btnWidth / 2
        container.scrollTo({ left: scrollLeft, behavior: 'smooth' })
      }
    }
  }, [currentEraIdx])

  if (!current) return null

  return (
    <div
      className="w-full bg-white py-12 sm:py-16 lg:py-20"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-gray-900 tracking-tight leading-tight mb-3 sm:mb-4">
            {config?.sectionHeading || 'KEY MOMENTS IN OUR JOURNEY'}
          </h2>
          <p className="text-sm sm:text-base text-gray-500 max-w-3xl mx-auto leading-relaxed">
            {config?.sectionSubtext ||
              'A legacy of relentless pursuit for world-class quality. These key moments capture all that we stand for.'}
          </p>
        </div>

        {/* Era Timeline Bar */}
        <div className="relative flex items-center mb-6 sm:mb-8">
          <button
            onClick={goPrev}
            disabled={activeIdx === 0}
            aria-label="Previous milestone"
            className="size-9 sm:size-10 rounded-full bg-gray-200/80 hover:bg-gray-300 flex items-center justify-center transition-all duration-300 disabled:opacity-25 disabled:cursor-not-allowed cursor-pointer shrink-0 z-10 backdrop-blur-sm"
          >
            <svg className="size-4 sm:size-5 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <div className="flex-1 relative mx-3 sm:mx-5 overflow-hidden" ref={eraScrollRef}>
            <div className="absolute left-0 right-0 top-[18px] sm:top-[20px] h-[2px] bg-gray-200 z-0" />
            <div
              className="absolute left-0 top-[18px] sm:top-[20px] h-[2px] bg-redrose-600 z-[1] transition-all duration-700 ease-in-out"
              style={{
                width: eras.length > 1 ? `${(currentEraIdx / (eras.length - 1)) * 100}%` : '0%',
              }}
            />

            <div className="relative z-10 flex items-start justify-between overflow-x-auto scrollbar-hide py-1">
              {eras.map((era, idx) => {
                const isActive = currentEraIdx === idx
                const isPast = idx < currentEraIdx
                return (
                  <button
                    key={era}
                    data-active-era={isActive ? 'true' : 'false'}
                    onClick={() => goToEra(era)}
                    className="flex flex-col items-center cursor-pointer group shrink-0 min-w-[80px] sm:min-w-[100px] px-1"
                    aria-label={`Go to era ${era}`}
                  >
                    <div
                      className={`size-3.5 sm:size-4 rounded-full border-[2.5px] transition-all duration-500 ${
                        isActive
                          ? 'bg-redrose-600 border-redrose-600 scale-[1.5] shadow-lg shadow-redrose-600/40'
                          : isPast
                            ? 'bg-redrose-600 border-redrose-600 scale-100'
                            : 'bg-gray-300 border-gray-300 group-hover:border-gray-400 group-hover:scale-110'
                      }`}
                    />
                    <span
                      className={`text-[10px] sm:text-xs mt-2.5 font-semibold transition-all duration-300 whitespace-nowrap ${
                        isActive
                          ? 'text-redrose-600 scale-105'
                          : isPast
                            ? 'text-gray-600'
                            : 'text-gray-400 group-hover:text-gray-600'
                      }`}
                    >
                      {era}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>

          <button
            onClick={goNext}
            disabled={activeIdx === milestones.length - 1}
            aria-label="Next milestone"
            className="size-9 sm:size-10 rounded-full bg-redrose-600 hover:bg-redrose-700 flex items-center justify-center transition-all duration-300 disabled:opacity-25 disabled:cursor-not-allowed cursor-pointer shrink-0 z-10 shadow-lg shadow-redrose-600/30"
          >
            <svg className="size-4 sm:size-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        {/* Main Image Carousel */}
        <div
          className="relative rounded-lg sm:rounded-xl overflow-hidden shadow-2xl group"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div className="relative w-full h-[280px] sm:h-[380px] md:h-[460px] lg:h-[520px] bg-gray-100">
            <img
              key={current.id}
              src={resolveUrl(current.image)}
              alt={current.title}
              className={`absolute inset-0 w-full h-full object-cover transition-all duration-500 ${
                isTransitioning ? 'opacity-0 scale-[1.02]' : 'opacity-100 scale-100'
              }`}
              onError={(e) => {
                e.target.src =
                  'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1200&h=600&fit=crop'
              }}
            />
          </div>

          <button
            onClick={goPrev}
            disabled={activeIdx === 0}
            aria-label="Previous"
            className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 size-10 sm:size-12 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center hover:bg-white/35 transition-all duration-300 disabled:opacity-0 cursor-pointer border border-white/25 opacity-0 group-hover:opacity-100"
          >
            <svg className="size-5 sm:size-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <button
            onClick={goNext}
            disabled={activeIdx === milestones.length - 1}
            aria-label="Next"
            className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 size-10 sm:size-12 rounded-full bg-redrose-600/75 backdrop-blur-md flex items-center justify-center hover:bg-redrose-600/90 transition-all duration-300 disabled:opacity-0 cursor-pointer shadow-xl border border-redrose-500/30 opacity-0 group-hover:opacity-100"
          >
            <svg className="size-5 sm:size-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent">
            <div className="px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
              <div className="flex items-start gap-3 sm:gap-5">
                <div className="shrink-0">
                  <div className="bg-redrose-600 text-white px-3 sm:px-5 py-2 sm:py-3 rounded-md sm:rounded-lg shadow-lg shadow-redrose-600/40">
                    <span className="font-extrabold text-lg sm:text-2xl lg:text-3xl tracking-tight leading-none">
                      {current.year}
                    </span>
                  </div>
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="text-white font-extrabold text-sm sm:text-base lg:text-lg uppercase tracking-wider mb-1 sm:mb-1.5 leading-tight">
                    {current.title}
                  </h3>
                  <p className="text-white/75 text-xs sm:text-sm lg:text-base leading-relaxed line-clamp-2 sm:line-clamp-3">
                    {current.description}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Dot Indicators */}
        {/* <div className="flex justify-center items-center gap-1.5 sm:gap-2 mt-5 sm:mt-6">
          {milestones.map((_, idx) => (
            <button
              key={idx}
              onClick={() => goTo(idx)}
              aria-label={`Go to milestone ${idx + 1}`}
              className={`rounded-full transition-all duration-400 cursor-pointer ${
                idx === activeIdx
                  ? 'w-6 sm:w-8 h-2 sm:h-2.5 bg-redrose-600 shadow-sm shadow-redrose-600/30'
                  : 'size-2 sm:size-2.5 bg-gray-300 hover:bg-gray-400'
              }`}
            />
          ))}
        </div> */}

        {/* <p className="text-center text-[10px] sm:text-xs text-gray-400 mt-2 font-medium tracking-wide">
          <span className="text-redrose-600 font-bold">{activeIdx + 1}</span>
          <span className="mx-1">/</span>
          <span>{milestones.length}</span>
        </p> */}
      </div>
    </div>
  )
}

export default JourneyTimeline