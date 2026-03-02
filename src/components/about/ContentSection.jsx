const ContentSection = ({ data }) => {
  if (!data) return null

  const hasImage = data.image?.trim()
  const hasParagraph = data.paragraph?.trim()

  if (!hasImage && !hasParagraph) return null

  return (
    <section className="w-full bg-white py-10 sm:py-14 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12 items-center">
          {/* Image */}
          {hasImage && (
            <div className="rounded-xl sm:rounded-2xl overflow-hidden shadow-lg shadow-black/10">
              <img
                src={data.image}
                alt="Content"
                className="block w-full h-[250px] sm:h-[300px] md:h-[350px] object-cover"
                loading="lazy"
              />
            </div>
          )}

          {/* Text */}
          <div className={!hasImage ? 'md:col-span-2 max-w-3xl' : ''}>
            {hasParagraph && (
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed sm:leading-7">
                {data.paragraph}
              </p>
            )}

            {!hasParagraph && (
              <p className="text-sm text-gray-400 italic">No content available.</p>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

export default ContentSection