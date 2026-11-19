import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Code2,
  ExternalLink,
  Globe2,
  ImageIcon,
  Laptop,
  Lightbulb,
  Monitor,
  Network,
  ShieldCheck,
  Users,
  Wrench,
} from "lucide-react";

import PageHeader from "../components/common/PageHeader";
import { supabase } from "../services/supabase";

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
      "Learn about designing and building websites and modern web applications.",
  },
  {
    name: "Computer Networking",
    icon: Network,
    description:
      "Explore how computers communicate and how digital networks are configured and managed.",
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
      "Develop analytical thinking, creativity and confidence when approaching technical challenges.",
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
    title: "Explore",
    description: "Review the training areas and published programmes.",
  },
  {
    number: "02",
    title: "Enquire",
    description:
      "Contact Innovar to confirm course details, fees and entry requirements.",
  },
  {
    number: "03",
    title: "Apply",
    description:
      "Follow the relevant admissions process once your preferred programme is confirmed.",
  },
];

export default function InnovarInstitute() {
  const [programmes, setProgrammes] = useState<Programme[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [selectedArea, setSelectedArea] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    async function fetchProgrammes() {
      try {
        const { data, error: fetchError } = await supabase
          .from("programmes")
          .select(
            "id,slug,title,category,duration,image_url,short_description,featured",
          )
          .eq("institution", "institute")
          .eq("status", "published")
          .order("created_at", { ascending: false });

        if (!active) return;
        if (fetchError) throw fetchError;

        setProgrammes((data ?? []) as Programme[]);
        setError(false);
      } catch (err) {
        if (!active) return;

        console.error("Failed to load Innovar Institute programmes:", err);

        setError(true);
      } finally {
        if (active) setLoading(false);
      }
    }

    void fetchProgrammes();

    return () => {
      active = false;
    };
  }, []);

  // Training areas are derived from published Institute programmes.
  const categories = [
    ...new Set(
      programmes
        .map((programme) => programme.category?.trim())
        .filter((category): category is string => Boolean(category)),
    ),
  ];

  const trainingAreas = categories.map((category) => {
    const knownArea = trainingAreaDetails.find(
      (area) => area.name.toLowerCase() === category.toLowerCase(),
    );

    return {
      name: category,
      icon: knownArea?.icon ?? BookOpen,
      description:
        knownArea?.description ??
        `Explore available training programmes in ${category}.`,
      count: programmes.filter(
        (programme) =>
          programme.category?.toLowerCase() === category.toLowerCase(),
      ).length,
    };
  });

  const featuredProgrammes = programmes
    .filter((programme) => programme.featured === true)
    .slice(0, 6);

  const displayedProgrammes = selectedArea
    ? programmes.filter(
        (programme) =>
          programme.category?.toLowerCase() === selectedArea.toLowerCase(),
      )
    : featuredProgrammes;

  const chooseArea = (category: string) => {
    setSelectedArea(category);

    document.getElementById("featured-programmes")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <>
      <PageHeader
        title="Innovar Institute"
        subtitle="Developing practical technical and digital skills for future opportunities."
      />

      {/* INTRODUCTION */}
      <section className="bg-white px-5 py-20 sm:px-8 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.2em] text-[#542080]">
              Welcome to Innovar Institute
            </p>

            <h2 className="mb-6 text-3xl font-extrabold leading-tight text-[#101A44] sm:text-4xl lg:text-5xl">
              Practical Skills.
              <span className="block text-[#542080]">
                Future Opportunities.
              </span>
            </h2>

            <div className="mb-7 h-1 w-14 rounded-full bg-[#F5BE20]" />

            <p className="mb-5 text-base leading-8 text-slate-600">
              Innovar Institute is the technical and skills training arm of
              Innovar, with a focus on technology, digital competencies and
              career-oriented learning.
            </p>

            <p className="mb-8 text-sm leading-8 text-slate-600">
              Explore our published training areas and programmes or contact the
              institute to discuss suitable learning opportunities.
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href="#featured-programmes"
                className="inline-flex items-center gap-2 rounded-lg bg-[#542080] px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#3C1461]"
              >
                Explore Programmes
                <ArrowRight size={17} />
              </a>

              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-lg border border-[#542080] px-6 py-3.5 text-sm font-bold text-[#542080] transition-colors hover:bg-[#F1EBFA]"
              >
                Enquire Now
              </Link>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-3xl bg-[#101A44] p-8 text-white shadow-xl sm:p-12">
            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#542080]/50 blur-3xl" />

            <div className="relative">
              <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10">
                <Code2 size={34} className="text-[#F5BE20]" />
              </div>

              <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#F5BE20]">
                Learn. Create. Innovate.
              </p>

              <h3 className="mb-6 text-3xl font-extrabold leading-tight">
                Develop Skills for a Digital World
              </h3>

              <p className="mb-8 text-sm leading-8 text-white/75">
                Explore technology-focused learning areas and discover
                opportunities to strengthen your technical knowledge.
              </p>

              <div className="grid grid-cols-2 gap-3">
                {[
                  "Technology",
                  "Programming",
                  "Networking",
                  "Digital Security",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 p-4"
                  >
                    <CheckCircle2
                      size={17}
                      className="shrink-0 text-[#F5BE20]"
                    />
                    <span className="text-xs font-semibold">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TRAINING AREAS */}
      <section className="bg-[#F8F9FE] px-5 py-20 sm:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-14 max-w-3xl text-center">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#542080]">
              Areas of Learning
            </p>

            <h2 className="text-3xl font-extrabold text-[#101A44] sm:text-4xl">
              Explore Our
              <span className="text-[#542080]"> Training Areas</span>
            </h2>

            <div className="mx-auto my-5 h-1 w-14 rounded-full bg-[#F5BE20]" />

            <p className="text-sm leading-8 text-slate-600">
              Discover our technology and digital skills training areas. Select
              an area to explore its available programmes.
            </p>
          </div>

          {loading ? (
            <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 5 }, (_, index) => (
                <div
                  key={index}
                  className="h-64 animate-pulse rounded-2xl bg-slate-200"
                />
              ))}
            </div>
          ) : error ? (
            <p className="rounded-xl bg-white p-8 text-center text-slate-600">
              Training areas could not be loaded.
            </p>
          ) : trainingAreas.length === 0 ? (
            <p className="rounded-xl bg-white p-8 text-center text-slate-600">
              Training areas will appear once programmes are published.
            </p>
          ) : (
            <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {trainingAreas.map((area) => {
                const Icon = area.icon;

                return (
                  <article
                    key={area.name}
                    className="group rounded-2xl border border-slate-100 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg motion-reduce:transform-none"
                  >
                    <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#F1EBFA] transition-colors group-hover:bg-[#542080]">
                      <Icon
                        size={30}
                        className="text-[#542080] transition-colors group-hover:text-white"
                      />
                    </div>

                    <h3 className="mb-3 text-xl font-extrabold text-[#101A44]">
                      {area.name}
                    </h3>

                    <p className="mb-3 text-sm leading-7 text-slate-600">
                      {area.description}
                    </p>

                    <p className="mb-6 text-xs font-semibold text-slate-500">
                      {area.count}{" "}
                      {area.count === 1 ? "Programme" : "Programmes"}
                    </p>

                    <button
                      type="button"
                      onClick={() => chooseArea(area.name)}
                      className="inline-flex items-center gap-2 text-sm font-bold text-[#542080] hover:text-[#B8860B]"
                    >
                      Explore Programmes
                      <ArrowRight size={16} />
                    </button>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* FEATURED / FILTERED PROGRAMMES */}
      <section
        id="featured-programmes"
        className="scroll-mt-28 bg-white px-5 py-20 sm:px-8 lg:py-24"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#542080]">
                Discover Your Next Step
              </p>

              <h2 className="text-3xl font-extrabold text-[#101A44] sm:text-4xl">
                {selectedArea ?? "Featured Programmes"}
              </h2>

              <div className="mt-5 h-1 w-14 rounded-full bg-[#F5BE20]" />
            </div>

            <Link
              to="/courses"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#542080] hover:text-[#B8860B]"
            >
              View All Programmes
              <ArrowRight size={18} />
            </Link>
          </div>

          {selectedArea && (
            <button
              type="button"
              onClick={() => setSelectedArea(null)}
              className="mb-8 inline-flex items-center gap-2 rounded-lg bg-[#F1EBFA] px-5 py-3 text-sm font-bold text-[#542080] hover:bg-[#E8DAF7]"
            >
              <ArrowRight size={16} className="rotate-180" />
              Back to Featured Programmes
            </button>
          )}

          {loading ? (
            <div
              className="grid gap-7 md:grid-cols-2 lg:grid-cols-3"
              aria-busy="true"
            >
              {Array.from({ length: 3 }, (_, index) => (
                <div
                  key={index}
                  className="h-80 animate-pulse rounded-2xl bg-slate-200"
                />
              ))}
            </div>
          ) : error ? (
            <div className="rounded-2xl bg-[#F8F9FE] p-10 text-center">
              <BookOpen size={36} className="mx-auto mb-4 text-[#542080]" />
              <h3 className="mb-2 text-lg font-bold text-[#101A44]">
                Programmes temporarily unavailable
              </h3>
              <p className="text-sm text-slate-600">
                Please contact Innovar Institute for programme information.
              </p>
            </div>
          ) : displayedProgrammes.length === 0 ? (
            <div className="rounded-2xl bg-[#F8F9FE] p-10 text-center">
              <BookOpen size={36} className="mx-auto mb-4 text-[#542080]" />
              <h3 className="mb-2 text-lg font-bold text-[#101A44]">
                Programme Information
              </h3>
              <p className="text-sm leading-7 text-slate-600">
                {selectedArea
                  ? "No published programmes are available in this training area."
                  : "Featured programmes will appear here when published."}
              </p>
            </div>
          ) : (
            <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
              {displayedProgrammes.map((programme) => (
                <article
                  key={programme.id}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl motion-reduce:transform-none"
                >
                  <Link
                    to={`/programmes/${programme.slug}`}
                    className="block"
                    aria-label={`View ${programme.title}`}
                  >
                    <div className="flex h-52 items-center justify-center overflow-hidden bg-[#F1EBFA]">
                      {programme.image_url ? (
                        <img
                          src={programme.image_url}
                          alt={programme.title}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transform-none"
                        />
                      ) : (
                        <ImageIcon size={42} className="text-[#542080]/40" />
                      )}
                    </div>
                  </Link>

                  <div className="flex flex-1 flex-col p-6">
                    <span className="mb-4 self-start rounded-full bg-[#F1EBFA] px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-wide text-[#542080]">
                      {programme.category || "Training"}
                    </span>

                    <h3 className="mb-3 text-lg font-extrabold text-[#101A44]">
                      {programme.title}
                    </h3>

                    {programme.short_description && (
                      <p className="mb-4 text-sm leading-7 text-slate-600">
                        {programme.short_description}
                      </p>
                    )}

                    {programme.duration && (
                      <p className="mb-5 text-sm text-slate-600">
                        Duration: {programme.duration}
                      </p>
                    )}

                    <Link
                      to={`/programmes/${programme.slug}`}
                      className="mt-auto inline-flex items-center gap-2 border-t border-slate-100 pt-4 text-sm font-bold text-[#542080] hover:text-[#B8860B]"
                    >
                      Read More
                      <ArrowRight size={16} />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}

          <div className="mt-12 text-center">
            <Link
              to="/courses"
              className="inline-flex items-center gap-3 rounded-lg bg-[#542080] px-8 py-4 text-sm font-bold text-white transition-colors hover:bg-[#3C1461]"
            >
              Browse All Programmes
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="bg-[#F8F9FE] px-5 py-20 sm:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-14 max-w-3xl text-center">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#542080]">
              The Learning Experience
            </p>

            <h2 className="text-3xl font-extrabold text-[#101A44] sm:text-4xl">
              Learning That Builds Capability
            </h2>

            <div className="mx-auto mt-5 h-1 w-14 rounded-full bg-[#F5BE20]" />
          </div>

          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map((benefit) => {
              const Icon = benefit.icon;

              return (
                <article
                  key={benefit.title}
                  className="rounded-2xl border border-slate-100 bg-white p-7 shadow-sm"
                >
                  <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-[#F1EBFA]">
                    <Icon size={27} className="text-[#542080]" />
                  </div>

                  <h3 className="mb-3 text-lg font-extrabold text-[#101A44]">
                    {benefit.title}
                  </h3>

                  <p className="text-sm leading-7 text-slate-600">
                    {benefit.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ENQUIRY PROCESS */}
      <section className="bg-white px-5 py-20 sm:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 text-center">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#542080]">
              Getting Started
            </p>

            <h2 className="text-3xl font-extrabold text-[#101A44] sm:text-4xl">
              How to Get Started
            </h2>

            <div className="mx-auto mt-5 h-1 w-14 rounded-full bg-[#F5BE20]" />
          </div>

          <div className="grid gap-7 md:grid-cols-3">
            {enquirySteps.map((step) => (
              <article
                key={step.number}
                className="rounded-2xl border border-slate-100 bg-[#F8F9FE] p-8"
              >
                <span className="mb-6 block text-4xl font-black text-[#542080]/25">
                  {step.number}
                </span>

                <h3 className="mb-3 text-xl font-extrabold text-[#101A44]">
                  {step.title}
                </h3>

                <p className="text-sm leading-7 text-slate-600">
                  {step.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#542080] px-5 py-20 sm:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#F5BE20]">
            Innovar Institute
          </p>

          <h2 className="mb-6 text-3xl font-extrabold text-white sm:text-4xl">
            Ready to Develop Your Skills?
          </h2>

          <p className="mx-auto mb-9 max-w-2xl text-sm leading-8 text-white/80 sm:text-base">
            Contact Innovar Institute to learn more about available programmes,
            entry requirements, training arrangements and admissions.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-lg bg-[#F5BE20] px-7 py-3.5 text-sm font-bold text-[#092C80] transition-colors hover:bg-[#FFD34D]"
            >
              Enquire Now
              <ArrowRight size={17} />
            </Link>

            <Link
              to="/courses"
              className="inline-flex items-center gap-2 rounded-lg border border-white/60 px-7 py-3.5 text-sm font-bold text-white transition-colors hover:bg-white hover:text-[#542080]"
            >
              View Programmes
              <ExternalLink size={16} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
