import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
  ArrowRight,
  Baby,
  BookOpenCheck,
  CheckCircle2,
  GraduationCap,
  FlaskConical,
  School,
  LibraryBig,
  Users,
  RefreshCw,
  MessageCircle,
} from "lucide-react";

import PageHeader from "../components/common/PageHeader";
import MarkdownContent from "../components/common/MarkdownContent";
import { supabase } from "../services/supabase";

// ==================================================
// TYPES
// ==================================================

type AcademicProgramme = {
  id: string;
  slug: string;
  title: string;
  category: string | null;
  level: string | null;
  image_url: string | null;
  short_description: string | null;
  learning_outcomes: string[] | null;
};

// ==================================================
// ACADEMIC STAGE CONFIGURATION
// ==================================================

const academicStages = [
  {
    order: 1,
    title: "Cambridge Early Years",
    age: "3–6 years",
    level: "Playgroup – Reception",
    label: "Early Years",
    icon: Baby,
    background: "bg-[#F4EAFB]",
    iconColor: "text-[#542080]",
    badge: "bg-[#542080]",
  },
  {
    order: 2,
    title: "Cambridge Primary",
    age: "5–12 years",
    level: "Years 1–6",
    label: "Primary",
    icon: BookOpenCheck,
    background: "bg-[#EAF1FF]",
    iconColor: "text-[#092C80]",
    badge: "bg-[#092C80]",
  },
  {
    order: 3,
    title: "Cambridge Lower Secondary",
    age: "11–14 years",
    level: "Years 7–9",
    label: "Lower Secondary",
    icon: FlaskConical,
    background: "bg-[#FFF5DC]",
    iconColor: "text-[#946B08]",
    badge: "bg-[#946B08]",
  },
  {
    order: 4,
    title: "Cambridge Upper Secondary",
    age: "14–17 years",
    level: "Years 10–11 · IGCSE",
    label: "Upper Secondary",
    icon: LibraryBig,
    background: "bg-[#EAF7F3]",
    iconColor: "text-[#087F69]",
    badge: "bg-[#087F69]",
  },
  {
    order: 5,
    title: "Cambridge Advanced",
    age: "16–22 years",
    level: "AS & A Level",
    label: "Advanced",
    icon: GraduationCap,
    background: "bg-[#E9EDF8]",
    iconColor: "text-[#101A44]",
    badge: "bg-[#101A44]",
  },
];

// ==================================================
// IDENTIFY ACADEMIC STAGE
// ==================================================

function getAcademicStage(programme: AcademicProgramme) {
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
    return academicStages[0];
  }

  if (
    value.includes("advanced") ||
    value.includes("a-level") ||
    value.includes("a level") ||
    value.includes("a' level")
  ) {
    return academicStages[4];
  }

  if (value.includes("lower secondary") || value.includes("lower-secondary")) {
    return academicStages[2];
  }

  if (
    value.includes("upper secondary") ||
    value.includes("upper-secondary") ||
    value.includes("igcse")
  ) {
    return academicStages[3];
  }

  if (value.includes("primary")) {
    return academicStages[1];
  }

  return {
    order: 99,
    title: programme.title,
    age: "",
    level: programme.level ?? "",
    label: programme.category ?? "Academic Programme",
    icon: GraduationCap,
    background: "bg-[#F1EBFA]",
    iconColor: "text-[#542080]",
    badge: "bg-[#542080]",
  };
}

// ==================================================
// SHORT DESCRIPTION FORMATTER
// ==================================================

function formatDescription(description: string | null, maxWords = 40) {
  if (!description?.trim()) {
    return "Explore this international academic pathway and discover the learning opportunities available.";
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
    .forEach((element) => element.append(" "));

  const cleanText = (parsedDocument.body.textContent ?? "")
    .replace(/\*\*/g, "")
    .replace(/__/g, "")
    .replace(/\s+/g, " ")
    .trim();

  if (!cleanText) {
    return "Explore this international academic pathway.";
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
// MAIN ACADEMICS PAGE
// ==================================================

export default function Academics() {
  const [pathways, setPathways] = useState<AcademicProgramme[]>([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [retryCount, setRetryCount] = useState(0);

  // ==================================================
  // LOAD PUBLISHED SCHOOL PROGRAMMES
  // ==================================================

  useEffect(() => {
    let active = true;

    async function loadPathways() {
      setLoading(true);
      setError(false);

      try {
        const { data, error: fetchError } = await supabase
          .from("programmes")
          .select(
            "id,slug,title,category,level,image_url,short_description,learning_outcomes",
          )
          .eq("institution", "school")
          .eq("status", "published")
          .order("created_at", { ascending: true });

        if (!active) return;

        if (fetchError) throw fetchError;

        const programmes = ((data ?? []) as AcademicProgramme[]).sort(
          (a, b) => getAcademicStage(a).order - getAcademicStage(b).order,
        );

        setPathways(programmes);
      } catch (err) {
        console.error("Failed to load academic pathways:", err);

        if (active) {
          setError(true);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    void loadPathways();

    return () => {
      active = false;
    };
  }, [retryCount]);

  return (
    <>
      {/* ==============================================
          PAGE HEADER
      ============================================== */}

      <PageHeader
        title="Our Academics"
        subtitle="Explore the international academic pathways at Innovar International School."
      />

      {/* ==============================================
          INTRODUCTION
      ============================================== */}

      <section className="bg-white px-5 py-14 sm:px-8 lg:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          {/* INTRODUCTION CONTENT */}

          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#542080]">
              Academic Excellence
            </p>

            <h2 className="mb-5 text-3xl font-extrabold leading-tight tracking-tight text-[#101A44] sm:text-4xl lg:text-5xl">
              Inspiring Learning
              <span className="block text-[#542080]">At Every Stage</span>
            </h2>

            <div className="mb-6 h-1 w-14 rounded-full bg-[#F5BE20]" />

            <p className="mb-4 text-sm leading-7 text-slate-600 sm:text-base">
              Innovar International School provides international academic
              education in Kakamega, Kenya, supporting learners from early
              childhood through advanced secondary education and university
              preparation.
            </p>

            <p className="mb-6 text-sm leading-7 text-slate-600 sm:text-base">
              Our academic pathways include Cambridge International Education
              and Pearson Edexcel, with opportunities for learners to develop
              subject knowledge, practical abilities, creativity and confidence.
            </p>

            {/* CURRICULUM LABELS */}

            <div className="flex flex-wrap gap-3">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#F1EBFA] px-4 py-2 text-xs font-bold text-[#542080]">
                <CheckCircle2 size={15} />
                Cambridge Pathways
              </span>

              <span className="inline-flex items-center gap-2 rounded-full bg-[#EAF1FF] px-4 py-2 text-xs font-bold text-[#092C80]">
                <CheckCircle2 size={15} />
                Pearson Edexcel
              </span>
            </div>

            {/* QUICK ACTION */}

            <a
              href="#academic-pathways"
              className="mt-7 inline-flex items-center gap-2 text-sm font-extrabold text-[#542080] transition-colors hover:text-[#946B08]"
            >
              Explore Our Academic Pathways
              <ArrowRight size={17} />
            </a>
          </div>

          {/* ==========================================
              ACADEMIC PROGRESSION
          ========================================== */}

          <div className="rounded-3xl bg-[#101A44] p-6 text-white shadow-lg sm:p-8">
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10">
                <School size={23} className="text-[#F5BE20]" />
              </div>

              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-[#F5BE20]">
                  The Innovar Journey
                </p>

                <h3 className="text-lg font-extrabold sm:text-xl">
                  Academic Progression
                </h3>
              </div>
            </div>

            {loading ? (
              <p className="text-sm text-white/70">
                Loading academic pathways...
              </p>
            ) : error ? (
              <p className="text-sm text-white/70">
                Academic pathways are temporarily unavailable.
              </p>
            ) : pathways.length === 0 ? (
              <p className="text-sm text-white/70">
                Academic pathways will be available soon.
              </p>
            ) : (
              <div>
                {pathways.map((pathway, index) => {
                  const stage = getAcademicStage(pathway);
                  const Icon = stage.icon;

                  return (
                    <div key={pathway.id} className="flex gap-3">
                      {/* TIMELINE ICON */}

                      <div className="flex flex-col items-center">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#F5BE20]/40 bg-white/10">
                          <Icon size={19} className="text-[#F5BE20]" />
                        </div>

                        {index < pathways.length - 1 && (
                          <div className="min-h-5 w-px flex-1 bg-white/20" />
                        )}
                      </div>

                      {/* TIMELINE CONTENT */}

                      <div
                        className={`min-w-0 flex-1 ${
                          index < pathways.length - 1 ? "pb-5" : "pb-0"
                        }`}
                      >
                        <Link
                          to={`/programmes/${pathway.slug}`}
                          className="text-sm font-bold leading-6 text-white transition-colors hover:text-[#F5BE20] sm:text-base"
                        >
                          {stage.title}
                        </Link>

                        <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-white/65">
                          {stage.level && <span>{stage.level}</span>}

                          {stage.age && (
                            <>
                              {stage.level && <span aria-hidden="true">·</span>}

                              <span>Ages {stage.age}</span>
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ==============================================
          ACADEMIC PATHWAYS
      ============================================== */}

      <section
        id="academic-pathways"
        className="scroll-mt-24 bg-[#F8F9FE] px-5 py-14 sm:px-8 lg:py-20"
      >
        <div className="mx-auto max-w-7xl">
          {/* SECTION HEADING */}

          <div className="mx-auto mb-10 max-w-3xl text-center">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#542080]">
              Our Academic Programmes
            </p>

            <h2 className="text-3xl font-extrabold leading-tight text-[#101A44] sm:text-4xl lg:text-5xl">
              Explore Our
              <span className="text-[#542080]"> Learning Pathways</span>
            </h2>

            <div className="mx-auto my-4 h-1 w-14 rounded-full bg-[#F5BE20]" />

            <p className="text-sm leading-7 text-slate-600 sm:text-base">
              Discover the international academic pathways available at Innovar
              International School, from Early Years to Cambridge Advanced.
            </p>
          </div>

          {/* ==========================================
              LOADING STATE
          ========================================== */}

          {loading ? (
            <div
              className="grid gap-5 md:grid-cols-2"
              aria-busy="true"
              aria-label="Loading academic programmes"
            >
              {Array.from({ length: 5 }, (_, index) => (
                <AcademicCardSkeleton key={index} />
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

              <h3 className="text-lg font-bold text-[#101A44]">
                Unable to Load Academic Programmes
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-600">
                Please try again to view our academic pathways.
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
          ) : pathways.length === 0 ? (
            /* EMPTY STATE */

            <div className="rounded-2xl border border-slate-100 bg-white p-8 text-center">
              <GraduationCap
                size={38}
                className="mx-auto mb-4 text-[#542080]/50"
              />

              <h3 className="text-lg font-bold text-[#101A44]">
                Academic Programmes
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-600">
                More information about our academic programmes will be available
                soon.
              </p>

              <Link
                to="/contact"
                className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#542080] hover:text-[#946B08]"
              >
                Contact Our School
                <ArrowRight size={16} />
              </Link>
            </div>
          ) : (
            /* ACADEMIC PROGRAMME CARDS */

            <div className="grid items-start gap-5 md:grid-cols-2 lg:gap-6">
              {pathways.map((pathway, index) => (
                <AcademicPathwayCard
                  key={pathway.id}
                  pathway={pathway}
                  fullWidth={
                    pathways.length % 2 !== 0 && index === pathways.length - 1
                  }
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ==============================================
          ADMISSIONS CALL TO ACTION
      ============================================== */}

      <section className="bg-white px-5 py-12 sm:px-8 lg:py-16">
        <div className="mx-auto max-w-7xl">
          <div className="relative isolate overflow-hidden rounded-3xl bg-[#101A44] p-7 text-white sm:p-10 lg:p-12">
            {/* DECORATIVE BACKGROUND */}

            <div
              aria-hidden="true"
              className="absolute -right-16 -top-20 -z-10 h-64 w-64 rounded-full border-[40px] border-white/5"
            />

            <div
              aria-hidden="true"
              className="absolute -bottom-20 right-32 -z-10 h-48 w-48 rounded-full bg-[#542080]/40"
            />

            <div className="flex flex-col justify-between gap-7 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-[#F5BE20]">
                  Aspire. Actualize. Inspire.
                </p>

                <h2 className="text-2xl font-extrabold leading-tight sm:text-3xl lg:text-4xl">
                  Find the Right Academic Pathway
                </h2>

                <p className="mt-3 text-sm leading-7 text-white/75 sm:text-base">
                  Our admissions team is available to help parents and learners
                  understand our academic programmes, entry requirements and
                  educational opportunities.
                </p>
              </div>

              <div className="flex shrink-0 flex-wrap gap-3">
                <Link
                  to="/admissions"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#F5BE20] px-6 py-3.5 text-sm font-extrabold text-[#101A44] transition-colors hover:bg-[#E5AB10]"
                >
                  Admissions
                  <ArrowRight size={17} />
                </Link>

                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/30 px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-white/10"
                >
                  <MessageCircle size={17} />
                  Contact Us
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

// ==================================================
// ACADEMIC PATHWAY CARD
// ==================================================

function AcademicPathwayCard({
  pathway,
  fullWidth = false,
}: {
  pathway: AcademicProgramme;
  fullWidth?: boolean;
}) {
  const stage = getAcademicStage(pathway);
  const Icon = stage.icon;

  const [failedImage, setFailedImage] = useState<string | null>(null);

  const subjects = (pathway.learning_outcomes ?? [])
    .filter((item) => typeof item === "string" && item.trim())
    .slice(0, 4);

  const imageAvailable =
    Boolean(pathway.image_url?.trim()) && failedImage !== pathway.image_url;

  return (
    <article
      id={pathway.slug}
      className={`group min-w-0 scroll-mt-28 overflow-hidden rounded-2xl border border-slate-200/70 bg-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#542080]/20 hover:shadow-lg motion-reduce:transform-none ${
        fullWidth ? "md:col-span-2" : ""
      }`}
    >
      <div className={fullWidth ? "grid lg:grid-cols-[0.85fr_1.15fr]" : ""}>
        {/* ==========================================
            COMPACT COLOURED HEADER
        ========================================== */}

        <div
          className={`relative isolate overflow-hidden p-5 sm:p-6 ${stage.background} ${
            fullWidth ? "flex flex-col justify-center" : ""
          }`}
        >
          {/* BACKGROUND IMAGE */}

          {imageAvailable && pathway.image_url && (
            <img
              src={pathway.image_url}
              alt=""
              loading="lazy"
              decoding="async"
              onError={() => setFailedImage(pathway.image_url)}
              className="absolute inset-0 -z-20 h-full w-full object-cover opacity-25 transition-transform duration-500 group-hover:scale-105 motion-reduce:transform-none"
            />
          )}

          {/* LIGHT IMAGE OVERLAY */}

          <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-white/30 to-transparent" />

          {/* DECORATIVE CIRCLE */}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-7 -top-7 h-28 w-28 rounded-full border-[18px] border-white/40"
          />

          {/* ICON AND STAGE LABEL */}

          <div className="relative flex items-center justify-between gap-3">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white shadow-sm sm:h-14 sm:w-14">
              <Icon size={27} strokeWidth={1.8} className={stage.iconColor} />
            </div>

            <span
              className={`rounded-full px-3 py-1.5 text-center text-[10px] font-extrabold uppercase tracking-wide text-white ${stage.badge}`}
            >
              {stage.label}
            </span>
          </div>

          {/* PROGRAMME TITLE */}

          <div className="relative mt-4">
            <h3 className="break-words text-xl font-extrabold leading-snug text-[#101A44] sm:text-2xl">
              {stage.title}
            </h3>

            {/* AGE AND LEVEL */}

            <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-2">
              {stage.age && (
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#101A44]">
                  <Users size={15} className={stage.iconColor} />
                  Ages {stage.age}
                </span>
              )}

              {stage.level && (
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#101A44]">
                  <GraduationCap size={15} className={stage.iconColor} />

                  {stage.level}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* ==========================================
            COMPACT CARD BODY
        ========================================== */}

        <div className="min-w-0 p-5 sm:p-6">
          {/* SHORT DESCRIPTION */}

          <p className="break-words text-sm leading-7 text-slate-600">
            {formatDescription(pathway.short_description)}
          </p>

          {/* LEARNING OUTCOMES
              Render only when content exists.
          */}

          {subjects.length > 0 && (
            <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
              {subjects.map((subject, index) => (
                <div
                  key={`${index}-${subject}`}
                  className="flex min-w-0 items-start gap-2"
                >
                  <CheckCircle2
                    size={15}
                    className="mt-1 shrink-0 text-[#542080]"
                  />

                  <div className="min-w-0 flex-1 text-xs font-medium">
                    <MarkdownContent
                      content={subject}
                      className="!text-xs !leading-5"
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* ========================================
              ACTION LINKS
          ======================================== */}

          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-slate-100 pt-4">
            <Link
              to={`/programmes/${pathway.slug}`}
              aria-label={`Read more about ${stage.title}`}
              className="group/link inline-flex items-center gap-2 rounded-sm text-sm font-extrabold text-[#542080] transition-colors hover:text-[#946B08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#542080]"
            >
              Read More
              <ArrowRight
                size={16}
                className="transition-transform group-hover/link:translate-x-1 motion-reduce:transform-none"
              />
            </Link>

            <Link
              to="/contact"
              className="inline-flex items-center gap-1.5 rounded-sm text-xs font-semibold text-slate-600 transition-colors hover:text-[#542080] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#542080] sm:text-sm"
            >
              <MessageCircle size={15} />
              Enquire About This Pathway
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}

// ==================================================
// ACADEMIC CARD LOADING SKELETON
// ==================================================

function AcademicCardSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="overflow-hidden rounded-2xl border border-slate-100 bg-white"
    >
      <div className="space-y-4 bg-slate-100 p-5 sm:p-6">
        <div className="flex items-center justify-between">
          <div className="h-12 w-12 animate-pulse rounded-xl bg-slate-200 motion-reduce:animate-none" />

          <div className="h-6 w-24 animate-pulse rounded-full bg-slate-200 motion-reduce:animate-none" />
        </div>

        <div className="h-6 w-3/4 animate-pulse rounded bg-slate-200 motion-reduce:animate-none" />

        <div className="h-3 w-1/2 animate-pulse rounded bg-slate-200 motion-reduce:animate-none" />
      </div>

      <div className="space-y-3 p-5 sm:p-6">
        <div className="h-3 w-full animate-pulse rounded bg-slate-100 motion-reduce:animate-none" />

        <div className="h-3 w-full animate-pulse rounded bg-slate-100 motion-reduce:animate-none" />

        <div className="h-3 w-3/4 animate-pulse rounded bg-slate-100 motion-reduce:animate-none" />

        <div className="mt-4 border-t border-slate-100 pt-4">
          <div className="h-4 w-28 animate-pulse rounded bg-slate-200 motion-reduce:animate-none" />
        </div>
      </div>
    </div>
  );
}
