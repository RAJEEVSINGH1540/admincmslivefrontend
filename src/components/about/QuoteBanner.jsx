const stripHtml = (html) => {
  if (!html) return ''
  const tmp = document.createElement('div')
  tmp.innerHTML = html
  return tmp.textContent || tmp.innerText || ''
}

const hasContent = (html) => stripHtml(html).trim().length > 0

const QuoteBanner = ({ data }) => {
  if (!data) return null

  const hasImage = data.image?.trim()
  const hasParagraph = hasContent(data.paragraph)
  const hasHeading2 = hasContent(data.heading2)
  const hasParagraph2 = hasContent(data.paragraph2)

  if (!hasImage && !hasParagraph) return null

  if (hasImage) {
    return (
      <section className="w-full">
        <div className="relative w-full h-[250px] sm:h-[300px] md:h-[350px] lg:h-[400px] overflow-hidden">
          <img src={data.image} alt="Quote" className="absolute inset-0 block w-full h-full object-cover" loading="lazy" />
          <div className="absolute inset-0 bg-black/55" />
          {hasParagraph && (
            <div className="absolute inset-0 flex items-center justify-center px-6 sm:px-10 lg:px-20">
              <blockquote className="text-center max-w-4xl">
                <div
                  className="text-white text-lg sm:text-xl md:text-2xl lg:text-3xl leading-snug sm:leading-relaxed italic font-medium prose prose-invert max-w-none"
                  style={{ fontFamily: 'var(--font-heading)' }}
                  dangerouslySetInnerHTML={{ __html: `&ldquo;${stripHtml(data.paragraph)}&rdquo;` }}
                />
              </blockquote>
            </div>
          )}
        </div>

        {(hasHeading2 || hasParagraph2) && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
            {hasHeading2 && (
              <div className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-4 sm:mb-6 prose prose-lg max-w-none" dangerouslySetInnerHTML={{ __html: data.heading2 }} />
            )}
            {hasParagraph2 && (
              <div className="text-sm sm:text-base text-gray-600 leading-relaxed prose max-w-none" dangerouslySetInnerHTML={{ __html: data.paragraph2 }} />
            )}
          </div>
        )}
      </section>
    )
  }

  return (
    <section className="w-full bg-gray-900 py-16 sm:py-20 lg:py-24">
      <div className="px-6 sm:px-10 lg:px-20">
        <blockquote className="text-center max-w-4xl mx-auto">
          <div
            className="text-white text-lg sm:text-xl md:text-2xl lg:text-3xl leading-snug italic font-medium prose prose-invert max-w-none"
            style={{ fontFamily: 'var(--font-heading)' }}
            dangerouslySetInnerHTML={{ __html: `&ldquo;${stripHtml(data.paragraph)}&rdquo;` }}
          />
        </blockquote>
      </div>
    </section>
  )
}

export default QuoteBanner