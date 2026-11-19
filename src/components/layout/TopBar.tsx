
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";

export default function TopBar() {
  return (
    <div className="hidden bg-[#092C80] text-white lg:block">
      <div className="mx-auto flex max-w-[1600px] items-center justify-between gap-3 px-5 py-2 xl:gap-4 xl:px-8 2xl:px-10">

        {/* Location */}
        <div className="flex min-w-0 items-center gap-1.5 text-[10px] text-white/85 xl:text-[11px]">
          <MapPin
            size={12}
            className="shrink-0 text-[#F5BE20]"
          />

          <span className="truncate">
            Amalemba Afya, 100m off Kisumu–Kakamega Road, Kakamega, Kenya
          </span>
        </div>

        {/* Phone Numbers */}
        <div className="flex shrink-0 items-center gap-1.5 whitespace-nowrap text-[10px] text-white/85 xl:gap-2 xl:text-[11px]">
          <Phone
            size={12}
            className="shrink-0 text-[#F5BE20]"
          />

          <a
            href="tel:+254720658818"
            className="transition-colors hover:text-[#F5BE20]"
          >
            +254720658818
          </a>

          <span className="text-white/40">|</span>

          <a
            href="tel:+254101400630"
            className="transition-colors hover:text-[#F5BE20]"
          >
            +254101400630
          </a>

          <span className="text-white/40">|</span>

          <a
            href="tel:+254795636384"
            className="transition-colors hover:text-[#F5BE20]"
          >
            +254795636384
          </a>
        </div>

        {/* Email Address */}
        <a
          href="mailto:info@innovarschool.com"
          className="flex shrink-0 items-center gap-1.5 whitespace-nowrap text-[10px] text-white/85 transition-colors hover:text-[#F5BE20] xl:text-[11px]"
        >
          <Mail
            size={12}
            className="shrink-0 text-[#F5BE20]"
          />

          <span>info@innovarschool.com</span>
        </a>

        {/* School Motto */}
        <div className="hidden shrink-0 items-center gap-1.5 whitespace-nowrap 2xl:flex">
          <GraduationCap
            size={13}
            className="text-[#F5BE20]"
          />

          <span className="text-[11px] font-semibold tracking-wide text-white/90">
            Aspire. Actualize. Inspire.
          </span>
        </div>

        {/* Contact Link */}
        <Link
          to="/contact"
          className="hidden shrink-0 items-center gap-1 whitespace-nowrap text-[10px] font-bold text-[#F5BE20] transition-colors hover:text-white xl:inline-flex xl:text-[11px]"
        >
          Contact Our Team
          <ArrowUpRight size={12} />
        </Link>

      </div>
    </div>
  );
}
