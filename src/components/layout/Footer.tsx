import { Link } from "react-router-dom";
import {
  ArrowRight,
  ExternalLink,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";

import logo from "../../assets/logo.jpeg";

const quickLinks = [
  { name: "Home", path: "/" },
  { name: "About Us", path: "/about" },
  { name: "Admissions", path: "/admissions" },
  { name: "Campus Life", path: "/student-life" },
  { name: "News & Events", path: "/news" },
  { name: "Contact Us", path: "/contact" },
];

const academicLinks = [
  { name: "Academics", path: "/academics" },
  { name: "Kindergarten", path: "/academics" },
  { name: "Primary Education", path: "/academics" },
  { name: "Secondary & IGCSE", path: "/academics" },
  { name: "Innovar Institute", path: "/courses" },
  { name: "Gallery", path: "/gallery" },
];

const resourceLinks = [
  { name: "Admissions", path: "/admissions" },
  { name: "Programmes", path: "/courses" },
  { name: "Downloads", path: "/downloads" },
  { name: "News & Events", path: "/news" },
];

const phoneNumbers = [
  { label: "+254 720 658 818", number: "+254720658818" },
  { label: "+254 101 400 630", number: "+254101400630" },
  { label: "+254 795 636 384", number: "+254795636384" },
];

const footerLinkStyle =
  "text-sm text-white/65 transition-colors hover:text-[#F5BE20]";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#101A44] text-white">
      {/* TOP ACCENT */}
      <div className="h-1 w-full bg-gradient-to-r from-[#092C80] via-[#542080] to-[#F5BE20]" />

      <div className="mx-auto max-w-7xl px-5 pb-10 pt-14 sm:px-8 lg:pt-16">
        {/* MAIN FOOTER NAVIGATION */}
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr] lg:gap-8">
          {/* BRAND */}
          <div>
            <Link to="/" className="mb-5 inline-flex items-center gap-3">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-white p-2">
                <img
                  src={logo}
                  alt="Innovar logo"
                  className="h-full w-full object-contain"
                />
              </div>

              <div>
                <h3 className="text-xl font-black tracking-wide">INNOVAR</h3>

                <p className="max-w-[180px] text-[10px] font-semibold uppercase leading-4 tracking-wide text-white/65">
                  International School & Institute
                </p>
              </div>
            </Link>

            <p className="max-w-sm text-sm leading-7 text-white/65">
              Discover international academic pathways, practical technical
              education and opportunities for personal development in Kakamega,
              Kenya.
            </p>

            <div className="mt-5 flex items-center gap-2 text-sm font-bold italic text-[#F5BE20]">
              <GraduationCap size={18} />
              Aspire. Actualize. Inspire.
            </div>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h4 className="text-sm font-extrabold">Quick Links</h4>

            <div className="mb-5 mt-4 h-[3px] w-10 rounded-full bg-[#F5BE20]" />

            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link to={link.path} className={footerLinkStyle}>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* OUR EDUCATION */}
          <div>
            <h4 className="text-sm font-extrabold">Our Education</h4>

            <div className="mb-5 mt-4 h-[3px] w-10 rounded-full bg-[#F5BE20]" />

            <ul className="space-y-3">
              {academicLinks.map((link) => (
                <li key={link.name}>
                  <Link to={link.path} className={footerLinkStyle}>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* RESOURCES */}
          <div>
            <h4 className="text-sm font-extrabold">Resources</h4>

            <div className="mb-5 mt-4 h-[3px] w-10 rounded-full bg-[#F5BE20]" />

            <ul className="space-y-3">
              {resourceLinks.map((link) => (
                <li key={link.name}>
                  <Link to={link.path} className={footerLinkStyle}>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* CONTACT INFORMATION STRIP */}
        <div className="mt-12 grid gap-8 rounded-2xl border border-white/10 bg-white/[0.04] p-6 sm:p-8 lg:grid-cols-3 lg:gap-6">

          {/* LOCATION */}
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#F5BE20]/10">
              <MapPin size={19} className="text-[#F5BE20]" />
            </div>

            <div className="min-w-0">
              <h4 className="mb-2 text-sm font-bold">Visit Us</h4>

              <p className="text-xs leading-6 text-white/65">
                Amalemba Afya, 100m off Kisumu–Kakamega Road, Kakamega, Kenya
              </p>

              <div className="mt-3 border-l-2 border-[#F5BE20]/70 pl-3">
                <p className="text-xs font-semibold text-white/85">
                  Two Neighbouring Institutions
                </p>

                <p className="mt-1 text-xs leading-5 text-white/55">
                  Innovar International School and Innovar Institute are located
                  next to each other in separate compounds.
                </p>
              </div>

              <a
                href="https://www.google.com/maps/search/?api=1&query=Amalemba%20Afya%20Kakamega%20Kenya"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#F5BE20] transition-colors hover:text-white"
              >
                View on Google Maps
                <ExternalLink size={12} />
              </a>
            </div>
          </div>

          {/* PHONE */}
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#F5BE20]/10">
              <Phone size={19} className="text-[#F5BE20]" />
            </div>

            <div>
              <h4 className="mb-2 text-sm font-bold">Call Us</h4>

              <div className="flex flex-col gap-1.5">
                {phoneNumbers.map((phone) => (
                  <a
                    key={phone.number}
                    href={`tel:${phone.number}`}
                    className="text-xs text-white/65 transition-colors hover:text-[#F5BE20]"
                  >
                    {phone.label}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* EMAIL */}
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#F5BE20]/10">
              <Mail size={19} className="text-[#F5BE20]" />
            </div>

            <div className="min-w-0">
              <h4 className="mb-2 text-sm font-bold">Email Us</h4>

              <a
                href="mailto:info@innovarschool.com"
                className="break-all text-xs text-white/65 transition-colors hover:text-[#F5BE20]"
              >
                info@innovarschool.com
              </a>

              <p className="mt-2 text-xs leading-6 text-white/45">
                For admissions and general enquiries
              </p>
            </div>
          </div>
        </div>

        {/* ADMISSIONS BANNER */}
        <div className="mt-8 flex flex-col items-start justify-between gap-6 rounded-2xl border border-white/10 bg-white/5 p-7 sm:flex-row sm:items-center sm:p-8">
          <div>
            <h4 className="mb-2 text-xl font-extrabold">
              Begin Your Innovar Journey
            </h4>

            <p className="text-sm leading-7 text-white/65">
              Explore international education and practical training
              opportunities at Innovar.
            </p>
          </div>

          <Link
            to="/apply"
            className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-[#F5BE20] px-6 py-3.5 text-sm font-extrabold text-[#092C80] transition-colors hover:bg-[#FFD34D]"
          >
            Apply Now
            <ArrowRight size={17} />
          </Link>
        </div>
      </div>

      {/* BOTTOM COPYRIGHT & DEVELOPER CREDIT */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-5 py-5 text-center sm:px-8 md:flex-row md:text-left">
          <p className="text-xs text-white/45">
            © {year} Innovar International School & Institute. All rights
            reserved.
          </p>

          <p className="text-xs text-white/45">
            Designed & Developed by{" "}
            <a
              href="https://wa.me/25496577415"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-white/70 transition-colors hover:text-[#F5BE20]"
              aria-label="Contact devsam.io on WhatsApp"
            >
              devsam.io
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
