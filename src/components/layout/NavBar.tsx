import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ArrowRight, Menu, X } from "lucide-react";

import logo from "../../assets/logo.jpeg";

// ==================================================
// MAIN NAVIGATION
// ==================================================

const navLinks = [
  { name: "Home", path: "/" },
  { name: "About Us", path: "/about" },
  { name: "Academics", path: "/academics" },
  { name: "Admissions", path: "/admissions" },
  { name: "School Life", path: "/student-life" },
  { name: "Gallery", path: "/gallery" },
  { name: "News & Events", path: "/news" },
  { name: "Downloads", path: "/downloads" },
  { name: "Contact", path: "/contact" },
];

// ==================================================
// NAVBAR COMPONENT
// ==================================================

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  // Close mobile menu when navigating
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  // Close mobile menu using Escape
  useEffect(() => {
    if (!isOpen) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen]);

  return (
    <nav
      className="sticky top-0 z-50 border-b border-slate-100 bg-white shadow-[0_3px_18px_rgba(15,23,42,0.06)]"
      aria-label="Main navigation"
    >
      <div className="mx-auto flex h-[82px] max-w-[1600px] items-center justify-between gap-4 px-4 sm:px-8 lg:px-10">
        {/* ==========================================
            LOGO AND SCHOOL IDENTITY
        ========================================== */}

        <Link
          to="/"
          className="flex min-w-0 items-center gap-3"
          aria-label="Innovar International School home"
        >
          <img
            src={logo}
            alt="Innovar International School logo"
            className="h-12 w-12 shrink-0 object-contain sm:h-14 sm:w-14"
          />

          <div className="min-w-0 leading-tight">
            <span className="block text-xl font-black tracking-tight text-[#092C80] sm:text-2xl">
              INNOVAR
            </span>

            <span className="block whitespace-nowrap text-[9px] font-bold uppercase leading-4 tracking-[0.08em] text-[#542080] sm:text-[10px]">
              International School
            </span>

            <span className="mt-0.5 block whitespace-nowrap text-[9px] font-semibold italic text-[#B8860B] sm:text-[10px]">
              Aspire. Actualize. Inspire.
            </span>
          </div>
        </Link>

        {/* ==========================================
            DESKTOP NAVIGATION
        ========================================== */}

        <div className="hidden shrink-0 items-center gap-0.5 xl:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === "/"}
              className={({ isActive }) =>
                `relative whitespace-nowrap rounded-md px-2.5 py-3 text-xs font-bold transition-colors duration-200 2xl:px-3 2xl:text-[13px] ${
                  isActive
                    ? "text-[#542080]"
                    : "text-[#26334A] hover:bg-[#F8F5FC] hover:text-[#542080]"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {link.name}

                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute bottom-1 left-2.5 right-2.5 h-[2px] rounded-full bg-[#F5BE20]"
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}

          {/* Admissions CTA */}

          <Link
            to="/apply"
            className="ml-3 inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#F5BE20] px-5 py-3.5 text-xs font-extrabold text-[#101A44] transition-all duration-200 hover:bg-[#FFD34D] hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#542080] focus-visible:ring-offset-2"
          >
            Apply Now
            <ArrowRight size={16} />
          </Link>
        </div>

        {/* ==========================================
            MOBILE MENU TOGGLE
        ========================================== */}

        <button
          type="button"
          onClick={() => setIsOpen((open) => !open)}
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-[#092C80] transition-colors hover:bg-[#F1EBFA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#542080] xl:hidden"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          aria-controls="innovar-mobile-menu"
        >
          {isOpen ? <X size={25} /> : <Menu size={25} />}
        </button>
      </div>

      {/* ==========================================
          MOBILE AND TABLET NAVIGATION
      ========================================== */}

      {isOpen && (
        <div
          id="innovar-mobile-menu"
          className="max-h-[calc(100dvh-82px)] overflow-y-auto border-t border-slate-100 bg-white px-5 py-5 shadow-lg sm:px-8 xl:hidden"
        >
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === "/"}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `flex items-center justify-between rounded-lg px-4 py-3 text-sm font-bold transition-colors ${
                    isActive
                      ? "bg-[#F1EBFA] text-[#542080]"
                      : "text-[#26334A] hover:bg-slate-50 hover:text-[#542080]"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {link.name}

                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="h-2 w-2 rounded-full bg-[#F5BE20]"
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </div>

          {/* Mobile admissions CTA */}

          <div className="mt-5 border-t border-slate-100 pt-5">
            <Link
              to="/apply"
              onClick={() => setIsOpen(false)}
              className="flex items-center justify-center gap-2 rounded-lg bg-[#F5BE20] px-5 py-3.5 text-sm font-extrabold text-[#101A44] transition-colors hover:bg-[#FFD34D]"
            >
              Apply Now
              <ArrowRight size={17} />
            </Link>
          </div>

          {/* School identity */}

          <div className="mt-6 text-center">
            <p className="text-xs font-bold uppercase tracking-wider text-[#092C80]">
              Innovar International School
            </p>

            <p className="mt-2 text-xs font-semibold italic text-[#B8860B]">
              Aspire. Actualize. Inspire.
            </p>
          </div>
        </div>
      )}
    </nav>
  );
}
