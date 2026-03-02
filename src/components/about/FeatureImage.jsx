const FeatureImage = ({ data }) => {
  if (!data?.image?.trim()) return null

  return (
    <section className="w-full bg-gray-100 py-10 sm:py-14 lg:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-xl sm:rounded-2xl overflow-hidden shadow-xl shadow-black/15">
          <img
            src={data.image}
            alt="Feature"
            className="block w-full h-[300px] sm:h-[400px] md:h-[500px] lg:h-[550px] object-cover"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  )
}

export default FeatureImage