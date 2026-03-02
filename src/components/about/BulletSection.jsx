const COLORS = [
  'bg-sky-600', 'bg-amber-600', 'bg-emerald-600', 'bg-violet-600',
  'bg-rose-600', 'bg-cyan-600', 'bg-orange-600', 'bg-indigo-600',
]

const BulletSection = ({ data, index = 0 }) => {
  if (!data) return null

  const hasImage = data.image?.trim()
  const hasHeading = data.heading?.trim()
  const hasBullets = data.bullets?.length > 0

  if (!hasImage && !hasHeading && !hasBullets) return null

  const reversed = index % 2 !== 0
  const colorClass = COLORS[index % COLORS.length]

  return (
    <section className="w-full">
      <div className="grid grid-cols-1 lg:grid-cols-2">
        {/* Image */}
        <div className={reversed ? 'lg:order-2' : 'lg:order-1'}>
          {hasImage ? (
            <img src={data.image} alt={data.heading || 'Section'} className="block w-full h-[300px] sm:h-[400px] lg:h-full lg:min-h-[450px] object-cover" loading="lazy" />
          ) : (
            <div className="w-full h-[300px] sm:h-[400px] lg:h-full lg:min-h-[450px] bg-gray-200 flex items-center justify-center">
              <svg className="size-16 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
          )}
        </div>

        {/* Content */}
        <div className={`${colorClass} flex items-center ${reversed ? 'lg:order-1' : 'lg:order-2'}`}>
          <div className="w-full px-6 sm:px-10 lg:px-14 xl:px-16 py-10 sm:py-14 lg:py-16">
            {hasHeading && (
              <div
                className="text-xl sm:text-2xl lg:text-3xl font-bold text-white leading-tight mb-6 sm:mb-8 prose prose-invert max-w-none"
                dangerouslySetInnerHTML={{ __html: data.heading }}
              />
            )}
            {hasBullets && (
              <ul className="list-none m-0 p-0 space-y-3 sm:space-y-4">
                {data.bullets.map((bullet, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <div className="mt-2 size-1.5 rounded-full bg-white/80 shrink-0" />
                    <div
                      className="text-sm sm:text-base text-white/90 leading-relaxed prose prose-invert prose-sm max-w-none"
                      dangerouslySetInnerHTML={{ __html: bullet }}
                    />
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

export default BulletSection