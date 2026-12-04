
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock3,
  Code2,
  Globe2,
  GraduationCap,
  ImageIcon,
  Laptop,
  Lightbulb,
  Monitor,
  Network,
  Search,
  ShieldCheck,
  Users,
  Wrench,
} from "lucide-react";

import PageHeader from "../components/common/PageHeader";
import { supabase } from "../services/supabase";

// --------------------------------------------------
// TYPES
// --------------------------------------------------

type Programme = {
  id: string;
  slug: string;
  title: string;
  category: string | null;
  duration: string | null;
  image_url: string | null;
  short_description: string | null;
  featured: boolean | null;
};

// --------------------------------------------------
// TRAINING AREA CONFIGURATION
// --------------------------------------------------

const trainingAreaDetails = [
  {
    name: "Information Technology",
    icon: Monitor,
    description:
      "Explore computer systems, digital applications and essential technology concepts.",
  },
  {
    name: "Computer Programming",
    icon: Code2,
    description:
      "Develop problem-solving abilities through programming and software development.",
  },
  {
    name: "Web Development",
    icon: Globe2,
    description:
      "Learn to design and build websites and modern web applications.",
  },
  {
    name: "Computer Networking",
    icon: Network,
    description:
      "Explore computer networks, connectivity and network management.",
  },
  {
    name: "Cybersecurity",
    icon: ShieldCheck,
    description:
      "Understand digital security principles and approaches to protecting systems and information.",
  },
];

const benefits = [
  {
    icon: Laptop,
    title: "Technology-Focused Learning",
    description:
      "Explore digital tools and technical concepts relevant to today's connected world.",
  },
  {
    icon: Wrench,
    title: "Practical Skills",
    description:
      "Connect theoretical knowledge with exercises, projects and applied learning.",
  },
  {
    icon: Lightbulb,
    title: "Problem-Solving",
    description:
      "Develop analytical thinking, creativity and confidence in approaching technical challenges.",
  },
  {
    icon: Users,
    title: "Personal Development",
    description:
      "Strengthen communication, collaboration and independent learning abilities.",
  },
];

const enquirySteps = [
  {
    number: "01",
    title: "Explore Programmes",
    description:
      "Review the available training areas and identify a programme that matches your interests.",
  },
  {
    number: "02",
    title: "Confirm Requirements",
    description:
      "Contact our team to confirm programme details, fees, entry requirements and training arrangements.",
  },
  {
    number: "03",
    title: "Submit Application",
    description:
      "Complete the dedicated Innovar Institute application form and await further guidance.",
  },
];

// --------------------------------------------------
// HELPERS
// --------------------------------------------------

const instituteApplyUrl = "/apply?institution=institute";

function getProgrammeApplyUrl(slug: string) {
  return `${instituteApplyUrl}&programme=${encodeURIComponent(slug)}`;
}

function normaliseCategory(category: string | null) {
  return category?.trim().toLowerCase() ?? "";
}

// --------------------------------------------------
// MAIN COMPONENT
// --------------------------------------------------

export default function InnovarInstitute() {
  const [programmes, setProgrammes] =
    useState<Programme[]>([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [retryCount, setRetryCount] = useState(0);

  const [selectedArea, setSelectedArea] =
    useState<string | null>(null);

  const [showAll, setShowAll] = useState(false);
  const [search, setSearch] = useState("");

  // --------------------------------------------------
  // LOAD PUBLISHED INSTITUTE PROGRAMMES
  // --------------------------------------------------

  useEffect(() => {
    let active = true;

    async function fetchProgrammes() {
      setLoading(true);
      setError(false);

      try {
        const { data, error: fetchError } = await supabase
          .from("programmes")
          .select(
            "id,slug,title,category,duration,image_url,short_description,featured",
          )
          .eq("institution", "institute")
          .eq("status", "published")
          .order("created_at", { ascending: false });

        if (fetchError) throw fetchError;
        if (!active) return;

        setProgrammes((data ?? []) as Programme[]);
      } catch (err) {
        if (!active) return;

        console.error(
          "Failed to load Innovar Institute programmes:",
          err,
        );

        setError(true);
      } finally {
        if (active) setLoading(false);
      }
    }

    void fetchProgrammes();

    return () => {
      active = false;
    };
  }, [retryCount]);

  // --------------------------------------------------
  // DERIVE TRAINING AREAS
  // --------------------------------------------------

  const categoryMap = new Map<string, string>();

  programmes.forEach((programme) => {
    const category = programme.category?.trim();

    if (category) {
      const key = category.toLowerCase();

      if (!categoryMap.has(key)) {
        categoryMap.set(key, category);
      }
    }
  });

  const categories = Array.from(
    categoryMap.values(),
  ).sort((a, b) => a.localeCompare(b));

  const trainingAreas = categories.map((category) => {
    const knownArea = trainingAreaDetails.find(
      (area) =>
        area.name.toLowerCase() === category.toLowerCase(),
    );

    return {
      name: category,
      icon: knownArea?.icon ?? BookOpen,
      description:
        knownArea?.description ??
        `Explore available training programmes in ${category}.`,
      count: programmes.filter(
        (programme) =>
          normaliseCategory(programme.category) ===
          category.toLowerCase(),
      ).length,
    };
  });

  // --------------------------------------------------
  // FILTER AND SEARCH PROGRAMMES
  // --------------------------------------------------

  const featuredProgrammes = programmes.filter(
    (programme) => programme.featured === true,
  );

  const searchTerm = search.trim().toLowerCase();

  const filteredProgrammes = programmes.filter(
    (programme) => {
      const matchesCategory =
        !selectedArea ||
        normaliseCategory(programme.category) ===
          selectedArea.toLowerCase();

      const matchesSearch =
        !searchTerm ||
        [
          programme.title,
          programme.category,
          programme.short_description,
          programme.duration,
        ].some((value) =>
          value?.toLowerCase().includes(searchTerm),
        );

      return matchesCategory && matchesSearch;
    },
  );

  const displayedProgrammes =
    selectedArea || searchTerm || showAll
      ? filteredProgrammes
      : (
          featuredProgrammes.length > 0
            ? featuredProgrammes
            : programmes
        ).slice(0, 6);

  const programmeHeading = selectedArea
    ? selectedArea
    : showAll || searchTerm
      ? "Available Programmes"
      : featuredProgrammes.length > 0
        ? "Featured Programmes"
        : "Available Programmes";

  function scrollToProgrammes() {
    document
      .getElementById("featured-programmes")
      ?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
  }

  function chooseArea(category: string) {
    setSelectedArea(category);
    setSearch("");
    setShowAll(true);
    scrollToProgrammes();
  }

  function browseAll() {
    setSelectedArea(null);
    setSearch("");
    setShowAll(true);
    scrollToProgrammes();
  }

  function resetFilters() {
    setSelectedArea(null);
    setSearch("");
    setShowAll(false);
  }

  // --------------------------------------------------
  // RENDER
  // --------------------------------------------------

  return (
    <>
      <PageHeader
        title="Innovar Institute"
        subtitle="Practical technical and digital skills for future opportunities."
      />

      {/* INTRODUCTION */}

      <section className="bg-white px-5 py-12 sm:px-8 lg:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">

          <div>
            <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.2em] text-[#542080]">
              Technical & Professional Training
            </p>

            <h2 className="text-3xl font-extrabold leading-tight text-[#101A44] sm:text-4xl lg:text-5xl">
              Practical Skills.
              <span className="block text-[#542080]">
                Future Opportunities.
              </span>
            </h2>

            <div className="my-6 h-1 w-14 rounded-full bg-[#F5BE20]" />

            <p className="max-w-2xl text-base leading-8 text-slate-600">
              Innovar Institute is the technical and
              skills training arm of Innovar, with a
              focus on technology, digital competencies
              and career-oriented learning.
            </p>

            <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-600">
              Discover available programmes, explore
              your interests and develop practical
              skills through technology-focused learning.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={browseAll}
                className="inline-flex items-center gap-2 rounded-xl bg-[#542080] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#401663]"
              >
                Explore Programmes
                <ArrowRight size={17} />
              </button>

              <Link
                to={instituteApplyUrl}
                className="inline-flex items-center gap-2 rounded-xl bg-[#F5BE20] px-6 py-3.5 text-sm font-extrabold text-[#101A44] transition hover:bg-[#e5ae12]"
              >
                <GraduationCap size={19} />
                Apply Now
              </Link>
            </div>

            <Link
              to="/contact"
              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-[#542080]"
            >
              Need more information? Contact us
              <ArrowRight size={15} />
            </Link>
          </div>

          {/* INTRODUCTION PANEL */}

          <div className="relative overflow-hidden rounded-3xl bg-[#101A44] p-7 text-white sm:p-10">
            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#542080]/40 blur-3xl" />

            <div className="relative">
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10">
                <Code2
                  size={30}
                  className="text-[#F5BE20]"
                />
              </div>

              <p className="mb-3 text-xs font-bold uppercase tracking-widest text-[#F5BE20]">
                Learn. Create. Innovate.
              </p>

              <h3 className="text-2xl font-extrabold leading-tight sm:text-3xl">
                Develop Skills for a Digital World
              </h3>

              <p className="mt-4 text-sm leading-7 text-white/75">
                Build technical knowledge, strengthen
                your digital capabilities and explore
                practical learning opportunities.
              </p>

              <div className="mt-6 grid grid-cols-2 gap-3">
                {[
                  "Technology",
                  "Programming",
                  "Networking",
                  "Digital Security",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 p-3"
                  >
                    <CheckCircle2
                      size={16}
                      className="shrink-0 text-[#F5BE20]"
                    />

                    <span className="text-xs font-semibold">
                      {item}
                    </span>
                  </div>
                ))}
              </div>

              {!loading && !error && programmes.length > 0 && (
                <div className="mt-7 grid grid-cols-2 gap-4 border-t border-white/10 pt-6">
                  <div>
                    <p className="text-3xl font-black text-[#F5BE20]">
                      {programmes.length}
                    </p>

                    <p className="mt-1 text-xs text-white/70">
                      Published Programmes
                    </p>
                  </div>

                  <div>
                    <p className="text-3xl font-black text-[#F5BE20]">
                      {trainingAreas.length}
                    </p>

                    <p className="mt-1 text-xs text-white/70">
                      Training Areas
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* TRAINING AREAS */}

      <section className="bg-[#F8F9FE] px-5 py-12 sm:px-8 lg:py-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-9 max-w-3xl">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#542080]">
              Areas of Learning
            </p>

            <h2 className="text-3xl font-extrabold text-[#101A44] sm:text-4xl">
              Explore Our Training Areas
            </h2>

            <p className="mt-4 text-sm leading-7 text-slate-600">
              Select a training area to discover its
              available programmes.
            </p>
          </div>

          {loading ? (
            <div
              aria-busy="true"
              className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
            >
              {Array.from(
                { length: 3 },
                (_, index) => (
                  <div
                    key={index}
                    className="h-44 animate-pulse rounded-2xl bg-slate-200"
                  />
                ),
              )}
            </div>
          ) : error ? (
            <div
              role="alert"
              className="rounded-2xl border border-slate-100 bg-white p-8 text-center"
            >
              <p className="text-sm text-slate-600">
                Training areas could not be loaded.
              </p>

              <button
                type="button"
                onClick={() =>
                  setRetryCount((previous) => previous + 1)
                }
                className="mt-4 text-sm font-bold text-[#542080] hover:underline"
              >
                Try Again
              </button>
            </div>
          ) : trainingAreas.length === 0 ? (
            <div className="rounded-2xl bg-white p-8 text-center">
              <BookOpen
                size={32}
                className="mx-auto mb-4 text-[#542080]"
              />

              <p className="text-sm text-slate-600">
                Training areas will appear once
                programmes are published.
              </p>
            </div>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {trainingAreas.map((area) => {
                const Icon = area.icon;

                return (
                  <button
                    key={area.name}
                    type="button"
                    onClick={() => chooseArea(area.name)}
                    aria-pressed={
                      selectedArea === area.name
                    }
                    className={`group flex h-full flex-col rounded-2xl border bg-white p-6 text-left transition hover:border-purple-200 hover:shadow-md ${
                      selectedArea === area.name
                        ? "border-[#542080] ring-1 ring-[#542080]"
                        : "border-slate-100"
                    }`}
                  >
                    <div className="mb-5 flex items-center justify-between gap-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F1EBFA] text-[#542080] transition group-hover:bg-[#542080] group-hover:text-white">
                        <Icon size={24} />
                      </div>

                      <span className="rounded-full bg-slate-100 px-3 py-1 text-[11px] font-bold text-slate-600">
                        {area.count}{" "}
                        {area.count === 1
                          ? "Programme"
                          : "Programmes"}
                      </span>
                    </div>

                    <h3 className="text-lg font-extrabold text-[#101A44]">
                      {area.name}
                    </h3>

                    <p className="mb-5 mt-3 text-sm leading-6 text-slate-600">
                      {area.description}
                    </p>

                    <span className="mt-auto inline-flex items-center gap-2 text-sm font-bold text-[#542080]">
                      Explore Area
                      <ArrowRight
                        size={16}
                        className="transition group-hover:translate-x-1"
                      />
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* PROGRAMMES */}

      <section
        id="featured-programmes"
        className="scroll-mt-28 bg-white px-5 py-12 sm:px-8 lg:py-20"
      >
        <div className="mx-auto max-w-7xl">

          <div className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#542080]">
                Find Your Next Opportunity
              </p>

              <h2 className="text-3xl font-extrabold text-[#101A44] sm:text-4xl">
                {programmeHeading}
              </h2>

              <div className="mt-4 h-1 w-14 rounded-full bg-[#F5BE20]" />
            </div>

            <Link
              to="/courses"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#542080] hover:underline"
            >
              View Course Catalogue
              <ArrowRight size={17} />
            </Link>
          </div>

          {/* SEARCH AND FILTERS */}

          {!loading && !error && programmes.length > 0 && (
            <div className="mb-8 rounded-2xl border border-slate-100 bg-[#F8F9FE] p-4 sm:p-5">
              <div className="flex flex-col gap-4 lg:flex-row">

                <div className="relative flex-1">
                  <Search
                    size={19}
                    className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    type="search"
                    value={search}
                    onChange={(event) =>
                      setSearch(event.target.value)
                    }
                    aria-label="Search Institute programmes"
                    placeholder="Search programmes..."
                    className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-11 pr-4 text-sm text-[#101A44] outline-none transition focus:border-[#542080] focus:ring-2 focus:ring-purple-100"
                  />
                </div>

                <select
                  value={selectedArea ?? ""}
                  aria-label="Filter by training area"
                  onChange={(event) => {
                    setSelectedArea(
                      event.target.value || null,
                    );
                    setShowAll(true);
                  }}
                  className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-[#101A44] outline-none focus:border-[#542080] lg:min-w-56"
                >
                  <option value="">
                    All Training Areas
                  </option>

                  {categories.map((category) => (
                    <option
                      key={category}
                      value={category}
                    >
                      {category}
                    </option>
                  ))}
                </select>

                <button
                  type="button"
                  onClick={resetFilters}
                  className="rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-100"
                >
                  Reset
                </button>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <p
                  aria-live="polite"
                  className="text-xs font-medium text-slate-500"
                >
                  Showing {displayedProgrammes.length} of{" "}
                  {programmes.length} published programmes
                </p>

                {!showAll && !selectedArea && !searchTerm && (
                  <button
                    type="button"
                    onClick={browseAll}
                    className="text-xs font-bold text-[#542080] hover:underline"
                  >
                    Show All Programmes
                  </button>
                )}
              </div>
            </div>
          )}

          {/* PROGRAMME LOADING STATE */}

          {loading ? (
            <div
              aria-busy="true"
              className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
            >
              {Array.from(
                { length: 3 },
                (_, index) => (
                  <div
                    key={index}
                    className="h-80 animate-pulse rounded-2xl bg-slate-200"
                  />
                ),
              )}
            </div>
          ) : error ? (
            <div
              role="alert"
              className="rounded-2xl bg-[#F8F9FE] p-10 text-center"
            >
              <BookOpen
                size={36}
                className="mx-auto mb-4 text-[#542080]"
              />

              <h3 className="text-lg font-bold text-[#101A44]">
                Programmes Temporarily Unavailable
              </h3>

              <p className="mt-3 text-sm text-slate-600">
                Please try again or contact Innovar
                Institute for programme information.
              </p>

              <button
                type="button"
                onClick={() =>
                  setRetryCount((previous) => previous + 1)
                }
                className="mt-5 rounded-xl bg-[#542080] px-6 py-3 text-sm font-bold text-white hover:bg-[#401663]"
              >
                Try Again
              </button>
            </div>
          ) : displayedProgrammes.length === 0 ? (
            <div className="rounded-2xl bg-[#F8F9FE] p-10 text-center">
              <Search
                size={34}
                className="mx-auto mb-4 text-[#542080]"
              />

              <h3 className="text-lg font-bold text-[#101A44]">
                {programmes.length === 0
                  ? "Programme Information"
                  : "No Matching Programmes"}
              </h3>

              <p className="mt-3 text-sm leading-7 text-slate-600">
                {programmes.length === 0
                  ? "Available programmes will appear here once published."
                  : "Try a different search term or select another training area."}
              </p>

              {programmes.length > 0 && (
                <button
                  type="button"
                  onClick={browseAll}
                  className="mt-5 text-sm font-bold text-[#542080] hover:underline"
                >
                  View All Programmes
                </button>
              )}
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {displayedProgrammes.map((programme) => (
                <article
                  key={programme.id}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition hover:shadow-lg"
                >
                  {/* PROGRAMME IMAGE */}

                  <Link
                    to={`/programmes/${programme.slug}`}
                    aria-label={`View ${programme.title}`}
                    className="relative block"
                  >
                    <div className="flex h-48 items-center justify-center overflow-hidden bg-[#F1EBFA]">
                      {programme.image_url ? (
                        <img
                          src={programme.image_url}
                          alt={programme.title}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transform-none"
                        />
                      ) : (
                        <ImageIcon
                          size={40}
                          className="text-[#542080]/40"
                        />
                      )}
                    </div>

                    {programme.featured && (
                      <span className="absolute left-4 top-4 rounded-lg bg-[#F5BE20] px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-wide text-[#101A44]">
                        Featured
                      </span>
                    )}
                  </Link>

                  {/* PROGRAMME CONTENT */}

                  <div className="flex flex-1 flex-col p-6">
                    <span className="mb-3 self-start rounded-md bg-[#F1EBFA] px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-wide text-[#542080]">
                      {programme.category || "Training"}
                    </span>

                    <h3 className="text-lg font-extrabold leading-snug text-[#101A44]">
                      <Link
                        to={`/programmes/${programme.slug}`}
                        className="hover:text-[#542080]"
                      >
                        {programme.title}
                      </Link>
                    </h3>

                    {programme.short_description && (
                      <p className="mb-4 mt-3 line-clamp-3 text-sm leading-7 text-slate-600">
                        {programme.short_description}
                      </p>
                    )}

                    {programme.duration && (
                      <div className="mb-5 mt-3 flex items-center gap-2 text-xs font-medium text-slate-500">
                        <Clock3
                          size={16}
                          className="text-[#542080]"
                        />
                        Duration: {programme.duration}
                      </div>
                    )}

                    {/* PROGRAMME ACTIONS */}

                    <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5">
                      <Link
                        to={`/programmes/${programme.slug}`}
                        className="inline-flex items-center gap-1.5 text-sm font-bold text-[#542080] hover:underline"
                      >
                        View Details
                        <ArrowRight size={15} />
                      </Link>

                      <Link
                        to={getProgrammeApplyUrl(
                          programme.slug,
                        )}
                        className="inline-flex items-center gap-2 rounded-lg bg-[#542080] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#401663]"
                      >
                        Apply Now
                        <ArrowRight size={14} />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}

          {!loading &&
            !error &&
            !showAll &&
            !selectedArea &&
            !searchTerm &&
            displayedProgrammes.length < programmes.length && (
              <div className="mt-10 text-center">
                <button
                  type="button"
                  onClick={browseAll}
                  className="inline-flex items-center gap-2 rounded-xl border border-[#542080] px-7 py-3.5 text-sm font-bold text-[#542080] transition hover:bg-[#F1EBFA]"
                >
                  Browse All Programmes
                  <ArrowRight size={17} />
                </button>
              </div>
            )}
        </div>
      </section>

      {/* LEARNING BENEFITS */}

      <section className="bg-[#F8F9FE] px-5 py-12 sm:px-8 lg:py-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-9 max-w-3xl">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#542080]">
              The Learning Experience
            </p>

            <h2 className="text-3xl font-extrabold text-[#101A44] sm:text-4xl">
              Learning That Builds Capability
            </h2>

            <div className="mt-4 h-1 w-14 rounded-full bg-[#F5BE20]" />
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map((benefit) => {
              const Icon = benefit.icon;

              return (
                <article
                  key={benefit.title}
                  className="rounded-2xl border border-slate-100 bg-white p-6"
                >
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#F1EBFA]">
                    <Icon
                      size={24}
                      className="text-[#542080]"
                    />
                  </div>

                  <h3 className="text-base font-extrabold text-[#101A44]">
                    {benefit.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    {benefit.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* APPLICATION PROCESS */}

      <section className="bg-white px-5 py-12 sm:px-8 lg:py-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 text-center">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#542080]">
              Getting Started
            </p>

            <h2 className="text-3xl font-extrabold text-[#101A44] sm:text-4xl">
              Your Application Journey
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-slate-600">
              Take the next step towards developing
              your technical and professional skills.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {enquirySteps.map((step) => (
              <article
                key={step.number}
                className="flex h-full flex-col rounded-2xl border border-slate-100 bg-[#F8F9FE] p-7"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#542080] text-lg font-black text-white">
                  {step.number}
                </div>

                <h3 className="text-lg font-extrabold text-[#101A44]">
                  {step.title}
                </h3>

                <p className="mb-5 mt-3 text-sm leading-7 text-slate-600">
                  {step.description}
                </p>

                {step.number === "01" && (
                  <button
                    type="button"
                    onClick={browseAll}
                    className="mt-auto inline-flex items-center gap-2 text-left text-sm font-bold text-[#542080] hover:underline"
                  >
                    Explore Programmes
                    <ArrowRight size={16} />
                  </button>
                )}

                {step.number === "02" && (
                  <Link
                    to="/contact"
                    className="mt-auto inline-flex items-center gap-2 text-sm font-bold text-[#542080] hover:underline"
                  >
                    Contact Us
                    <ArrowRight size={16} />
                  </Link>
                )}

                {step.number === "03" && (
                  <Link
                    to={instituteApplyUrl}
                    className="mt-auto inline-flex items-center gap-2 text-sm font-bold text-[#542080] hover:underline"
                  >
                    Start Application
                    <ArrowRight size={16} />
                  </Link>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CALL TO ACTION */}

      <section className="bg-[#101A44] px-5 py-12 sm:px-8 lg:py-16">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">

          <div className="max-w-2xl">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#F5BE20]">
              Innovar Institute
            </p>

            <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
              Ready to Develop Your Skills?
            </h2>

            <p className="mt-4 text-sm leading-7 text-white/75">
              Explore available training programmes
              or submit your application to begin
              your learning journey with Innovar Institute.
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap gap-3">
            <Link
              to={instituteApplyUrl}
              className="inline-flex items-center gap-2 rounded-xl bg-[#F5BE20] px-6 py-3.5 text-sm font-extrabold text-[#101A44] transition hover:bg-[#FFD34D]"
            >
              <GraduationCap size={19} />
              Apply Now
            </Link>

            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-xl border border-white/40 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-white hover:text-[#101A44]"
            >
              Enquire Now
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
