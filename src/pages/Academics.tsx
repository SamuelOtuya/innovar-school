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
} from "lucide-react";

import PageHeader from "../components/common/PageHeader";
import { supabase } from "../services/supabase";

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

const styles = [
  {
    icon: Baby,
    background: "bg-[#F4EAFB]",
    iconColor: "text-[#542080]",
    badge: "bg-[#542080]",
  },
  {
    icon: BookOpenCheck,
    background: "bg-[#EAF1FF]",
    iconColor: "text-[#092C80]",
    badge: "bg-[#092C80]",
  },
  {
    icon: FlaskConical,
    background: "bg-[#FFF5DC]",
    iconColor: "text-[#B8860B]",
    badge: "bg-[#B8860B]",
  },
  {
    icon: GraduationCap,
    background: "bg-[#EAF7F3]",
    iconColor: "text-[#087F69]",
    badge: "bg-[#087F69]",
  },
];

export default function Academics() {
  const [pathways, setPathways] = useState<AcademicProgramme[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let active = true;

    async function loadPathways() {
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

        setPathways((data ?? []) as AcademicProgramme[]);
        setError(false);
      } catch (err) {
        console.error("Failed to load academic pathways:", err);
        if (active) setError(true);
      } finally {
        if (active) setLoading(false);
      }
    }

    void loadPathways();

    return () => {
      active = false;
    };
  }, []);

  return (
    <>
      <PageHeader
        title="Our Academics"
        subtitle="Explore the international academic pathways at Innovar International School."
      />

      {/* Introduction */}
      <section className="bg-white px-5 py-20 sm:px-8 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#542080]">
              Academic Excellence
            </p>

            <h2 className="mb-6 text-3xl font-extrabold leading-tight tracking-tight text-[#101A44] sm:text-4xl lg:text-5xl">
              Inspiring Learning
              <span className="block text-[#542080]">At Every Stage</span>
            </h2>

            <div className="mb-7 h-1 w-14 rounded-full bg-[#F5BE20]" />

            <p className="mb-5 text-sm leading-8 text-slate-600 sm:text-base">
              Innovar International School provides international academic
              education in Kakamega, Kenya, serving learners from the early
              years through secondary school.
            </p>

            <p className="mb-7 text-sm leading-8 text-slate-600 sm:text-base">
              Our academic pathways include Cambridge International Education
              and Pearson Edexcel, with opportunities for learners to develop
              subject knowledge, practical abilities, creativity and confidence.
            </p>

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
          </div>

          {/* Academic progression */}
          <div className="rounded-3xl bg-[#101A44] p-8 text-white shadow-xl sm:p-10">
            <div className="mb-8 flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10">
                <School size={26} className="text-[#F5BE20]" />
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-[#F5BE20]">
                  The Innovar Journey
                </p>
                <h3 className="text-xl font-extrabold">Academic Progression</h3>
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
            ) : (
              <div className="space-y-0">
                {pathways.map((pathway, index) => {
                  const Icon = styles[index % styles.length].icon;

                  return (
                    <div key={pathway.id} className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#F5BE20]/50 bg-white/10">
                          <Icon size={21} className="text-[#F5BE20]" />
                        </div>

                        {index < pathways.length - 1 && (
                          <div className="min-h-8 w-px flex-1 bg-white/20" />
                        )}
                      </div>

                      <div className="pb-8">
                        <p className="text-base font-bold text-white">
                          {pathway.title}
                        </p>
                        <p className="mt-1 text-xs text-white/60">
                          {pathway.level ?? pathway.category}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Academic pathways */}
      <section
        id="academic-pathways"
        className="bg-[#F8F9FE] px-5 py-20 sm:px-8 lg:py-24"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-14 max-w-3xl text-center">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#542080]">
              Our Academic Programmes
            </p>

            <h2 className="text-3xl font-extrabold text-[#101A44] sm:text-4xl lg:text-5xl">
              Explore Our
              <span className="text-[#542080]"> Learning Pathways</span>
            </h2>

            <div className="mx-auto my-5 h-1 w-14 rounded-full bg-[#F5BE20]" />

            <p className="text-sm leading-8 text-slate-600 sm:text-base">
              Discover the international academic pathways available at Innovar
              International School.
            </p>
          </div>

          {loading ? (
            <div className="grid gap-8 md:grid-cols-2" aria-busy="true">
              {Array.from({ length: 4 }, (_, index) => (
                <div
                  key={index}
                  className="h-96 animate-pulse rounded-2xl bg-slate-200 motion-reduce:animate-none"
                />
              ))}
            </div>
          ) : error ? (
            <p className="rounded-xl bg-white p-8 text-center text-slate-600">
              Unable to load academic programmes.
            </p>
          ) : pathways.length === 0 ? (
            <p className="rounded-xl bg-white p-8 text-center text-slate-600">
              Academic programmes will be available soon.
            </p>
          ) : (
            <div className="grid gap-8 md:grid-cols-2">
              {pathways.map((pathway, index) => {
                const style = styles[index % styles.length];
                const Icon = style.icon;
                const subjects = pathway.learning_outcomes ?? [];

                return (
                  <article
                    key={pathway.id}
                    id={pathway.slug}
                    className="group scroll-mt-28 overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl motion-reduce:transform-none"
                  >
                    {/* Original coloured card header */}
                    <div
                      className={`relative flex min-h-[190px] flex-col justify-between overflow-hidden p-7 ${style.background}`}
                    >
                      {pathway.image_url && (
                        <img
                          src={pathway.image_url}
                          alt=""
                          loading="lazy"
                          className="absolute inset-0 h-full w-full object-cover opacity-20"
                        />
                      )}

                      <div className="absolute -right-8 -top-8 h-36 w-36 rounded-full border-[22px] border-white/40" />

                      <div className="relative z-10 flex items-start justify-between gap-4">
                        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white shadow-sm">
                          <Icon size={34} className={style.iconColor} />
                        </div>

                        <span
                          className={`rounded-full px-4 py-2 text-[10px] font-extrabold uppercase tracking-wide text-white ${style.badge}`}
                        >
                          {pathway.level ?? pathway.category ?? "Academic"}
                        </span>
                      </div>

                      <div className="relative z-10 mt-7">
                        <p className="mb-1 text-xs font-bold uppercase tracking-widest text-slate-600">
                          {pathway.category ?? "International Education"}
                        </p>

                        <h3 className="text-2xl font-extrabold text-[#101A44]">
                          {pathway.title}
                        </h3>
                      </div>
                    </div>

                    {/* Card body */}
                    <div className="p-7">
                      <p className="mb-6 min-h-[80px] text-sm leading-7 text-slate-600">
                        {pathway.short_description ??
                          "Explore this international academic pathway."}
                      </p>

                      <div className="mb-7 grid grid-cols-2 gap-3">
                        {subjects.slice(0, 4).map((subject) => (
                          <div
                            key={subject}
                            className="flex items-start gap-2 text-xs font-semibold text-slate-700"
                          >
                            <CheckCircle2
                              size={15}
                              className="mt-0.5 shrink-0 text-[#542080]"
                            />
                            {subject}
                          </div>
                        ))}
                      </div>

                      <div className="flex flex-wrap items-center gap-5 border-t border-slate-100 pt-5">
                        <Link
                          to={`/programmes/${pathway.slug}`}
                          className="inline-flex items-center gap-2 text-sm font-bold text-[#542080] hover:text-[#B8860B]"
                        >
                          Read More
                          <ArrowRight size={17} />
                        </Link>

                        <Link
                          to="/contact"
                          className="inline-flex items-center gap-2 text-sm font-bold text-slate-600 hover:text-[#542080]"
                        >
                          Enquire About This Pathway
                        </Link>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Keep your existing Curriculum,
          Learning Approach, Beyond the Classroom
          and Admissions CTA sections here. */}
    </>
  );
}
