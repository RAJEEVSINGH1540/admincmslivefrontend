const QUICK_LINKS = ['Home', 'About Us', 'Services', 'Projects', 'Contact']
const SERVICES = ['Process Piping', 'Structural Work', 'Maintenance', 'Fabrication', 'Consulting']

const FooterHeading = ({ children }) => (
  <h4 className="text-xs font-semibold uppercase tracking-widest text-gray-300 mb-4">
    {children}
  </h4>
)

const FooterLink = ({ children }) => (
  <li>
    <a href="#" className="text-sm text-gray-400 hover:text-white transition-colors no-underline">
      {children}
    </a>
  </li>
)

const ContactItem = ({ icon, children }) => (
  <div className="flex items-start gap-3">
    <svg className="size-4 text-redrose-600 mt-0.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={icon} />
    </svg>
    <p className="text-sm text-gray-400">{children}</p>
  </div>
)

const Footer = () => (
  <footer className="bg-gray-950 text-white">
    {/* Main Footer */}
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
        {/* Brand */}
        <div className="sm:col-span-2 lg:col-span-1">
          <div className="flex items-center gap-3 mb-4">
            <div className="size-10 rounded-lg bg-redrose-600 flex items-center justify-center">
              <span className="text-white font-bold text-sm">C</span>
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">Colossal</h3>
              <p className="text-xs text-gray-400">Industrial Solutions</p>
            </div>
          </div>
          <p className="text-sm text-gray-400 leading-relaxed max-w-[280px]">
            Delivering innovative industrial solutions with commitment to quality, safety, and excellence.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <FooterHeading>Quick Links</FooterHeading>
          <ul className="list-none p-0 space-y-2.5">
            {QUICK_LINKS.map((link) => (
              <FooterLink key={link}>{link}</FooterLink>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div>
          <FooterHeading>Services</FooterHeading>
          <ul className="list-none p-0 space-y-2.5">
            {SERVICES.map((s) => (
              <FooterLink key={s}>{s}</FooterLink>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <FooterHeading>Contact Us</FooterHeading>
          <div className="space-y-3">
            <ContactItem icon="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0zM15 11a3 3 0 11-6 0 3 3 0 016 0z">
              123 Industrial Ave, Business City
            </ContactItem>
            <ContactItem icon="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z">
              info@colossal.com
            </ContactItem>
            <ContactItem icon="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z">
              +1 (555) 123-4567
            </ContactItem>
          </div>
        </div>
      </div>
    </div>

    {/* Bottom */}
    <div className="border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-gray-500">
            © {new Date().getFullYear()} Colossal Industrial. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            {['Privacy', 'Terms', 'Sitemap'].map((link) => (
              <a key={link} href="#" className="text-xs text-gray-500 hover:text-gray-300 transition-colors no-underline">
                {link}
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  </footer>
)

export default Footer