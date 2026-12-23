import { useState } from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import { ArrowRight, Menu, X } from 'lucide-react';
import BrandLogo from '../components/common/BrandLogo';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Features', to: '/features' },
  { label: 'AI Agents', to: '/ai-agents' },
  { label: 'Digital Forensics', to: '/digital-forensics' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export default function PublicLayout() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="flex min-h-screen flex-col bg-[#08090F] text-white soc-grid-bg">
      {/* Top Navbar */}
      <header className="sticky top-0 z-40 border-b border-white/8 bg-[#08090F]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1360px] items-center justify-between px-4 py-3.5 sm:px-6 lg:px-10">
          <Link to="/">
            <BrandLogo showSubtitle />
          </Link>

          <nav className="hidden items-center gap-7 md:flex">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `text-sm font-medium transition-colors ${
                    isActive ? 'text-white font-semibold' : 'text-[#9298AC] hover:text-white'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <Link
              to="/login"
              className="rounded-lg border border-white/12 px-4 py-2 text-sm font-medium text-white transition-colors hover:border-[#3988FF]/50 hover:bg-white/5"
            >
              Sign In
            </Link>
            <Link
              to="/login"
              className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#5538DB] to-[#3988FF] px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-[#5538DB]/25 transition-opacity hover:opacity-95"
            >
              Get Started
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="rounded-lg border border-white/10 p-2 text-[#9298AC] hover:text-white md:hidden"
            aria-label="Toggle navigation"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile Nav */}
        {mobileMenuOpen && (
          <div className="border-t border-white/10 bg-[#111522] px-4 py-4 md:hidden">
            <div className="flex flex-col gap-2">
              {NAV_LINKS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#5538DB]/25 text-white'
                        : 'text-[#9298AC] hover:bg-white/5 hover:text-white'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <Link
                to="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#5538DB] to-[#3988FF] px-4 py-2.5 text-sm font-semibold text-white"
              >
                Get Started
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Improved Footer */}
      <footer className="border-t border-white/8 bg-[#08090F] py-12">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <div className="grid gap-8 md:grid-cols-12">
            <div className="md:col-span-5">
              <BrandLogo showSubtitle />
              <p className="mt-3 max-w-md text-sm leading-relaxed text-[#9298AC]">
                Cyber Razor 2.0 is an AI-powered cybersecurity monitoring, ML threat detection,
                and agentic digital forensics investigation platform developed at Jinnah University
                for Women.
              </p>
            </div>

            <div className="md:col-span-3">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
                Platform
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-[#9298AC]">
                <li>
                  <Link to="/features" className="hover:text-white transition-colors">
                    Features
                  </Link>
                </li>
                <li>
                  <Link to="/ai-agents" className="hover:text-white transition-colors">
                    AI Agents
                  </Link>
                </li>
                <li>
                  <Link to="/digital-forensics" className="hover:text-white transition-colors">
                    Digital Forensics
                  </Link>
                </li>
                <li>
                  <Link to="/login" className="hover:text-white transition-colors">
                    SOC Portal
                  </Link>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
                Project &amp; Contact
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-[#9298AC]">
                <li>
                  <Link to="/about" className="hover:text-white transition-colors">
                    About the Team
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="hover:text-white transition-colors">
                    Contact Us
                  </Link>
                </li>
                <li className="text-xs text-[#9298AC]/80 pt-1">
                  Department of Computer Science &amp; Software Engineering • Batch SE 24 A &amp; B
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/8 pt-6 text-xs text-[#9298AC] sm:flex-row">
            <p>© 2026 Cyber Razor 2.0 • Jinnah University for Women. All rights reserved.</p>
            <p className="font-mono text-[11px] text-[#3988FF]">
              React.js • FastAPI • PostgreSQL • LangGraph
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
