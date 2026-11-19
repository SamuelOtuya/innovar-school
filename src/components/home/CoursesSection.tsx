
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Clock, ImageIcon } from "lucide-react";
import { supabase } from "../../services/supabase";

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

export default function CoursesSection() {
  const [schoolProgrammes, setSchoolProgrammes] = useState<Programme[]>([]);
  const [instituteProgrammes, setInstituteProgrammes] = useState<Programme[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let active = true;

    async function fetchProgrammes() {
      try {
        const { data, error: fetchError } = await supabase
          .from("programmes")
          .select(
            "id,slug,title,institution,category,level,duration,image_url,short_description,featured"
          )
          .eq("status", "published")
          .in("institution", ["school", "institute"])
          .order("created_at", { ascending: true });

        if (!active) return;

        if (fetchError) throw fetchError;

        const all = (data ?? []) as Programme[];

        setSchoolProgrammes(
          all.filter((item) => item.institution === "school")
        );

        setInstituteProgrammes(
          all
            .filter(
              (item) =>
                item.institution === "institute" &&
                item.featured === true
            )
            .reverse()
            .slice(0, 6)
        );

        setError(false);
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
  }, []);

  const skeletons = (count: number, height: string) =>
    Array.from({ length: count }, (_, index) => (
      <div
        key={index}
        className={`${height} animate-pulse rounded-2xl bg-slate-200 motion-reduce:animate-none`}
      />
    ));

  return (
    <section
      id="programmes"
      className="bg-[#F8F9FE] px-5 py-20 sm:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">

        {/* MAIN HEADING */}
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#542080]">
            Our Learning Pathways
          </p>

          <h2 className="text-3xl font-extrabold text-[#101A44] sm:text-4xl lg:text-5xl">
            Discover Your Path
            <span className="text-[#542080]"> at Innovar</span>
          </h2>

          <div className="mx-auto my-5 h-1 w-14 rounded-full bg-[#F5BE20]" />

          <p className="text-base leading-8 text-slate-600">
            From early childhood education to career-focused technical
            training, explore opportunities to learn, grow and achieve.
          </p>
        </div>

        {/* INTERNATIONAL ACADEMIC PATHWAYS */}
        <div className="mb-20">

          {/* SECTION HEADING */}
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="mb-2 text-xs font-bold uppercase tracking-widest text-[#B8860B]">
                Innovar International School
              </p>

              <h3 className="text-2xl font-extrabold text-[#101A44] sm:text-3xl">
                International Academic Pathways
              </h3>
            </div>

            <Link
              to="/academics"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#542080] transition-colors hover:text-[#B8860B]"
            >
              Explore Academics
              <ArrowRight size={17} />
            </Link>
          </div>

          {/* SCHOOL PROGRAMMES */}
          {loading ? (
            <div
              className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
              aria-busy="true"
            >
              {skeletons(4, "h-[520px]")}
            </div>
          ) : error ? (
            <div className="rounded-xl bg-white p-8 text-center text-slate-600">
              Academic pathways could not be loaded.
            </div>
          ) : schoolProgrammes.length === 0 ? (
            <div className="rounded-xl bg-white p-8 text-center text-slate-600">
              Academic pathways will be available soon.
            </div>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {schoolProgrammes.map((pathway) => (
                <article
                  key={pathway.id}
                  className="group flex h-[520px] min-w-0 flex-col overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl motion-reduce:transform-none"
                >

                  {/* IMAGE */}
                  <div className="relative h-44 shrink-0 overflow-hidden bg-[#F0E9FA]">
                    {pathway.image_url ? (
                      <img
                        src={pathway.image_url}
                        alt={`${pathway.title} at Innovar International School`}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105 motion-reduce:transform-none"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center">
                        <ImageIcon
                          size={42}
                          className="text-[#542080]/40"
                        />
                      </div>
                    )}

                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#101A44]/20 via-transparent to-transparent" />
                  </div>

                  {/* CARD CONTENT */}
                  <div className="flex min-h-0 flex-1 flex-col p-5">

                    {/* CATEGORY */}
                    {pathway.category && (
                      <span className="mb-2 inline-block w-fit max-w-full truncate rounded-full bg-[#F7F1FF] px-3 py-1 text-[10px] font-bold text-[#542080]">
                        {pathway.category}
                      </span>
                    )}

                    {/* TITLE */}
                    <h4
                      className="mb-1 line-clamp-2 text-base font-extrabold leading-snug text-[#101A44] transition-colors group-hover:text-[#542080]"
                      title={pathway.title}
                    >
                      {pathway.title}
                    </h4>

                    {/* LEVEL */}
                    {pathway.level && (
                      <p className="mb-2 truncate text-xs font-semibold text-[#B8860B]">
                        {pathway.level}
                      </p>
                    )}

                    {/* DESCRIPTION - MAXIMUM 8 LINES */}
                    <p
                      className="mb-4 line-clamp-8 overflow-hidden text-sm leading-6 text-slate-600"
                      title={pathway.short_description ?? undefined}
                    >
                      {pathway.short_description ??
                        "Discover this international academic pathway at Innovar."}
                    </p>

                    {/* READ MORE */}
                    <Link
                      to={`/programmes/${pathway.slug}`}
                      className="mt-auto inline-flex items-center gap-2 border-t border-slate-100 pt-3 text-sm font-bold text-[#542080] transition-colors hover:text-[#B8860B]"
                    >
                      Read More
                      <ArrowRight size={16} />
                    </Link>

                  </div>
                </article>
              ))}
            </div>
          )}
        </div>

        {/* INNOVAR INSTITUTE */}
        <div>

          {/* SECTION HEADING */}
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="mb-2 text-xs font-bold uppercase tracking-widest text-[#B8860B]">
                Innovar Institute
              </p>

              <h3 className="text-2xl font-extrabold text-[#101A44] sm:text-3xl">
                Featured Technical Programmes
              </h3>
            </div>

            <Link
              to="/courses"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#542080] transition-colors hover:text-[#B8860B]"
            >
              View All Programmes
              <ArrowRight size={17} />
            </Link>
          </div>

          {/* INSTITUTE PROGRAMMES */}
          {loading ? (
            <div
              className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
              aria-busy="true"
            >
              {skeletons(6, "h-[390px]")}
            </div>
          ) : error ? (
            <div className="rounded-xl bg-white p-8 text-center text-slate-600">
              Programmes could not be loaded at this time.
            </div>
          ) : instituteProgrammes.length === 0 ? (
            <div className="rounded-xl bg-white p-8 text-center">
              <p className="text-slate-600">
                Featured programmes will be available soon.
              </p>

              <Link
                to="/contact"
                className="mt-3 inline-flex font-bold text-[#542080] hover:text-[#B8860B]"
              >
                Enquire about our courses
              </Link>
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {instituteProgrammes.map((programme) => (
                <Link
                  key={programme.id}
                  to={`/programmes/${programme.slug}`}
                  className="group flex h-[390px] min-w-0 flex-col overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl motion-reduce:transform-none"
                >

                  {/* IMAGE */}
                  <div className="relative h-48 shrink-0 overflow-hidden bg-[#F0E9FA]">
                    {programme.image_url ? (
                      <img
                        src={programme.image_url}
                        alt={programme.title}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transform-none"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center">
                        <ImageIcon
                          size={42}
                          className="text-[#542080]/40"
                        />
                      </div>
                    )}

                    {/* CATEGORY */}
                    {programme.category && (
                      <span className="absolute bottom-4 left-4 max-w-[85%] truncate rounded-full bg-white/95 px-3 py-1.5 text-[11px] font-bold text-[#542080] shadow-sm">
                        {programme.category}
                      </span>
                    )}
                  </div>

                  {/* CARD CONTENT */}
                  <div className="flex min-h-0 flex-1 flex-col p-5">

                    {/* TITLE */}
                    <h4
                      className="mb-3 line-clamp-2 text-lg font-extrabold leading-snug text-[#101A44] transition-colors group-hover:text-[#542080]"
                      title={programme.title}
                    >
                      {programme.title}
                    </h4>

                    {/* DURATION */}
                    {programme.duration && (
                      <div className="mb-4 flex items-center gap-2 text-sm text-slate-500">
                        <Clock
                          size={16}
                          className="shrink-0 text-[#B8860B]"
                        />

                        <span className="truncate">
                          {programme.duration}
                        </span>
                      </div>
                    )}

                    {/* LEARN MORE */}
                    <span className="mt-auto inline-flex items-center gap-2 border-t border-slate-100 pt-3 text-sm font-bold text-[#542080]">
                      Learn More

                      <ArrowRight
                        size={16}
                        className="transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transform-none"
                      />
                    </span>

                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>

      </div>
    </section>
  );
}
