
import { useState } from "react";
import { Link, NavLink, Outlet } from "react-router-dom";
import {
  Menu,
  X,
  ArrowUpRight,
  GraduationCap,
} from "lucide-react";

function PublicLayout() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const closeMenu = () => setMobileMenuOpen(false);

  const navLinks = [
    { label: "Home", to: "/" },
    { label: "Benefits", to: "/benefits" },
    { label: "Modules", to: "/modules" },
    { label: "Register School", to: "/register" },
    { label: "Claim School", to: "/claim-school" },

    { label: "Admissions", to: "/admissions" },
    { label: "Track Application", to: "/admissions-tracking" },
    { label: "Contact", to: "/contact" },
  ];

  const linkStyle = ({ isActive }: { isActive: boolean }) =>
    `relative whitespace-nowrap text-[12px] font-semibold transition-colors duration-200 ${
      isActive
        ? "text-blue-800"
        : "text-slate-600 hover:text-slate-950"
    }`;

  return (
    <div className="min-h-screen bg-white text-slate-900">
      {/* Top information bar */}
      <div className="hidden border-b border-slate-800 bg-[#111827] text-white md:block">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-8 py-2">
          <p className="text-[11px] text-slate-300">
            A smarter way to manage education.
          </p>

          <div className="flex items-center gap-5 text-[11px] text-slate-300">
            <span>Accra, Ghana</span>
            <a
              href="mailto:info@baduksa.edu"
              className="transition hover:text-amber-400"
            >
              info@baduksa.edu
            </a>
          </div>
        </div>
      </div>

      {/* Navbar */}
      <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur-xl">
        <div className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between gap-8 px-5 md:px-8">

          {/* Brand */}
          <Link to="/" className="flex shrink-0 items-center gap-2.5">
            <div className="flex size-10 items-center justify-center rounded-xl bg-slate-950 text-amber-500">
              <GraduationCap size={23} strokeWidth={2.2} />
            </div>

            <div className="leading-none">
              <h1 className="text-[19px] font-black tracking-[-0.8px] text-slate-950">
                BADUKSA
              </h1>
              <p className="mt-1.5 text-[8px] font-bold uppercase tracking-[2px] text-blue-800">
                School Management
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-5 xl:flex">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === "/"}
                className={linkStyle}
              >
                {({ isActive }) => (
                  <span className="relative py-2">
                    {link.label}
                    {isActive && (
                      <span className="absolute -bottom-[9px] left-0 h-[2px] w-full rounded-full bg-amber-600" />
                    )}
                  </span>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden shrink-0 items-center gap-3 xl:flex">
            <Link
              to="/portal/login"
              className="text-xs font-bold text-slate-700 transition hover:text-blue-800"
            >
              Sign in
            </Link>

            <Link
              to="/apply"
              className="inline-flex items-center gap-2 rounded-lg bg-amber-600 px-4 py-3 text-xs font-bold text-white shadow-sm transition hover:bg-amber-700"
            >
              Apply Now
              <ArrowUpRight size={15} />
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="flex size-10 items-center justify-center rounded-lg border border-slate-200 text-slate-800 transition hover:bg-slate-50 xl:hidden"
            aria-label="Toggle navigation"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="border-t border-slate-100 bg-white px-5 pb-6 pt-4 shadow-xl xl:hidden">
            <nav className="grid grid-cols-2 gap-1">
              {navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === "/"}
                  onClick={closeMenu}
                  className={({ isActive }) =>
                    `rounded-lg px-3 py-3 text-[12px] font-semibold transition ${
                      isActive
                        ? "bg-blue-50 text-blue-800"
                        : "text-slate-600 hover:bg-slate-50 hover:text-slate-950"
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </nav>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <Link
                to="/portal/login"
                onClick={closeMenu}
                className="rounded-lg border border-slate-200 px-4 py-3 text-center text-xs font-bold text-slate-800"
              >
                Sign in
              </Link>

              <Link
                to="/apply"
                onClick={closeMenu}
                className="rounded-lg bg-amber-600 px-4 py-3 text-center text-xs font-bold text-white"
              >
                Apply Now
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main>
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-[#111827] text-white">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-4 md:px-8">

          <div>
            <Link to="/" className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-xl bg-amber-600 text-slate-950">
                <GraduationCap size={23} />
              </div>
              <span className="text-xl font-black tracking-tight">
                BADUKSA
              </span>
            </Link>

            <p className="mt-5 max-w-xs text-sm leading-7 text-slate-400">
              Making school management simpler, smarter and more connected.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-amber-500">
              Explore
            </h3>
            <div className="mt-5 space-y-4 text-sm text-slate-400">
              <Link to="/about" className="block hover:text-white">About Us</Link>
              <Link to="/benefits" className="block hover:text-white">Platform Benefits</Link>
              <Link to="/modules" className="block hover:text-white">Modules</Link>
              <Link to="/contact" className="block hover:text-white">Contact</Link>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-amber-500">
              School Services
            </h3>
            <div className="mt-5 space-y-4 text-sm text-slate-400">
              <Link to="/register" className="block hover:text-white">Register Your School</Link>
              <Link to="/claim-school" className="block hover:text-white">Claim Your School</Link>
              <Link to="/admissions" className="block hover:text-white">Admissions</Link>
              <Link to="/admissions-tracking" className="block hover:text-white">Track Application</Link>
              <Link to="/apply" className="block hover:text-white">Apply to a School</Link>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-amber-500">
              Get in touch
            </h3>
            <div className="mt-5 space-y-4 text-sm text-slate-400">
              <p>Accra, Ghana</p>
              <a
                href="mailto:info@baduksa.edu"
                className="block hover:text-white"
              >
                info@baduksa.edu
              </a>
              <Link to="/contact" className="inline-flex items-center gap-2 font-semibold text-white hover:text-amber-400">
                Contact our team <ArrowUpRight size={15} />
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10">
          <div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 px-6 py-6 text-[11px] text-slate-500 md:flex-row md:items-center md:px-8">
            <p>© {new Date().getFullYear()} BADUKSA. All rights reserved.</p>
            <p>Built for better school management.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default PublicLayout;
