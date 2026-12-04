import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
  ArrowRight,
  BookOpen,
  ChevronRight,
  Clock,
  GraduationCap,
  RefreshCw,
  Users,
} from "lucide-react";

import { supabase } from "../../services/supabase";

// ==================================================
// TYPES
// ==================================================

type Programme = {
  id: string;
  slug: string;
  title: string;
  institution: string;
  category: string | null;
  level: string | null;
  duration: string | null;
  image_url: string | null;
  short_description: string | null;
  featured: boolean | null;
};

type AcademicStage = {
  order: number;
  title: string;
  age: string;
  level: string;
};

// ==================================================
// CONFIGURATION
// ==================================================

const MAX_DESCRIPTION_WORDS = 28;
const MAX_FEATURED_COURSES = 3;

// ==================================================
// ACADEMIC STAGE INFORMATION
// ==================================================

function getAcademicStage(programme: Programme): AcademicStage {
  const value = [
    programme.title,
    programme.slug,
    programme.category,
    programme.level,
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();

  if (
    value.includes("early years") ||
    value.includes("early-years") ||
    value.includes("kindergarten") ||
    value.includes("playgroup")
  ) {
    return {
      order: 1,
      title: "Cambridge Early Years",
      age: "3–6 years",
      level: "Playgroup – Reception",
    };
  }

  if (
    value.includes("advanced") ||
    value.includes("a-level") ||
    value.includes("a level") ||
    value.includes("a' level")
  ) {
    return {
      order: 5,
      title: "Cambridge Advanced",
      age: "16–22 years",
      level: "AS & A Level",
    };
  }

  if (value.includes("lower secondary") || value.includes("lower-secondary")) {
    return {
      order: 3,
      title: "Cambridge Lower Secondary",
      age: "11–14 years",
      level: "Years 7–9",
    };
  }

  if (
    value.includes("upper secondary") ||
    value.includes("upper-secondary") ||
    value.includes("igcse")
  ) {
    return {
      order: 4,
      title: "Cambridge Upper Secondary",
      age: "14–17 years",
      level: "Years 10–11",
    };
  }

  if (value.includes("primary")) {
    return {
      order: 2,
      title: "Cambridge Primary",
      age: "5–12 years",
      level: "Years 1–6",
    };
  }

  return {
    order: 99,
    title: programme.title,
    age: "",
    level: programme.level ?? "",
  };
}

// ==================================================
// DESCRIPTION FORMATTER
// ==================================================

function formatDescription(
  description: string | null,
  maxWords = MAX_DESCRIPTION_WORDS,
): string {
  if (!description?.trim()) {
    return "Discover a learning pathway designed to support academic growth, confidence and personal development.";
  }

  const parsedDocument = new DOMParser().parseFromString(
    description,
    "text/html",
  );

  parsedDocument
    .querySelectorAll("script, style")
    .forEach((element) => element.remove());

  parsedDocument
    .querySelectorAll("br, p, div, li, h1, h2, h3, h4")
    .forEach((element) => {
      element.append(" ");
    });

  const cleanText = (parsedDocument.body.textContent ?? "")
    .replace(/\*\*/g, "")
    .replace(/__/g, "")
    .replace(/\s+/g, " ")
    .trim();

  if (!cleanText) {
    return "Explore this academic programme and discover more about the learning opportunities available.";
  }

  const words = cleanText.split(" ");

  if (words.length <= maxWords) {
    return cleanText;
  }

  return `${words
    .slice(0, maxWords)
    .join(" ")
    .replace(/[.,;:!?]+$/, "")}…`;
}

// ==================================================
// MAIN COMPONENT
// ==================================================

export default function CoursesSection() {
  const [schoolProgrammes, setSchoolProgrammes] = useState<Programme[]>([]);

  const [instituteProgrammes, setInstituteProgrammes] = useState<Programme[]>(
    [],
  );

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [retryCount, setRetryCount] = useState(0);

  // ==================================================
  // FETCH PUBLISHED PROGRAMMES
  // ==================================================

  useEffect(() => {
    let active = true;

    async function fetchProgrammes() {
      setLoading(true);
      setError(false);

      try {
        const { data, error: fetchError } = await supabase
          .from("programmes")
          .select(
            "id,slug,title,institution,category,level,duration,image_url,short_description,featured",
          )
          .eq("status", "published")
          .in("institution", ["school", "institute"])
          .order("created_at", { ascending: true });

        if (!active) return;

        if (fetchError) throw fetchError;

        const all = (data ?? []) as Programme[];

        // Arrange school programmes in academic order.

        const school = all
          .filter((programme) => programme.institution === "school")
          .sort(
            (a, b) => getAcademicStage(a).order - getAcademicStage(b).order,
          );

        setSchoolProgrammes(school);

        // Keep Institute courses discreet.

        setInstituteProgrammes(
          all
            .filter(
              (programme) =>
                programme.institution === "institute" &&
                programme.featured === true,
            )
            .reverse()
            .slice(0, MAX_FEATURED_COURSES),
        );
      } catch (err) {
        console.error("Failed to load programmes:", err);

        if (active) {
          setError(true);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    void fetchProgrammes();

    return () => {
      active = false;
    };
  }, [retryCount]);

  // Adjust desktop columns according to programme count.

  const schoolGridClass =
    schoolProgrammes.length === 5
      ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-5"
      : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4";

  return (
    <section
      id="programmes"
      className="bg-[#F8F9FE] px-5 py-14 sm:px-8 lg:py-20"
      aria-labelledby="academic-programmes-heading"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* ==================================================
            SCHOOL ACADEMIC PROGRAMMES
        ================================================== */}

        <div>
          {/* SECTION HEADING */}

          <div className="mx-auto mb-10 max-w-3xl text-center">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#542080]/10 bg-[#F1EBFA] px-4 py-2">
              <GraduationCap size={16} className="text-[#542080]" />

              <span className="text-[10px] font-extrabold uppercase tracking-[0.15em] text-[#542080]">
                Our Academic Programmes
              </span>
            </div>

            <h2
              id="academic-programmes-heading"
              className="text-3xl font-extrabold leading-tight tracking-tight text-[#101A44] sm:text-4xl lg:text-5xl"
            >
              A Learning Journey
              <span className="text-[#542080]"> for Every Learner</span>
            </h2>

            <div className="mx-auto my-4 h-1 w-14 rounded-full bg-[#F5BE20]" />

            <p className="mx-auto max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
              Discover our international academic pathways, from early childhood
              education to advanced secondary learning and university
              preparation.
            </p>
          </div>

          {/* ==========================================
              LOADING STATE
          ========================================== */}

          {loading ? (
            <div
              className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-5"
              aria-busy="true"
              aria-label="Loading academic programmes"
            >
              {Array.from({ length: 5 }, (_, index) => (
                <SchoolCardSkeleton key={index} />
              ))}
            </div>
          ) : error ? (
            /* ERROR STATE */

            <div
              role="alert"
              className="rounded-2xl border border-slate-100 bg-white p-8 text-center"
            >
              <GraduationCap
                size={38}
                className="mx-auto mb-4 text-[#542080]/50"
              />

              <h3 className="mb-2 text-lg font-bold text-[#101A44]">
                Unable to Load Programmes
              </h3>

              <p className="text-sm leading-7 text-slate-600">
                Our academic programmes could not be loaded at this time. Please
                try again.
              </p>

              <button
                type="button"
                onClick={() => setRetryCount((previous) => previous + 1)}
                className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#542080] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#3C1461]"
              >
                <RefreshCw size={16} />
                Try Again
              </button>
            </div>
          ) : schoolProgrammes.length === 0 ? (
            /* EMPTY STATE */

            <div className="rounded-2xl border border-slate-100 bg-white p-8 text-center">
              <GraduationCap
                size={38}
                className="mx-auto mb-4 text-[#542080]/50"
              />

              <h3 className="mb-2 text-lg font-bold text-[#101A44]">
                Academic Programmes
              </h3>

              <p className="text-sm leading-7 text-slate-600">
                More information about our academic pathways will be available
                soon.
              </p>

              <Link
                to="/contact"
                className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#542080] hover:text-[#B8860B]"
              >
                Contact Our School
                <ArrowRight size={16} />
              </Link>
            </div>
          ) : (
            /* SCHOOL PROGRAMME CARDS */

            <div
              className={`grid items-stretch gap-5 xl:gap-6 ${schoolGridClass}`}
            >
              {schoolProgrammes.map((programme) => (
                <SchoolProgrammeCard key={programme.id} programme={programme} />
              ))}
            </div>
          )}

          {/* EXPLORE ALL ACADEMICS */}

          <div className="mt-8 text-center">
            <Link
              to="/academics"
              className="group inline-flex items-center justify-center gap-3 rounded-lg bg-[#542080] px-6 py-3.5 text-sm font-extrabold text-white shadow-sm transition-all hover:bg-[#3C1461] hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#542080] focus-visible:ring-offset-2"
            >
              Explore All Academic Programmes
              <ArrowRight
                size={18}
                className="transition-transform group-hover:translate-x-1 motion-reduce:transform-none"
              />
            </Link>
          </div>
        </div>

        {/* ==================================================
            DISCREET INSTITUTE COURSES
        ================================================== */}

        {!error && (
          <aside
            className="mt-12 border-t border-slate-200 pt-7 lg:mt-16"
            aria-labelledby="professional-courses-heading"
          >
            <div className="rounded-2xl border border-slate-200/80 bg-white/70 p-4 sm:p-6">
              {/* COMPACT SECTION HEADING */}

              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F1EBFA]">
                    <BookOpen size={20} className="text-[#542080]" />
                  </div>

                  <div>
                    <p className="mb-1 text-[10px] font-bold uppercase tracking-[0.12em] text-slate-500">
                      Additional Learning Opportunities
                    </p>

                    <h3
                      id="professional-courses-heading"
                      className="text-lg font-extrabold text-[#101A44]"
                    >
                      Professional & Digital Skills
                    </h3>

                    <p className="mt-1 text-xs leading-5 text-slate-500 sm:text-sm">
                      Short courses and professional training offered by Innovar
                      Institute.
                    </p>
                  </div>
                </div>

                <Link
                  to="/courses"
                  className="inline-flex shrink-0 items-center gap-2 self-start rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-xs font-bold text-[#542080] transition-colors hover:border-[#542080]/30 hover:bg-[#F8F5FC] sm:self-auto"
                >
                  View All Courses
                  <ArrowRight size={15} />
                </Link>
              </div>

              {/* COMPACT FEATURED COURSES */}

              {loading ? (
                <div
                  className="mt-5 grid gap-3 lg:grid-cols-3"
                  aria-busy="true"
                >
                  {Array.from({ length: MAX_FEATURED_COURSES }, (_, index) => (
                    <div
                      key={index}
                      className="h-20 animate-pulse rounded-xl bg-slate-100 motion-reduce:animate-none"
                    />
                  ))}
                </div>
              ) : instituteProgrammes.length > 0 ? (
                <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {instituteProgrammes.map((programme) => (
                    <CompactCourseCard
                      key={programme.id}
                      programme={programme}
                    />
                  ))}
                </div>
              ) : null}
            </div>
          </aside>
        )}
      </div>
    </section>
  );
}

// ==================================================
// SCHOOL PROGRAMME CARD
// ==================================================

function SchoolProgrammeCard({ programme }: { programme: Programme }) {
  const stage = getAcademicStage(programme);

  return (
    <article className="group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_4px_18px_rgba(16,26,68,0.04)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#542080]/20 hover:shadow-[0_10px_25px_rgba(16,26,68,0.08)] motion-reduce:transform-none">
      {/* PROGRAMME IMAGE */}

      <div className="relative h-48 shrink-0 overflow-hidden bg-[#F1EBFA] sm:h-44 xl:h-48 2xl:h-44">
        <ProgrammeImage
          src={programme.image_url}
          alt={`${stage.title} at Innovar International School`}
        />

        {/* IMAGE OVERLAY */}

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#101A44]/25 via-transparent to-transparent" />

        {/* AGE LABEL */}

        {stage.age && (
          <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-md bg-white/95 px-2.5 py-1.5 text-[11px] font-extrabold text-[#542080] shadow-sm">
            <Users size={13} />
            Ages {stage.age}
          </span>
        )}
      </div>

      {/* PROGRAMME INFORMATION */}

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        {/* PROGRAMME LEVEL */}

        {stage.level && (
          <div className="mb-2 flex items-start gap-1.5">
            <GraduationCap
              size={15}
              className="mt-0.5 shrink-0 text-[#B8860B]"
            />

            <span className="text-xs font-semibold leading-5 text-[#946B08]">
              {stage.level}
            </span>
          </div>
        )}

        {/* TITLE */}

        <h3 className="mb-2 break-words text-lg font-extrabold leading-snug text-[#101A44] transition-colors group-hover:text-[#542080]">
          {stage.title}
        </h3>

        {/* SHORT DESCRIPTION */}

        <p className="mb-4 break-words text-sm leading-6 text-slate-600">
          {formatDescription(programme.short_description)}
        </p>

        {/* PROGRAMME DETAILS LINK */}

        <div className="mt-auto border-t border-slate-100 pt-3">
          <Link
            to={`/programmes/${programme.slug}`}
            aria-label={`Explore ${stage.title}`}
            className="group/link flex items-center justify-between gap-2 rounded-sm text-sm font-extrabold text-[#542080] transition-colors hover:text-[#B8860B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#542080]"
          >
            Explore Programme
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#F1EBFA] transition-colors group-hover/link:bg-[#542080] group-hover/link:text-white">
              <ArrowRight
                size={15}
                className="transition-transform group-hover/link:translate-x-0.5 motion-reduce:transform-none"
              />
            </span>
          </Link>
        </div>
      </div>
    </article>
  );
}

// ==================================================
// COMPACT INSTITUTE COURSE CARD
// ==================================================

function CompactCourseCard({ programme }: { programme: Programme }) {
  return (
    <Link
      to={`/programmes/${programme.slug}`}
      className="group flex min-w-0 items-center gap-3 rounded-xl border border-slate-200/80 bg-white p-3 transition-all hover:border-[#542080]/25 hover:bg-[#FCFAFF] hover:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#542080]"
    >
      {/* SMALL COURSE THUMBNAIL */}

      <div className="h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-[#F1EBFA]">
        <ProgrammeImage src={programme.image_url} alt="" compact />
      </div>

      {/* COURSE INFORMATION */}

      <div className="min-w-0 flex-1">
        <h4 className="line-clamp-2 text-sm font-bold leading-5 text-[#101A44] transition-colors group-hover:text-[#542080]">
          {programme.title}
        </h4>

        {programme.duration ? (
          <div className="mt-1.5 flex items-center gap-1.5">
            <Clock size={12} className="shrink-0 text-[#B8860B]" />

            <span className="truncate text-[11px] text-slate-500">
              {programme.duration}
            </span>
          </div>
        ) : programme.category ? (
          <p className="mt-1.5 truncate text-[11px] text-slate-500">
            {programme.category}
          </p>
        ) : null}
      </div>

      <ChevronRight
        size={17}
        className="shrink-0 text-slate-400 transition-all group-hover:translate-x-0.5 group-hover:text-[#542080] motion-reduce:transform-none"
      />
    </Link>
  );
}

// ==================================================
// REUSABLE IMAGE COMPONENT
// ==================================================

function ProgrammeImage({
  src,
  alt,
  compact = false,
}: {
  src: string | null;
  alt: string;
  compact?: boolean;
}) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  const imageAvailable = Boolean(src?.trim()) && failedSrc !== src;

  if (imageAvailable && src) {
    return (
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        onError={() => setFailedSrc(src)}
        className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105 motion-reduce:transform-none"
      />
    );
  }

  // Compact fallback for Institute courses.

  if (compact) {
    return (
      <div
        aria-hidden="true"
        className="flex h-full w-full items-center justify-center bg-[#F1EBFA]"
      >
        <BookOpen size={25} strokeWidth={1.6} className="text-[#542080]/65" />
      </div>
    );
  }

  // Branded fallback for school programmes.

  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#F1EBFA] via-[#F8F5FC] to-[#E5EAF8]">
      <div
        aria-hidden="true"
        className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-[#542080]/5"
      />

      <div
        aria-hidden="true"
        className="absolute -bottom-10 -left-8 h-32 w-32 rounded-full bg-[#092C80]/5"
      />

      <div className="relative flex h-12 w-12 items-center justify-center rounded-xl border border-white/80 bg-white/75 shadow-sm">
        <GraduationCap size={27} strokeWidth={1.5} className="text-[#542080]" />
      </div>

      <span className="relative mt-2 text-xs font-black uppercase tracking-[0.18em] text-[#092C80]">
        Innovar
      </span>

      <span className="relative mt-1 text-[9px] font-semibold uppercase tracking-wider text-[#542080]/70">
        International School
      </span>
    </div>
  );
}

// ==================================================
// SCHOOL CARD LOADING SKELETON
// ==================================================

function SchoolCardSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="overflow-hidden rounded-2xl border border-slate-100 bg-white"
    >
      <div className="h-48 animate-pulse bg-slate-200 motion-reduce:animate-none sm:h-44 xl:h-48 2xl:h-44" />

      <div className="space-y-3 p-4 sm:p-5">
        <div className="h-3 w-24 animate-pulse rounded bg-slate-200 motion-reduce:animate-none" />

        <div className="h-5 w-4/5 animate-pulse rounded bg-slate-200 motion-reduce:animate-none" />

        <div className="space-y-2">
          <div className="h-3 w-full animate-pulse rounded bg-slate-100 motion-reduce:animate-none" />

          <div className="h-3 w-full animate-pulse rounded bg-slate-100 motion-reduce:animate-none" />

          <div className="h-3 w-3/4 animate-pulse rounded bg-slate-100 motion-reduce:animate-none" />
        </div>

        <div className="border-t border-slate-100 pt-3">
          <div className="h-4 w-32 animate-pulse rounded bg-slate-200 motion-reduce:animate-none" />
        </div>
      </div>
    </div>
  );
}
