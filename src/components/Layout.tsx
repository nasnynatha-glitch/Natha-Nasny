import { useEffect, useState, ReactNode } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { BRAND } from '../data/studioData';

interface LayoutProps {
  children: ReactNode;
}

const TOP_NAV_LINKS = [
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Portfolio', to: '/portfolio' },
  { label: 'Process', to: '/process' },
  { label: 'Why Me', to: '/why-work-with-me' },
];

const ALL_PAGES = [
  { label: 'Home', to: '/' },
  { label: 'About Me', to: '/about' },
  { label: 'My Services', to: '/services' },
  { label: 'My Portfolio', to: '/portfolio' },
  { label: 'My Process', to: '/process' },
  { label: 'Why Work With Me', to: '/why-work-with-me' },
  { label: 'Contact', to: '/contact' },
];

export default function Layout({ children }: LayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setMobileMenuOpen(false);
  }, [pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F7F2] text-[#252525]">
      <header className="sticky top-0 z-40 bg-[#F8F7F2]/95 backdrop-blur-sm border-b border-[#344E41]/12">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8 h-16 md:h-20 flex items-center justify-between gap-8">
          <Link
            to="/"
            className="font-editorial text-2xl font-semibold tracking-tight text-[#344E41] whitespace-nowrap shrink-0 hover:opacity-85 transition-opacity"
          >
            {BRAND.name}
          </Link>

          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-7"
          >
            {TOP_NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `text-sm font-medium whitespace-nowrap shrink-0 pb-0.5 border-b transition-colors duration-150 ${
                    isActive
                      ? 'text-[#344E41] border-[#344E41]'
                      : 'text-[#252525]/80 border-transparent hover:text-[#344E41] hover:border-[#A3B18A]'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <Link
              to="/contact"
              className="hidden md:inline-flex items-center justify-center px-5 py-2.5 text-xs font-medium tracking-wide bg-[#344E41] text-[#F8F7F2] hover:bg-[#2a3f35] transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              Start a Project
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 text-[#344E41] border border-[#344E41]/20 hover:bg-[#EDE6D6] transition-colors"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden bg-[#F8F7F2] border-t border-[#344E41]/12 px-6 py-6">
            <nav aria-label="Mobile Navigation" className="flex flex-col space-y-1">
              {ALL_PAGES.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `py-3 px-2 text-base font-medium border-b border-[#344E41]/10 transition-colors ${
                      isActive
                        ? 'text-[#344E41] font-semibold'
                        : 'text-[#252525]/85 hover:text-[#344E41]'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>
            <div className="mt-5">
              <Link
                to="/contact"
                className="w-full inline-flex items-center justify-center px-5 py-3 text-sm font-medium bg-[#344E41] text-[#F8F7F2] hover:bg-[#2a3f35] transition-colors"
              >
                Let&apos;s Start a Project
              </Link>
            </div>
          </div>
        )}
      </header>

      <main className="flex-1">{children}</main>

      <footer className="bg-[#EDE6D6] border-t border-[#344E41]/15 text-[#252525]">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#344E41]/15">
            <div className="md:col-span-5 space-y-4">
              <Link
                to="/"
                className="inline-block font-editorial text-3xl font-semibold text-[#344E41]"
              >
                {BRAND.name}
              </Link>
              <p className="font-bodoni italic text-lg text-[#344E41]/90">
                {BRAND.tagline}
              </p>
              <p className="text-sm leading-relaxed text-[#252525]/80 max-w-sm">
                {BRAND.finalMessage}
              </p>
              <p className="text-xs text-[#252525]/70 pt-1">
                {BRAND.certification}
              </p>
            </div>

            <div className="md:col-span-2 space-y-3">
              <h2 className="font-editorial text-lg font-semibold text-[#344E41]">
                Navigation
              </h2>
              <ul className="space-y-2 text-sm">
                {ALL_PAGES.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="text-[#252525]/80 hover:text-[#344E41] transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-3 space-y-3">
              <h2 className="font-editorial text-lg font-semibold text-[#344E41]">
                Services
              </h2>
              <ul className="space-y-2 text-sm text-[#252525]/80">
                <li>
                  <Link to="/services" className="hover:text-[#344E41] transition-colors">
                    Canva Graphic Design
                  </Link>
                </li>
                <li>
                  <Link to="/services" className="hover:text-[#344E41] transition-colors">
                    WordPress &amp; Elementor Design
                  </Link>
                </li>
                <li>
                  <Link to="/services" className="hover:text-[#344E41] transition-colors">
                    Search Engine Optimization
                  </Link>
                </li>
                <li>
                  <Link to="/services" className="hover:text-[#344E41] transition-colors">
                    Social Media Marketing
                  </Link>
                </li>
              </ul>
            </div>

            <div className="md:col-span-2 space-y-3">
              <h2 className="font-editorial text-lg font-semibold text-[#344E41]">
                Connect
              </h2>
              <ul className="space-y-2 text-sm">
                <li>
                  <a
                    href={`mailto:${BRAND.email}`}
                    className="inline-flex items-center gap-1 text-[#252525]/80 hover:text-[#344E41] transition-colors break-all"
                  >
                    Email
                    <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                  </a>
                </li>
                <li>
                  <a
                    href={BRAND.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#252525]/80 hover:text-[#344E41] transition-colors"
                  >
                    WhatsApp
                    <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                  </a>
                </li>
                <li>
                  <a
                    href={BRAND.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#252525]/80 hover:text-[#344E41] transition-colors"
                  >
                    LinkedIn
                    <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                  </a>
                </li>
                <li>
                  <a
                    href={BRAND.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#252525]/80 hover:text-[#344E41] transition-colors"
                  >
                    Instagram
                    <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#252525]/70">
            <p>&copy; {new Date().getFullYear()} {BRAND.name}. All rights reserved.</p>
            <p>Creative Digital Marketing Studio &middot; Canva, WordPress, SEO &amp; SMM</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
