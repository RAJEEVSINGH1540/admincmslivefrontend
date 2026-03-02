import { useState, useEffect, useCallback } from 'react'

const HeroCrawler = ({ images, heading1, heading2 }) => {
  const [currentIndex, setCurrentIndex] = useState(0)

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % images.length)
  }, [images.length])

  useEffect(() => {
    if (images.length <= 1) return
    const timer = setInterval(nextSlide, 4000)
    return () => clearInterval(timer)
  }, [nextSlide, images.length])

  if (!images || images.length === 0) return null

  return (
    <div className="relative w-full h-[50vh] sm:h-[60vh] md:h-[70vh] lg:h-[80vh] overflow-hidden bg-black">
      {/* Images */}
      {images.map((url, idx) => (
        <div
          key={idx}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            idx === currentIndex ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <img
            src={url}
            alt={`Slide ${idx + 1}`}
            className="w-full h-full object-cover"
          />
        </div>
      ))}

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/40" />

      {/* Center Headings */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 z-10">
        {heading1 && (
          <div
            className="text-white text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold tracking-wider uppercase drop-shadow-lg [&>*]:text-white"
            dangerouslySetInnerHTML={{ __html: heading1 }}
          />
        )}
        {heading2 && (
          <div
            className="text-white/90 text-sm sm:text-base md:text-lg mt-3 font-light tracking-wide drop-shadow-md max-w-2xl [&>*]:text-white/90"
            dangerouslySetInnerHTML={{ __html: heading2 }}
          />
        )}
      </div>

      {/* Bottom Dots */}
      {images.length > 1 && (
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-10">
          {images.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`w-2.5 h-2.5 rounded-full transition-all cursor-pointer ${
                idx === currentIndex
                  ? 'bg-white scale-110'
                  : 'bg-white/40 hover:bg-white/60'
              }`}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export default HeroCrawler