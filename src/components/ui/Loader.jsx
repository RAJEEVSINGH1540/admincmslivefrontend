const Loader = () => (
  <div className="min-h-screen flex items-center justify-center bg-white">
    <div className="text-center">
      <div className="relative mx-auto mb-6 size-12">
        <div className="absolute inset-0 rounded-full border-4 border-gray-100" />
        <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-redrose-600 animate-spin" />
      </div>
      <p className="text-sm font-medium text-gray-500 tracking-wide">Loading page...</p>
    </div>
  </div>
)

export default Loader