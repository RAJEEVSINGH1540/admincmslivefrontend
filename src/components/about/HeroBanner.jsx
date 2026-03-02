const stripHtml = (html) => {
  if (!html) return ''
  const tmp = document.createElement('div')
  tmp.innerHTML = html
  return tmp.textContent || tmp.innerText || ''
}

const hasContent = (html) => stripHtml(html).trim().length > 0

const HeroBanner = ({ data }) => {
  if (!data) return null

  const hasImage = data.image?.trim()
  const hasHeading = hasContent(data.heading)
  const hasParagraph = hasContent(data.paragraph)
  const hasHeading2 = hasContent(data.heading2)
  const hasParagraph2 = hasContent(data.paragraph2)

  if (!hasImage && !hasHeading && !hasParagraph) return null

  return (
    <section className="w-full">
      {hasImage && (
        <div className="w-full h-[280px] sm:h-[380px] md:h-[450px] lg:h-[520px] xl:h-[580px] overflow-hidden">
          <img src={data.image} alt="Banner" className="block w-full h-full object-cover" loading="eager" />
        </div>
      )}

      {(hasHeading || hasParagraph || hasHeading2 || hasParagraph2) && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-20">
          {hasHeading && (
            <div
              className="text-2xl sm:text-3xl md:text-4xl lg:text-[42px] font-bold text-gray-900 leading-tight max-w-3xl mb-6 sm:mb-8 prose prose-lg max-w-none"
              style={{ fontFamily: 'var(--font-heading)' }}
              dangerouslySetInnerHTML={{ __html: data.heading }}
            />
          )}

          {hasParagraph && (
            <div
              className="max-w-4xl text-sm sm:text-base text-gray-600 leading-relaxed sm:leading-7 mb-6 prose max-w-none"
              dangerouslySetInnerHTML={{ __html: data.paragraph }}
            />
          )}

          {hasHeading2 && (
            <div
              className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 leading-tight max-w-3xl mb-4 sm:mb-6 mt-8 sm:mt-12 prose prose-lg max-w-none"
              style={{ fontFamily: 'var(--font-heading)' }}
              dangerouslySetInnerHTML={{ __html: data.heading2 }}
            />
          )}

          {hasParagraph2 && (
            <div
              className="max-w-4xl text-sm sm:text-base text-gray-600 leading-relaxed sm:leading-7 prose max-w-none"
              dangerouslySetInnerHTML={{ __html: data.paragraph2 }}
            />
          )}
        </div>
      )}
    </section>
  )
}

export default HeroBanner