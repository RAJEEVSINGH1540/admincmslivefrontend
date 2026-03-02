import { useState, useEffect, useRef, useCallback } from 'react'

const BASE_URL = 'http://localhost:8080'
const POLL_INTERVAL = 5000

// ─── useHomePage hook ────────────────────────────────────────────────────────
const useHomePage = () => {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const intervalRef = useRef(null)

  const fetchData = useCallback(async (showLoader = false) => {
    try {
      if (showLoader) setLoading(true)
      setError(null)
      const res = await fetch(`${BASE_URL}/api/home`)
      if (!res.ok) throw new Error('Failed to fetch home page data')
      const json = await res.json()
      // handle both { data: [...] } and raw array
      const list = json?.data ?? json
      if (Array.isArray(list) && list.length > 0) {
        setData(list[0])
      } else if (list && !Array.isArray(list) && list.id) {
        setData(list)
      } else {
        setData(null)
      }
    } catch (err) {
      setError(err.message || 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchData(true)
  }, [fetchData])

  // Live polling to reflect CMS changes in real-time
  useEffect(() => {
    intervalRef.current = setInterval(() => fetchData(false), POLL_INTERVAL)
    return () => clearInterval(intervalRef.current)
  }, [fetchData])

  return { data, loading, error, refetch: () => fetchData(true) }
}

// ─── Loader ─────────────────────────────────────────────────────────────────
const Loader = () => (
  <div className="min-h-screen flex items-center justify-center bg-white">
    <div className="text-center">
      <div className="relative mx-auto mb-6 size-12">
        <div className="absolute inset-0 rounded-full border-4 border-gray-100" />
        <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-redrose-600 animate-spin" />
      </div>
      <p className="text-sm font-medium text-gray-500 tracking-wide">Loading...</p>
    </div>
  </div>
)

// ─── ErrorState ──────────────────────────────────────────────────────────────
const ErrorState = ({ message, onRetry }) => (
  <div className="min-h-screen flex items-center justify-center bg-white px-4">
    <div className="text-center max-w-md">
      <div className="mx-auto mb-6 size-20 rounded-full bg-redrose-50 flex items-center justify-center">
        <svg className="size-10 text-redrose-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
            d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
        </svg>
      </div>
      <h2 className="text-2xl font-bold text-gray-900 mb-2">Unable to Load</h2>
      <p className="text-sm text-gray-500 mb-6 leading-relaxed">{message}</p>
      <button
        onClick={onRetry}
        className="px-8 py-3 bg-redrose-600 hover:bg-redrose-700 text-white text-sm font-medium rounded-lg shadow-lg shadow-redrose-600/25 transition-colors cursor-pointer"
      >
        Try Again
      </button>
    </div>
  </div>
)

// ─── HeroVideoSection ────────────────────────────────────────────────────────
const HeroVideoSection = ({ videoUrl, heading, paragraph }) => {
  const fullUrl = videoUrl
    ? videoUrl.startsWith('http') ? videoUrl : `${BASE_URL}${videoUrl}`
    : null

  if (!fullUrl) return null

  return (
    <section className="relative w-full aspect-video overflow-hidden bg-black">
      {/* Video */}
      <video
        key={fullUrl}
        src={fullUrl}
        className="absolute inset-0 w-full h-full object-cover"
        autoPlay
        muted
        loop
        playsInline
      />

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent pointer-events-none" />

      {/* Text overlay — bottom left */}
      {(heading || paragraph) && (
        <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-8 md:p-12 lg:p-16 z-10">
          <div className="max-w-full sm:max-w-[70%] md:max-w-[60%] lg:max-w-[50%]">
            {heading && (
              <div
                className="
                  text-white mb-2 sm:mb-3
                  overflow-hidden
                  [&>*]:!m-0 [&>*]:!mb-1
                  [&>*]:!leading-tight
                  [&>*]:!break-words
                  [&>*]:![overflow-wrap:anywhere]
                  [&_h1]:!text-xl [&_h1]:sm:!text-2xl [&_h1]:md:!text-3xl [&_h1]:lg:!text-4xl [&_h1]:xl:!text-5xl [&_h1]:!font-bold
                  [&_h2]:!text-lg [&_h2]:sm:!text-xl [&_h2]:md:!text-2xl [&_h2]:lg:!text-3xl [&_h2]:!font-bold
                  [&_h3]:!text-base [&_h3]:sm:!text-lg [&_h3]:md:!text-xl [&_h3]:lg:!text-2xl [&_h3]:!font-semibold
                  [&_h4]:!text-sm [&_h4]:sm:!text-base [&_h4]:md:!text-lg [&_h4]:!font-semibold
                  [&_p]:!text-sm [&_p]:sm:!text-base [&_p]:md:!text-lg
                  [&_span]:!text-inherit
                  [&_strong]:!font-bold
                  [&_em]:!italic
                  [&_a]:!text-redrose-300 [&_a]:!underline
                  [&_ul]:!pl-4 [&_ul]:!text-sm [&_ul]:sm:!text-base
                  [&_ol]:!pl-4 [&_ol]:!text-sm [&_ol]:sm:!text-base
                  [&_li]:!mb-0.5
                  [&_blockquote]:!border-l-2 [&_blockquote]:!border-white/40 [&_blockquote]:!pl-3 [&_blockquote]:!text-white/80 [&_blockquote]:!text-sm [&_blockquote]:sm:!text-base
                "
                dangerouslySetInnerHTML={{ __html: heading }}
              />
            )}
            {paragraph && (
              <div
                className="
                  text-white/80
                  overflow-hidden
                  [&>*]:!m-0 [&>*]:!mb-0.5
                  [&>*]:!leading-snug
                  [&>*]:!break-words
                  [&>*]:![overflow-wrap:anywhere]
                  [&_h1]:!text-base [&_h1]:sm:!text-lg [&_h1]:md:!text-xl [&_h1]:!font-bold
                  [&_h2]:!text-sm [&_h2]:sm:!text-base [&_h2]:md:!text-lg [&_h2]:!font-bold
                  [&_h3]:!text-sm [&_h3]:sm:!text-base [&_h3]:!font-semibold
                  [&_p]:!text-xs [&_p]:sm:!text-sm [&_p]:md:!text-base
                  [&_span]:!text-inherit
                  [&_strong]:!font-bold
                  [&_em]:!italic
                  [&_a]:!text-redrose-300 [&_a]:!underline
                  [&_ul]:!pl-3 [&_ul]:!text-xs [&_ul]:sm:!text-sm
                  [&_ol]:!pl-3 [&_ol]:!text-xs [&_ol]:sm:!text-sm
                  [&_li]:!mb-0
                  [&_blockquote]:!border-l-2 [&_blockquote]:!border-white/20 [&_blockquote]:!pl-2 [&_blockquote]:!text-white/60 [&_blockquote]:!text-xs [&_blockquote]:sm:!text-sm
                "
                dangerouslySetInnerHTML={{ __html: paragraph }}
              />
            )}
          </div>
        </div>
      )}
    </section>
  )
}

// ─── ContentVideoSection ─────────────────────────────────────────────────────
const ContentVideoSection = ({ videoUrl }) => {
  const fullUrl = videoUrl
    ? videoUrl.startsWith('http') ? videoUrl : `${BASE_URL}${videoUrl}`
    : null

  const videoRef = useRef(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [progress, setProgress] = useState(0)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)

  useEffect(() => {
    setIsPlaying(false)
    setProgress(0)
    setCurrentTime(0)
    setDuration(0)
  }, [fullUrl])

  const togglePlay = () => {
    if (!videoRef.current) return
    if (videoRef.current.paused) {
      videoRef.current.play()
      setIsPlaying(true)
    } else {
      videoRef.current.pause()
      setIsPlaying(false)
    }
  }

  const handleTimeUpdate = () => {
    if (!videoRef.current) return
    const ct = videoRef.current.currentTime
    const dur = videoRef.current.duration
    setCurrentTime(ct)
    setProgress(dur ? (ct / dur) * 100 : 0)
  }

  const handleLoadedMetadata = () => {
    if (videoRef.current) setDuration(videoRef.current.duration)
  }

  const handleSeek = (e) => {
    if (!videoRef.current || !duration) return
    const rect = e.currentTarget.getBoundingClientRect()
    videoRef.current.currentTime = ((e.clientX - rect.left) / rect.width) * duration
  }

  const formatTime = (s) => {
    if (!s || isNaN(s)) return '0:00'
    return `${Math.floor(s / 60)}:${Math.floor(s % 60).toString().padStart(2, '0')}`
  }

  if (!fullUrl) return null

  return (
    <section className="w-full py-12 sm:py-16 md:py-20 bg-white">
      <div className="mx-auto w-full sm:w-[85%] md:w-[80%] px-4 sm:px-0">
        {/* Video container */}
        <div className="relative rounded-2xl overflow-hidden bg-black aspect-video shadow-2xl">
          <video
            ref={videoRef}
            key={fullUrl}
            src={fullUrl}
            className="w-full h-full object-cover"
            playsInline
            onTimeUpdate={handleTimeUpdate}
            onLoadedMetadata={handleLoadedMetadata}
            onEnded={() => setIsPlaying(false)}
          />

          {/* Center play/pause button */}
          <button
            onClick={togglePlay}
            className="absolute inset-0 flex items-center justify-center bg-black/0 hover:bg-black/10 transition-all cursor-pointer group/btn"
            aria-label={isPlaying ? 'Pause video' : 'Play video'}
          >
            <div
              className={`
                w-14 h-14 sm:w-18 sm:h-18 md:w-20 md:h-20 rounded-full
                bg-white/90 backdrop-blur-sm
                flex items-center justify-center
                shadow-2xl shadow-black/30
                transition-all duration-300
                ${isPlaying
                  ? 'opacity-0 group-hover/btn:opacity-100 scale-90 group-hover/btn:scale-100'
                  : 'opacity-100 scale-100'}
              `}
            >
              {isPlaying ? (
                <svg className="w-6 h-6 sm:w-8 sm:h-8 text-black" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z" />
                </svg>
              ) : (
                <svg className="w-6 h-6 sm:w-8 sm:h-8 text-black ml-1" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
              )}
            </div>
          </button>
        </div>

        {/* Controls: play/pause + seek bar */}
        <div className="flex items-center gap-3 sm:gap-4 mt-4 px-1">
          {/* Play/Pause button */}
          <button
            onClick={togglePlay}
            className="w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center rounded-xl bg-gray-100 hover:bg-redrose-50 hover:text-redrose-600 transition-all cursor-pointer shrink-0"
            aria-label={isPlaying ? 'Pause' : 'Play'}
          >
            {isPlaying ? (
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z" />
              </svg>
            ) : (
              <svg className="w-4 h-4 ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
            )}
          </button>

          {/* Current time */}
          <span className="text-xs sm:text-sm text-gray-500 font-mono w-10 sm:w-12 shrink-0 text-center">
            {formatTime(currentTime)}
          </span>

          {/* Seek bar */}
          <div
            className="flex-1 h-2 sm:h-2.5 bg-gray-200 rounded-full cursor-pointer relative group/seek"
            onClick={handleSeek}
          >
            <div
              className="absolute left-0 top-0 h-full bg-redrose-600 rounded-full transition-[width] duration-100"
              style={{ width: `${progress}%` }}
            />
            {/* Seek handle */}
            <div
              className="absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-redrose-600 rounded-full shadow-md border-2 border-white opacity-0 group-hover/seek:opacity-100 transition-opacity pointer-events-none"
              style={{ left: `calc(${progress}% - 8px)` }}
            />
          </div>

          {/* Duration */}
          <span className="text-xs sm:text-sm text-gray-500 font-mono w-10 sm:w-12 shrink-0 text-center">
            {formatTime(duration)}
          </span>
        </div>
      </div>
    </section>
  )
}

// ─── HomePage ────────────────────────────────────────────────────────────────
const HomePage = () => {
  const { data, loading, error, refetch } = useHomePage()

  if (loading) return <Loader />
  if (error) return <ErrorState message={error} onRetry={refetch} />
  if (!data) return null

  const hasHeroVideo = !!data.heroVideoUrl
  const hasContentVideo = !!data.contentVideoUrl

  // If no content at all, render nothing (or you could show a placeholder)
  if (!hasHeroVideo && !hasContentVideo) return null

  return (
    <div className="w-full">
      {/* Section 1: Hero Video — full width, autoplay, muted, loop, with overlay text */}
      {hasHeroVideo && (
        <HeroVideoSection
          videoUrl={data.heroVideoUrl}
          heading={data.heroHeading}
          paragraph={data.heroParagraph}
        />
      )}

      {/* Section 2: Content Video — 80% centered, with sound, play/pause + seek */}
      {hasContentVideo && (
        <ContentVideoSection videoUrl={data.contentVideoUrl} />
      )}
    </div>
  )
}

export default HomePage