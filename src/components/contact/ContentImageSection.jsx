const ContentImageSection = ({ image, quote1, quote2 }) => {
  if (!image && !quote1) return null

  return (
    <div className="relative w-full">
      {/* Background Image - Full Width */}
      {image ? (
        <div className="relative w-full h-[40vh] sm:h-[50vh] md:h-[55vh] overflow-hidden">
          <img
            src={image}
            alt="Contact background"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/30" />

          {/* Quote overlaid on image */}
          {quote1 && (
            <div className="absolute inset-0 flex items-center justify-center px-6 sm:px-10">
              <div
                className="text-white text-xl sm:text-2xl md:text-3xl lg:text-4xl font-light text-center leading-relaxed max-w-4xl drop-shadow-lg [&>*]:text-white"
                dangerouslySetInnerHTML={{ __html: quote1 }}
              />
            </div>
          )}
        </div>
      ) : (
        /* Quote without image */
        quote1 && (
          <div className="bg-gray-100 py-16 sm:py-20 px-6 sm:px-10">
            <div className="max-w-4xl mx-auto text-center">
              <div
                className="text-gray-800 text-xl sm:text-2xl md:text-3xl font-light leading-relaxed"
                dangerouslySetInnerHTML={{ __html: quote1 }}
              />
            </div>
          </div>
        )
      )}
    </div>
  )
}

export default ContentImageSection