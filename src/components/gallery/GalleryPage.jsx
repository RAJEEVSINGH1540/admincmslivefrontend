import { useState } from 'react'
import useGalleryPage from '../../hooks/useGalleryPage'
import Loader from '../ui/Loader'
import ErrorState from '../ui/ErrorState'

const stripHtml = (html) => { if (!html) return ''; const t = document.createElement('div'); t.innerHTML = html; return t.textContent || '' }

const GalleryGrid = ({ categories, onSelect }) => (
  <section className="w-full bg-gray-50 py-12 sm:py-16 lg:py-20">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-10 sm:mb-14">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">Photo Gallery</h1>
        <p className="text-gray-500 max-w-2xl mx-auto">Explore our moments and memories</p>
      </div>

      <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 sm:gap-6">
        {categories.map((cat) => (
          <div key={cat.id} onClick={() => onSelect(cat)} className="break-inside-avoid mb-4 sm:mb-6 group cursor-pointer">
            <div className="relative rounded-xl sm:rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300">
              {cat.coverImage?.trim() ? (
                <img src={cat.coverImage} alt={stripHtml(cat.title)} className="w-full block group-hover:scale-105 transition-transform duration-500" />
              ) : (
                <div className="w-full h-48 sm:h-56 bg-gray-200 flex items-center justify-center">
                  <svg className="size-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-5">
                {cat.title && (
                  <div className="text-white font-bold text-base sm:text-lg leading-tight prose prose-invert prose-sm max-w-none" dangerouslySetInnerHTML={{ __html: cat.title }} />
                )}
                <p className="text-white/70 text-xs sm:text-sm mt-1">{cat.images?.length || 0} photos</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
)

const CategoryDetail = ({ category, onBack }) => {
  const [lightbox, setLightbox] = useState(null)

  return (
    <section className="w-full bg-white py-8 sm:py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back + Title */}
        <div className="flex items-center gap-3 sm:gap-4 mb-8 sm:mb-10">
          <button onClick={onBack} className="size-10 sm:size-12 rounded-xl bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors cursor-pointer shrink-0">
            <svg className="size-5 sm:size-6 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <div>
            {category.title && (
              <div className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 prose max-w-none" dangerouslySetInnerHTML={{ __html: category.title }} />
            )}
            <p className="text-sm text-gray-500 mt-1">{category.images?.length || 0} photos</p>
          </div>
        </div>

        {/* Masonry Grid */}
        {category.images?.length > 0 ? (
          <div className="columns-2 sm:columns-3 lg:columns-4 gap-3 sm:gap-4">
            {category.images.map((img, index) => (
              <div key={index} onClick={() => setLightbox(index)} className="break-inside-avoid mb-3 sm:mb-4 cursor-pointer group">
                <div className="rounded-lg sm:rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300">
                  <img src={img} alt={`Photo ${index + 1}`} className="w-full block group-hover:scale-105 transition-transform duration-500" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 text-gray-400">
            <p>No photos in this category yet.</p>
          </div>
        )}
      </div>

      {/* Lightbox */}
      {lightbox !== null && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4" onClick={() => setLightbox(null)}>
          <button onClick={() => setLightbox(null)} className="absolute top-4 right-4 size-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center cursor-pointer z-10">
            <svg className="size-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          {lightbox > 0 && (
            <button onClick={(e) => { e.stopPropagation(); setLightbox(lightbox - 1) }} className="absolute left-2 sm:left-4 size-10 sm:size-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center cursor-pointer z-10">
              <svg className="size-5 sm:size-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
          )}

          {lightbox < category.images.length - 1 && (
            <button onClick={(e) => { e.stopPropagation(); setLightbox(lightbox + 1) }} className="absolute right-2 sm:right-4 size-10 sm:size-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center cursor-pointer z-10">
              <svg className="size-5 sm:size-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          )}

          <img src={category.images[lightbox]} alt="" className="max-w-full max-h-[90vh] object-contain rounded-lg" onClick={(e) => e.stopPropagation()} />

          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white/60 text-sm">
            {lightbox + 1} / {category.images.length}
          </div>
        </div>
      )}
    </section>
  )
}

const GalleryPage = () => {
  const { categories, loading, error, refetch } = useGalleryPage()
  const [selectedCategory, setSelectedCategory] = useState(null)

  if (loading) return <Loader />
  if (error) return <ErrorState message={error} onRetry={refetch} />

  if (selectedCategory) {
    const fresh = categories.find((c) => c.id === selectedCategory.id) || selectedCategory
    return <CategoryDetail category={fresh} onBack={() => setSelectedCategory(null)} />
  }

  return <GalleryGrid categories={categories} onSelect={setSelectedCategory} />
}

export default GalleryPage