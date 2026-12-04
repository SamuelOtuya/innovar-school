import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

import {
  ArrowRight,
  CheckCircle2,
  GraduationCap,
  MapPin,
  X,
} from "lucide-react";

import logo from "../../assets/logo.jpeg";

// ==================================================
// POPUP CONFIGURATION
// ==================================================

const POPUP_CONFIG = {
  enabled: true,
  year: "2027",
  delay: 3000,
  repeatAfterHours: 24,
  storageKey: "innovar-admissions-popup-2027",
};

const academicProgrammes = [
  "Cambridge Early Years",
  "Primary Education",
  "Lower Secondary",
  "Upper Secondary & IGCSE",
];

// ==================================================
// ADMISSIONS POPUP
// ==================================================

export default function AdmissionsPopup() {
  const [isOpen, setIsOpen] = useState(false);

  const dialogRef = useRef<HTMLDialogElement>(null);

  // ==================================================
  // DISPLAY TIMER
  // ==================================================

  useEffect(() => {
    if (!POPUP_CONFIG.enabled) return;

    let lastShown = 0;

    try {
      lastShown = Number(localStorage.getItem(POPUP_CONFIG.storageKey) || "0");
    } catch {
      // Continue if browser storage is unavailable.
    }

    const repeatInterval = POPUP_CONFIG.repeatAfterHours * 60 * 60 * 1000;

    if (Date.now() - lastShown < repeatInterval) {
      return;
    }

    const timer = window.setTimeout(() => {
      setIsOpen(true);

      try {
        localStorage.setItem(POPUP_CONFIG.storageKey, String(Date.now()));
      } catch {
        // Popup still works without browser storage.
      }
    }, POPUP_CONFIG.delay);

    return () => window.clearTimeout(timer);
  }, []);

  // ==================================================
  // OPEN DIALOG AND PREVENT BACKGROUND SCROLLING
  // ==================================================

  useEffect(() => {
    if (!isOpen) return;

    const dialog = dialogRef.current;

    if (!dialog) return;

    const previousOverflow = document.body.style.overflow;
    const previousFocus = document.activeElement;

    if (!dialog.open) {
      dialog.showModal();
    }

    document.body.style.overflow = "hidden";

    return () => {
      if (dialog.open) {
        dialog.close();
      }

      document.body.style.overflow = previousOverflow;

      if (previousFocus instanceof HTMLElement) {
        previousFocus.focus();
      }
    };
  }, [isOpen]);

  function closePopup() {
    setIsOpen(false);
  }

  if (!isOpen) return null;

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="admissions-popup-title"
      aria-describedby="admissions-popup-description"
      onCancel={(event) => {
        event.preventDefault();
        closePopup();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          closePopup();
        }
      }}
      className="fixed inset-0 m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-[480px] overflow-y-auto rounded-2xl border-0 bg-white p-0 shadow-2xl backdrop:bg-[#101A44]/70 backdrop:backdrop-blur-sm"
    >
      <div className="innovar-popup-content relative overflow-hidden rounded-2xl">
        {/* POPUP HEADER */}

        <div className="relative overflow-hidden bg-[#101A44] px-6 pb-7 pt-7 text-center text-white sm:px-8">
          {/* Decorative Background */}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full border-[35px] border-white/5"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-16 h-56 w-56 rounded-full border-[35px] border-white/5"
          />

          {/* Close Button */}

          <button
            type="button"
            onClick={closePopup}
            aria-label="Close admissions announcement"
            className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5BE20]"
          >
            <X size={20} />
          </button>

          {/* School Logo */}

          <div className="relative mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-xl bg-white p-2 shadow-lg">
            <img
              src={logo}
              alt="Innovar International School"
              className="h-full w-full object-contain"
            />
          </div>

          <p className="relative mb-3 text-[10px] font-bold uppercase tracking-[0.18em] text-white/80">
            Innovar International School
          </p>

          <h2
            id="admissions-popup-title"
            className="relative text-3xl font-black tracking-tight sm:text-4xl"
          >
            ADMISSIONS{" "}
            <span className="text-[#F5BE20]">{POPUP_CONFIG.year}</span>
          </h2>

          <p className="relative mt-3 text-xs font-medium italic tracking-wide text-[#F5BE20]">
            Aspire. Actualize. Inspire.
          </p>
        </div>

        {/* GOLD ACCENT */}

        <div className="h-1.5 bg-gradient-to-r from-[#F5BE20] via-[#FFD970] to-[#F5BE20]" />

        {/* POPUP BODY */}

        <div className="px-6 pb-6 pt-6 text-center sm:px-8">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#F1EBFA]">
            <GraduationCap size={27} className="text-[#542080]" />
          </div>

          <h3 className="text-2xl font-extrabold leading-tight text-[#101A44] sm:text-3xl">
            Enrolment is Now Open!
          </h3>

          <p
            id="admissions-popup-description"
            className="mx-auto mt-3 max-w-sm text-sm leading-7 text-slate-600"
          >
            Give your child an inspiring start towards a brighter future through
            quality international education.
          </p>

          {/* ACADEMIC PROGRAMMES */}

          <div className="mt-5 rounded-xl border border-slate-100 bg-[#F8F9FE] p-4 text-left">
            <p className="mb-3 text-[10px] font-extrabold uppercase tracking-widest text-[#542080]">
              Explore Our Academic Pathways
            </p>

            <ul className="space-y-2.5">
              {academicProgrammes.map((programme) => (
                <li key={programme} className="flex items-center gap-2.5">
                  <CheckCircle2 size={16} className="shrink-0 text-[#542080]" />

                  <span className="text-sm font-medium text-[#101A44]">
                    {programme}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* SCHOOL LOCATION */}

          <div className="my-5 flex items-center justify-center gap-2">
            <MapPin size={15} className="shrink-0 text-[#542080]" />

            <p className="text-xs text-slate-500">
              Amalemba Afya, Kakamega, Kenya
            </p>
          </div>

          {/* ACTION BUTTONS */}

          <div className="grid grid-cols-2 gap-3">
            <Link
              to="/apply"
              onClick={closePopup}
              className="group inline-flex items-center justify-center gap-2 rounded-lg bg-[#F5BE20] px-3 py-3.5 text-sm font-extrabold text-[#101A44] transition-colors hover:bg-[#FFD34D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#542080]"
            >
              Apply Now
              <ArrowRight
                size={17}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>

            <Link
              to="/admissions"
              onClick={closePopup}
              className="inline-flex items-center justify-center rounded-lg border-2 border-[#542080] px-3 py-3 text-sm font-bold text-[#542080] transition-colors hover:bg-[#542080] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#542080]"
            >
              Admissions
            </Link>
          </div>

          {/* DISMISS LINK */}

          <button
            type="button"
            onClick={closePopup}
            className="mt-5 text-xs font-medium text-slate-500 underline decoration-slate-300 underline-offset-4 transition-colors hover:text-[#542080]"
          >
            Continue browsing website
          </button>
        </div>
      </div>

      {/* POPUP ANIMATION */}

      <style>{`
        @keyframes innovarPopupEnter {
          from {
            opacity: 0;
            transform: translateY(12px) scale(0.96);
          }

          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        .innovar-popup-content {
          animation: innovarPopupEnter 0.35s ease-out;
        }

        @media (prefers-reduced-motion: reduce) {
          .innovar-popup-content {
            animation: none;
          }
        }
      `}</style>
    </dialog>
  );
}
