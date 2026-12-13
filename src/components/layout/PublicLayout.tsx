
import { useState } from "react";
import { Link, NavLink, Outlet } from "react-router-dom";
import {
  Menu,
  X,
  GraduationCap,
  ArrowRight,
} from "lucide-react";

function PublicLayout() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const closeMenu = () => setMobileMenuOpen(false);

  const navLinks = [
    { label: "Home", to: "/" },
    { label: "Platform Benefits", to: "/benefits" },
    { label: "Modules", to: "/modules" },
    { label: "School Application", to: "/register" },
    { label: "News & Events", to: "/news-events" },
    { label: "Contact", to: "/contact" },
  ];

  return (
    <div className="min-h-screen bg-white text-[#171717]">

      {/* Top Bar */}
      <div className="hidden bg-[#171717] text-white sm:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2 text-[11px]">
          <p className="text-slate-300">
            Welcome to BADUKSA School
          </p>

          <div className="flex items-center gap-5 text-slate-300">
            <span>School Information</span>
            <span>Parent Support</span>
            <span className="text-amber-500">info@baduksa.edu</span>
          </div>
        </div>
      </div>

      {/* Navbar */}
      <header className="sticky top-0 z-40 border-b border-slate-100 bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 md:px-8">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
            {/* <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#171717] text-amber-500">
              <GraduationCap size={25} />
            </div> */}

            <div>
              <h1 className="text-xl font-extrabold tracking-tight">
                BADUKSA
              </h1>
              <p className="text-[9px] font-bold uppercase tracking-[2px] text-amber-600">
                School of Excellence
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-7 lg:flex">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === "/"}
                className={({ isActive }) =>
                  `text-xs font-semibold transition ${
                    isActive
                      ? "text-amber-700"
                      : "text-slate-600 hover:text-amber-700"
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          {/* Actions */}
          <div className="hidden items-center gap-3 lg:flex">
            <Link
              to="/portal/login"
              className="text-xs font-semibold text-slate-700 hover:text-amber-700"
            >
              Student Portal
            </Link>

            <Link
              to="/apply"
              className="flex items-center gap-2 rounded-lg bg-amber-600 px-5 py-3 text-xs font-bold text-black transition hover:bg-amber-700"
            >
              Apply Now
              <ArrowRight size={15} />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="flex h-10 w-10 items-center justify-center rounded-lg text-slate-700 hover:bg-slate-100 lg:hidden"
            aria-label="Toggle navigation"
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="border-t border-slate-100 bg-white px-5 py-5 lg:hidden">
            <nav className="space-y-1">
              {navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === "/"}
                  onClick={closeMenu}
                  className={({ isActive }) =>
                    `block rounded-lg px-3 py-3 text-sm font-medium ${
                      isActive
                        ? "bg-amber-50 text-amber-700"
                        : "text-slate-600 hover:bg-slate-50"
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
                className="rounded-lg border border-slate-200 px-3 py-3 text-center text-xs font-semibold"
              >
                Student Portal
              </Link>

              <Link
                to="/apply"
                onClick={closeMenu}
                className="rounded-lg bg-amber-600 px-3 py-3 text-center text-xs font-bold text-black"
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
      <footer className="bg-[#171717] text-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 md:grid-cols-4 md:px-8">

          {/* Brand */}
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-600 text-black">
                <GraduationCap size={23} />
              </div>
              <h2 className="text-lg font-extrabold">BADUKSA</h2>
            </div>

            <p className="mt-4 max-w-xs text-xs leading-6 text-slate-400">
              Building knowledge, character and excellence
              through quality education.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 text-xs font-bold uppercase tracking-wider text-amber-500">
              Quick Links
            </h3>
            <div className="space-y-3 text-xs text-slate-400">
              <Link to="/about" className="block hover:text-amber-500">About Us</Link>
              <Link to="/academics" className="block hover:text-amber-500">Academics</Link>
              <Link to="/admissions" className="block hover:text-amber-500">Admissions</Link>
              <Link to="/news-events" className="block hover:text-amber-500">News & Events</Link>
            </div>
          </div>

          {/* Resources */}
          <div>
            <h3 className="mb-4 text-xs font-bold uppercase tracking-wider text-amber-500">
              Resources
            </h3>
            <div className="space-y-3 text-xs text-slate-400">
              <Link to="/apply" className="block hover:text-amber-500">Apply to School</Link>
              <Link to="/portal/login" className="block hover:text-amber-500">Student Portal</Link>
              <Link to="/contact" className="block hover:text-amber-500">Contact Us</Link>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-4 text-xs font-bold uppercase tracking-wider text-amber-500">
              Contact Us
            </h3>
            <div className="space-y-3 text-xs leading-5 text-slate-400">
              <p>Accra, Ghana</p>
              <p>info@baduksa.edu</p>
              <p>+233 XX XXX XXXX</p>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 px-6 py-5">
          <p className="mx-auto max-w-7xl text-center text-[11px] text-slate-500">
            © {new Date().getFullYear()} BADUKSA School. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default PublicLayout;
