
import { useEffect, useState, type ReactNode } from "react";
import { Link, useParams } from "react-router-dom";

import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  Clock3,
  GraduationCap,
  Loader2,
  Mail,
  Sparkles,
  Users,
} from "lucide-react";

import { supabase } from "../../services/supabase";
import ProgrammeCard from "../../components/programmes/ProgrammeCard";
import MarkdownContent from "../../components/common/MarkdownContent";

// ==============================================
// TYPES
// ==============================================

type Programme = {
  id: string;
  slug: string;
  title: string;
  institution: string | null;
  category: string | null;
  level: string | null;
  duration: string | null;
  intake: string[] | null;
  study_mode: string | null;
  image_url: string | null;
  featured: boolean | null;
  short_description: string | null;
  overview: string | null;
  requirements: string[] | null;
  learning_outcomes: string[] | null;
  career_opportunities: string[] | null;
  fees: string | null;
  status: string | null;
};

// ==============================================
// CONSTANTS
// ==============================================

const PROGRAMME_FIELDS = `
  id,
  slug,
  title,
  institution,
  category,
  level,
  duration,
  intake,
  study_mode,
  image_url,
  featured,
  short_description,
  overview,
  requirements,
  learning_outcomes,
  career_opportunities,
  fees,
  status
`;

// ==============================================
// HELPERS
// ==============================================

function institutionName(value: string | null) {
  if (value === "school") {
    return "Innovar International School";
  }

  if (value === "institute") {
    return "Innovar Institute";
  }

  return "Innovar";
}

function cleanItems(
  items: string[] | null | undefined,
): string[] {
  if (!Array.isArray(items)) {
    return [];
  }

  return items.filter(
    (item): item is string =>
      typeof item === "string" &&
      item.trim().length > 0,
  );
}

// ==============================================
// MAIN COMPONENT
// ==============================================

export default function ProgrammeDetails() {
  const { slug } = useParams<{ slug: string }>();

  const [programme, setProgramme] =
    useState<Programme | null>(null);

  const [relatedProgrammes, setRelatedProgrammes] =
    useState<Programme[]>([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [imageFailed, setImageFailed] = useState(false);
  const [retryCount, setRetryCount] = useState(0);

  // ============================================
  // LOAD PROGRAMME
  // ============================================

  useEffect(() => {
    let active = true;

    async function fetchProgramme() {
      setLoading(true);
      setError("");
      setProgramme(null);
      setRelatedProgrammes([]);
      setImageFailed(false);

      if (!slug) {
        setLoading(false);
        return;
      }

      try {
        const { data, error: programmeError } =
          await supabase
            .from("programmes")
            .select(PROGRAMME_FIELDS)
            .eq("slug", slug)
            .eq("status", "published")
            .maybeSingle();

        if (programmeError) {
          throw programmeError;
        }

        if (!active) return;

        if (!data) {
          setProgramme(null);
          return;
        }

        const current = data as Programme;

        setProgramme(current);

        // Only retrieve related programmes belonging
        // to the same institution.

        if (
          current.institution !== "school" &&
          current.institution !== "institute"
        ) {
          return;
        }

        let relatedQuery = supabase
          .from("programmes")
          .select(PROGRAMME_FIELDS)
          .eq("status", "published")
          .eq("institution", current.institution)
          .neq("id", current.id);

        // Institute programmes are grouped by category.
        // School programmes can display other academic
        // pathways within the International School.

        if (
          current.institution === "institute" &&
          current.category
        ) {
          relatedQuery = relatedQuery.eq(
            "category",
            current.category,
          );
        }

        const {
          data: related,
          error: relatedError,
        } = await relatedQuery.limit(3);

        if (relatedError) {
          console.error(
            "Unable to load related programmes:",
            relatedError,
          );
        } else if (active) {
          setRelatedProgrammes(
            (related ?? []) as Programme[],
          );
        }
      } catch (err) {
        console.error(
          "Unable to load programme:",
          err,
        );

        if (active) {
          setError(
            "We couldn't load this programme. Please try again.",
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    void fetchProgramme();

    return () => {
      active = false;
    };
  }, [slug, retryCount]);

  // ============================================
  // SCROLL TO TOP ON PROGRAMME CHANGE
  // ============================================

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "auto",
    });
  }, [slug]);

  // ============================================
  // LOADING STATE
  // ============================================

  if (loading) {
    return (
      <section
        role="status"
        className="flex min-h-[65vh] flex-col items-center justify-center bg-[#F8F9FE] px-6 text-center"
      >
        <Loader2
          size={42}
          className="mb-5 animate-spin text-[#542080]"
        />

        <h1 className="text-2xl font-extrabold text-[#101A44]">
          Loading Programme
        </h1>

        <p className="mt-2 text-sm text-slate-500">
          Retrieving programme information...
        </p>
      </section>
    );
  }

  // ============================================
  // ERROR AND NOT FOUND STATE
  // ============================================

  if (error || !programme) {
    return (
      <section className="flex min-h-[65vh] flex-col items-center justify-center bg-[#F8F9FE] px-6 py-20 text-center">
        <BookOpen
          size={50}
          className="mb-6 text-[#542080]"
        />

        <h1 className="text-3xl font-extrabold text-[#101A44]">
          {error
            ? "Unable to Load Programme"
            : "Programme Not Found"}
        </h1>

        <p className="mt-4 max-w-lg text-sm leading-7 text-slate-600">
          {error ||
            "This programme may be unavailable, unpublished or no longer listed."}
        </p>

        {error && (
          <button
            type="button"
            onClick={() =>
              setRetryCount(
                (previous) => previous + 1,
              )
            }
            className="mt-6 rounded-xl border border-[#542080] px-6 py-3 font-bold text-[#542080] transition hover:bg-purple-50"
          >
            Try Again
          </button>
        )}

        <Link
          to="/academics"
          className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#F5BE20] px-7 py-3.5 font-bold text-[#101A44] transition hover:bg-[#E5AB10]"
        >
          <ArrowLeft size={18} />
          Explore Academic Programmes
        </Link>

        <Link
          to="/"
          className="mt-4 text-sm font-semibold text-[#542080] hover:underline"
        >
          Return to Homepage
        </Link>
      </section>
    );
  }

  // ============================================
  // INSTITUTION CONFIGURATION
  // ============================================

  const isSchool =
    programme.institution === "school";

  const isInstitute =
    programme.institution === "institute";

  const institution = institutionName(
    programme.institution,
  );

  const programmeSlug = encodeURIComponent(
    programme.slug,
  );

  const programmeListing = isSchool
    ? "/academics"
    : isInstitute
      ? "/courses"
      : "/";

  const listingLabel = isSchool
    ? "Academic Programmes"
    : isInstitute
      ? "Institute Courses"
      : "Homepage";

  const institutionPage = isSchool
    ? "/academics"
    : isInstitute
      ? "/institute"
      : "/";

  // ============================================
  // INSTITUTION-SPECIFIC APPLICATION ROUTING
  // ============================================

  const primaryAction = {
    label: isSchool
      ? "Apply for Admission"
      : isInstitute
        ? "Apply for Programme"
        : "Enquire Now",

    to: isSchool
      ? `/apply?programme=${programmeSlug}`
      : isInstitute
        ? `/apply?institution=institute&programme=${programmeSlug}`
        : "/contact",
  };

  // ============================================
  // PREPARE PROGRAMME CONTENT
  // ============================================

  const requirements = cleanItems(
    programme.requirements,
  );

  const outcomes = cleanItems(
    programme.learning_outcomes,
  );

  const careers = cleanItems(
    programme.career_opportunities,
  );

  const intakes = cleanItems(programme.intake);

  const overviewContent =
    programme.overview?.trim() ||
    programme.short_description?.trim() ||
    "Further information about this programme will be provided soon.";

  const quickFacts = [
    {
      icon: GraduationCap,
      label: "Level",
      value: programme.level,
    },
    {
      icon: Clock3,
      label: "Duration",
      value: programme.duration,
    },
    {
      icon: CalendarDays,
      label: "Intake",
      value: intakes.length
        ? intakes.join(", ")
        : null,
    },
    {
      icon: Users,
      label: "Study Mode",
      value: programme.study_mode,
    },
  ].filter(
    (fact) =>
      typeof fact.value === "string" &&
      fact.value.trim().length > 0,
  );

  // ============================================
  // RENDER
  // ============================================

  return (
    <>
      {/* ====================================== */}
      {/* HERO SECTION */}
      {/* ====================================== */}

      <section className="relative isolate overflow-hidden bg-[#101A44] px-5 py-20 text-white sm:px-8 lg:px-16 lg:py-28">
        {programme.image_url && !imageFailed && (
          <img
            src={programme.image_url}
            alt=""
            onError={() => setImageFailed(true)}
            className="absolute inset-0 -z-20 h-full w-full object-cover opacity-40"
          />
        )}

        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#101A44] via-[#101A44]/95 to-[#542080]/75" />

        <div className="relative mx-auto max-w-7xl">

          {/* Breadcrumb */}

          <nav
            aria-label="Breadcrumb"
            className="mb-10 flex flex-wrap items-center gap-2 text-sm text-white/70"
          >
            <Link
              to="/"
              className="transition hover:text-[#F5BE20]"
            >
              Home
            </Link>

            {(isSchool || isInstitute) && (
              <>
                <span aria-hidden="true">/</span>

                <Link
                  to={programmeListing}
                  className="transition hover:text-[#F5BE20]"
                >
                  {isSchool
                    ? "Academics"
                    : "Institute Courses"}
                </Link>
              </>
            )}

            <span aria-hidden="true">/</span>

            <span
              aria-current="page"
              className="text-white"
            >
              {programme.title}
            </span>
          </nav>

          <div className="max-w-4xl">

            {/* Institution and featured labels */}

            <div className="mb-6 flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-xs font-bold backdrop-blur-sm">
                {isSchool ? (
                  <GraduationCap size={16} />
                ) : (
                  <BookOpen size={16} />
                )}

                {institution}
              </span>

              {programme.featured && (
                <span className="inline-flex items-center gap-2 rounded-full bg-[#F5BE20] px-4 py-2 text-xs font-extrabold text-[#101A44]">
                  <Sparkles size={15} />
                  Featured Programme
                </span>
              )}
            </div>

            {/* Category */}

            {programme.category && (
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-[#F5BE20]">
                {programme.category}
              </p>
            )}

            {/* Programme title */}

            <h1 className="text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              {programme.title}
            </h1>

            {/* Short description */}

            {programme.short_description && (
              <p className="mt-6 max-w-2xl text-base leading-8 text-white/80 sm:text-lg">
                {programme.short_description}
              </p>
            )}

            {/* Hero action buttons */}

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                to={primaryAction.to}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#F5BE20] px-7 py-4 text-sm font-extrabold text-[#101A44] transition hover:bg-[#E5AB10]"
              >
                {primaryAction.label}
                <ArrowRight size={18} />
              </Link>

              <Link
                to={programmeListing}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/40 px-7 py-4 text-sm font-bold text-white transition hover:bg-white/10"
              >
                <ArrowLeft size={18} />
                {listingLabel}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================== */}
      {/* PROGRAMME QUICK FACTS */}
      {/* ====================================== */}

      {quickFacts.length > 0 && (
        <section className="border-b border-slate-100 bg-white px-5 py-10 sm:px-8 lg:px-16 lg:py-12">
          <div
            className={`mx-auto grid max-w-7xl gap-5 ${
              quickFacts.length === 1
                ? "grid-cols-1"
                : quickFacts.length === 2
                  ? "sm:grid-cols-2"
                  : quickFacts.length === 3
                    ? "sm:grid-cols-2 lg:grid-cols-3"
                    : "sm:grid-cols-2 lg:grid-cols-4"
            }`}
          >
            {quickFacts.map((fact) => {
              const Icon = fact.icon;

              return (
                <QuickFact
                  key={fact.label}
                  icon={<Icon size={23} />}
                  label={fact.label}
                  value={fact.value!}
                />
              );
            })}
          </div>
        </section>
      )}

      {/* ====================================== */}
      {/* MAIN PROGRAMME CONTENT */}
      {/* ====================================== */}

      <section className="bg-[#F8F9FE] px-4 py-12 sm:px-8 lg:px-16 lg:py-20">
        <div className="mx-auto grid max-w-7xl items-start gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(280px,1fr)] lg:gap-10">

          {/* Main content column */}

          <div className="min-w-0 space-y-8">

            {/* Programme overview */}

            <ContentBlock title="Programme Overview">
              <MarkdownContent
                content={overviewContent}
              />
            </ContentBlock>

            {/* Entry requirements */}

            {requirements.length > 0 && (
              <ContentBlock title="Entry Requirements">
                <ItemList items={requirements} />
              </ContentBlock>
            )}

            {/* Learning outcomes */}

            {outcomes.length > 0 && (
              <ContentBlock
                title={
                  isSchool
                    ? "Learning Objectives"
                    : "What You Will Learn"
                }
              >
                <ItemList items={outcomes} />
              </ContentBlock>
            )}

            {/* Career opportunities */}

            {careers.length > 0 && (
              <ContentBlock title="Career Opportunities">
                <ItemList items={careers} />
              </ContentBlock>
            )}
          </div>

          {/* ================================== */}
          {/* SIDEBAR */}
          {/* ================================== */}

          <aside className="h-fit min-w-0 space-y-6 lg:sticky lg:top-24">

            {/* Admission card */}

            <div className="overflow-hidden rounded-2xl bg-[#101A44] p-7 text-white shadow-lg sm:p-8">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-[#F5BE20]">
                <GraduationCap size={25} />
              </div>

              <h2 className="text-2xl font-extrabold leading-snug">
                {isSchool
                  ? "Interested in This Academic Pathway?"
                  : "Interested in This Programme?"}
              </h2>

              <p className="mt-4 text-sm leading-7 text-white/75">
                {isSchool
                  ? "Our admissions team is available to guide you through entry requirements, learner placement and the application process."
                  : `Contact ${institution} for guidance on programme requirements, availability and the next steps.`}
              </p>

              {/* Programme fees */}

              {programme.fees?.trim() && (
                <div className="mt-6 rounded-xl border border-white/15 bg-white/10 p-5">
                  <p className="text-xs font-bold uppercase tracking-wider text-white/60">
                    {isSchool
                      ? "School Fees"
                      : "Programme Fees"}
                  </p>

                  <p className="mt-2 whitespace-pre-line break-words text-lg font-extrabold text-[#F5BE20]">
                    {programme.fees}
                  </p>
                </div>
              )}

              {/* Application button */}

              <Link
                to={primaryAction.to}
                className="mt-7 flex items-center justify-center gap-2 rounded-xl bg-[#F5BE20] px-6 py-4 text-center text-sm font-extrabold text-[#101A44] transition hover:bg-[#E5AB10]"
              >
                {primaryAction.label}
                <ArrowRight size={18} />
              </Link>

              {/* Contact button */}

              <Link
                to="/contact"
                className="mt-3 flex items-center justify-center gap-2 rounded-xl border border-white/30 px-6 py-4 text-sm font-bold text-white transition hover:bg-white/10"
              >
                <Mail size={17} />
                Contact Us
              </Link>
            </div>

            {/* Institution information */}

            <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[#542080]/10 text-[#542080]">
                {isSchool ? (
                  <GraduationCap size={22} />
                ) : (
                  <BookOpen size={22} />
                )}
              </div>

              <h3 className="font-extrabold leading-snug text-[#101A44]">
                About {institution}
              </h3>

              <p className="mt-3 text-sm leading-7 text-slate-600">
                {isSchool
                  ? "Explore the academic pathways and learning opportunities offered at Innovar International School."
                  : isInstitute
                    ? "Discover practical learning and skills development opportunities offered at Innovar Institute."
                    : "Discover learning opportunities and find out more about Innovar."}
              </p>

              <Link
                to={institutionPage}
                className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#542080] transition hover:underline"
              >
                Learn More
                <ArrowRight size={16} />
              </Link>
            </div>

            {/* ================================ */}
            {/* SCHOOL PARENT RESOURCES */}
            {/* ================================ */}

            {isSchool && (
              <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
                <h3 className="mb-4 font-extrabold text-[#101A44]">
                  Useful Information for Parents
                </h3>

                <div className="divide-y divide-slate-100">
                  <ResourceLink
                    to="/admissions"
                    label="Admission Information"
                  />

                  <ResourceLink
                    to="/downloads"
                    label="Downloads & Resources"
                  />

                  <ResourceLink
                    to="/academics"
                    label="Academic Pathways"
                  />

                  <ResourceLink
                    to="/contact"
                    label="Contact the School"
                  />
                </div>
              </div>
            )}

            {/* ================================ */}
            {/* INSTITUTE APPLICANT RESOURCES */}
            {/* ================================ */}

            {isInstitute && (
              <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
                <h3 className="mb-4 font-extrabold text-[#101A44]">
                  Useful Information for Applicants
                </h3>

                <div className="divide-y divide-slate-100">
                  <ResourceLink
                    to="/institute"
                    label="About Innovar Institute"
                  />

                  <ResourceLink
                    to="/courses"
                    label="Browse All Courses"
                  />

                  <ResourceLink
                    to={primaryAction.to}
                    label="Apply for This Programme"
                  />

                  <ResourceLink
                    to="/contact"
                    label="Programme Enquiries"
                  />
                </div>
              </div>
            )}
          </aside>
        </div>
      </section>

      {/* ====================================== */}
      {/* RELATED PROGRAMMES */}
      {/* ====================================== */}

      {relatedProgrammes.length > 0 && (
        <section className="bg-white px-5 py-16 sm:px-8 lg:px-16 lg:py-20">
          <div className="mx-auto max-w-7xl">
            <div className="mb-9 flex flex-wrap items-end justify-between gap-5">
              <div>
                <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-[#542080]">
                  Continue Exploring
                </p>

                <h2 className="text-3xl font-extrabold text-[#101A44]">
                  {isSchool
                    ? "Explore Our Academic Pathways"
                    : "Related Programmes"}
                </h2>

                <p className="mt-3 text-sm leading-7 text-slate-500">
                  Discover more learning opportunities
                  at {institution}.
                </p>
              </div>

              <Link
                to={programmeListing}
                className="inline-flex items-center gap-2 text-sm font-bold text-[#542080] transition hover:underline"
              >
                {isSchool
                  ? "View All Academic Pathways"
                  : "View All Courses"}

                <ArrowRight size={17} />
              </Link>
            </div>

            <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
              {relatedProgrammes.map((item) => (
                <ProgrammeCard
                  key={item.id}
                  programme={{
                    ...item,
                    category: item.category ?? "",
                  }}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ====================================== */}
      {/* CLOSING CALL TO ACTION */}
      {/* ====================================== */}

      <section className="bg-[#542080] px-5 py-16 text-white sm:px-8 lg:px-16">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#F5BE20]">
              {isInstitute
                ? "Innovar Institute"
                : "Aspire. Actualize. Inspire."}
            </p>

            <h2 className="text-3xl font-extrabold leading-tight">
              {isSchool
                ? "Begin Your Child's Journey with Innovar"
                : isInstitute
                  ? "Take the Next Step in Your Learning Journey"
                  : "Discover Your Opportunities at Innovar"}
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-7 text-white/75">
              {isSchool
                ? "Discover our academic programmes and contact our admissions team to learn more about your child's educational journey."
                : isInstitute
                  ? "Develop your knowledge and practical skills. Explore your preferred programme and submit your application to Innovar Institute."
                  : "Explore our learning opportunities and contact our team for further information."}
            </p>
          </div>

          <Link
            to={primaryAction.to}
            className="inline-flex items-center justify-center gap-2 self-start rounded-xl bg-[#F5BE20] px-7 py-4 text-sm font-extrabold text-[#101A44] transition hover:bg-[#E5AB10] lg:self-auto"
          >
            {primaryAction.label}
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </>
  );
}

// ==============================================
// QUICK FACT COMPONENT
// ==============================================

function QuickFact({
  icon,
  label,
  value,
}: {
  icon: ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-2xl border border-slate-100 bg-[#F8F9FE] p-6 transition-shadow hover:shadow-sm">
      <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[#F5BE20]/20 text-[#542080]">
        {icon}
      </div>

      <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
        {label}
      </p>

      <p className="mt-2 break-words text-base font-extrabold leading-relaxed text-[#101A44]">
        {value}
      </p>
    </div>
  );
}

// ==============================================
// CONTENT BLOCK COMPONENT
// ==============================================

function ContentBlock({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="min-w-0 rounded-2xl border border-slate-100 bg-white p-5 shadow-sm sm:p-8 lg:p-9">

      {/* Section heading */}

      <div className="mb-7 flex items-center gap-3 border-b border-slate-100 pb-5">
        <span
          aria-hidden="true"
          className="h-8 w-1 shrink-0 rounded-full bg-[#F5BE20]"
        />

        <h2 className="text-xl font-extrabold leading-tight text-[#101A44] sm:text-2xl">
          {title}
        </h2>
      </div>

      {/* Section content */}

      <div className="min-w-0 break-words text-sm leading-7 text-slate-600 sm:text-base">
        {children}
      </div>
    </section>
  );
}

// ==============================================
// MARKDOWN-SUPPORTED ITEM LIST
// ==============================================

function ItemList({
  items,
}: {
  items: string[];
}) {
  return (
    <ul className="space-y-4">
      {items.map((item, index) => (
        <li
          key={`${index}-${item}`}
          className="flex min-w-0 items-start gap-3"
        >
          <CheckCircle2
            size={20}
            aria-hidden="true"
            className="mt-1 shrink-0 text-[#542080]"
          />

          <div className="min-w-0 flex-1">
            <MarkdownContent content={item} />
          </div>
        </li>
      ))}
    </ul>
  );
}

// ==============================================
// REUSABLE RESOURCE LINK
// ==============================================

function ResourceLink({
  to,
  label,
}: {
  to: string;
  label: string;
}) {
  return (
    <Link
      to={to}
      className="group flex items-center justify-between gap-3 py-3 text-sm font-medium text-slate-600 transition hover:text-[#542080]"
    >
      <span>{label}</span>

      <ArrowRight
        size={16}
        className="shrink-0 transition-transform group-hover:translate-x-1"
      />
    </Link>
  );
}
