const NAV_LINKS = ['Home', 'About', 'Services', 'Projects', 'Contact']

const Navbar = () => (
  <nav className="fixed inset-x-0 top-0 z-50 h-16 sm:h-20 bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-xs">
    <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between">
      {/* Logo */}
      <a href="/" className="flex items-center gap-2 sm:gap-3 no-underline">
        <div className="size-9 sm:size-10 rounded-lg bg-redrose-600 flex items-center justify-center shadow-md shadow-redrose-600/20">
          <span className="text-white font-bold text-sm">C</span>
        </div>
        <div className="leading-tight">
          <h1 className="text-base sm:text-lg font-bold text-gray-900">Colossal</h1>
          <p className="text-[10px] sm:text-xs text-gray-400 hidden sm:block">Industrial Solutions</p>
        </div>
      </a>

      {/* Desktop Links */}
      <div className="hidden md:flex items-center gap-1">
        {NAV_LINKS.map((item) => (
          <a
            key={item}
            href={item === 'About' ? '#' : `/${item.toLowerCase()}`}
            className={`px-4 py-2 text-sm font-medium rounded-lg no-underline transition-colors ${
              item === 'About'
                ? 'text-redrose-600 bg-redrose-50'
                : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
            }`}
          >
            {item}
          </a>
        ))}
      </div>

      {/* Right Side */}
      <div className="flex items-center gap-3">
        <a
          href="/contact"
          className="hidden sm:inline-flex px-5 py-2.5 bg-redrose-600 hover:bg-redrose-700 text-white text-sm font-medium rounded-lg shadow-md shadow-redrose-600/20 transition-colors no-underline"
        >
          Get a Quote
        </a>

        {/* Mobile Hamburger */}
        <button className="md:hidden size-10 flex flex-col items-center justify-center gap-1.5 rounded-lg hover:bg-gray-50 cursor-pointer">
          <span className="block w-5 h-0.5 rounded-full bg-gray-700" />
          <span className="block w-5 h-0.5 rounded-full bg-gray-700" />
          <span className="block w-5 h-0.5 rounded-full bg-gray-700" />
        </button>
      </div>
    </div>
  </nav>
)

export default Navbar