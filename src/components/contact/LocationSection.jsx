const LocationSection = ({ locations }) => {
  if (!locations || locations.length === 0) return null

  return (
    <div className="bg-white py-12 sm:py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {locations.map((loc, idx) => (
            <div
              key={loc.id || idx}
              className="border border-gray-200 rounded-sm overflow-hidden shadow-sm"
            >
              {/* Map iFrame */}
              <div className="relative">
                {loc.mapIframe ? (
                  <div
                    className="w-full h-56 sm:h-64 lg:h-72 [&>iframe]:w-full [&>iframe]:h-full [&>iframe]:border-0"
                    dangerouslySetInnerHTML={{ __html: loc.mapIframe }}
                  />
                ) : (
                  <div className="w-full h-56 sm:h-64 lg:h-72 bg-gray-100 flex items-center justify-center">
                    <p className="text-gray-400 text-sm">Map not available</p>
                  </div>
                )}

                {/* Badge */}
                {loc.locationBadge && (
                  <div className="absolute top-4 left-4 z-10">
                    <span className="bg-redrose-600 text-white text-[10px] sm:text-xs px-3 sm:px-4 py-1.5 font-bold tracking-widest uppercase">
                      {loc.locationBadge}
                    </span>
                  </div>
                )}
              </div>

              {/* Info Section */}
              <div className="p-5 sm:p-6">
                {/* Heading with Icon */}
                {loc.heading && (
                  <h3 className="font-bold text-black text-sm sm:text-base flex items-center gap-2.5 mb-3">
                    <svg
                      className="w-5 h-5 text-redrose-600 shrink-0"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={1.5}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                      />
                    </svg>
                    {loc.heading}
                  </h3>
                )}

                {/* Address */}
                {loc.address && (
                  <p className="text-gray-600 text-sm leading-relaxed mb-5">
                    {loc.address}
                  </p>
                )}

                {/* Footer: Country + Directions */}
                <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                  <span className="text-[10px] sm:text-xs text-gray-400 tracking-widest uppercase font-medium">
                    {loc.country}
                  </span>
                  {loc.directionsUrl && (
                    <a
                      href={loc.directionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[10px] sm:text-xs font-bold text-redrose-600 tracking-widest uppercase hover:text-redrose-700 transition-colors flex items-center gap-1.5"
                    >
                      GET DIRECTIONS
                      <svg
                        className="w-3.5 h-3.5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2.5}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M14 5l7 7m0 0l-7 7m7-7H3"
                        />
                      </svg>
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default LocationSection