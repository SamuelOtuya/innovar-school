import { useState } from "react";
import { Link } from "react-router-dom";

import {
  ArrowRight,
  Award,
  BookOpenCheck,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Eye,
  GraduationCap,
  HeartHandshake,
  Mail,
  MapPin,
  Sparkles,
  Target,
  Users,
} from "lucide-react";

import PageHeader from "../components/common/PageHeader";

import schoolImage from "../assets/images/about.webp";
import headOfSchoolImage from "../assets/mathews-swaka.jpeg";

// ==================================================
// CORE VALUES
// ==================================================

const values = [
  {
    icon: BookOpenCheck,
    title: "Excellence",
    text: "Encouraging academic achievement, continuous improvement and a commitment to quality learning.",
  },
  {
    icon: HeartHandshake,
    title: "Integrity",
    text: "Promoting honesty, responsibility, respect and strong character in our learning community.",
  },
  {
    icon: Sparkles,
    title: "Innovation",
    text: "Encouraging creativity, problem-solving and the meaningful use of modern technologies.",
  },
  {
    icon: Users,
    title: "Holistic Growth",
    text: "Supporting intellectual, social, physical and personal development beyond the classroom.",
  },
];

// ==================================================
// ACADEMIC PATHWAYS
// ==================================================

const academicPathways = [
  {
    title: "Early Years",
    description:
      "Building a strong foundation through play, exploration, creativity and discovery.",
    label: "Foundation Stage",
  },
  {
    title: "Primary Education",
    description:
      "Developing essential academic skills, curiosity, confidence and independent thinking.",
    label: "Years 1–6",
  },
  {
    title: "Lower Secondary",
    description:
      "Strengthening subject knowledge, critical thinking and preparation for further education.",
    label: "Years 7–9",
  },
  {
    title: "Upper Secondary",
    description:
      "Preparing learners for international qualifications and future academic opportunities.",
    label: "Years 10–11 · IGCSE",
  },
  {
    title: "Advanced Level",
    description:
      "Supporting advanced subject specialisation, independent learning and preparation for higher education.",
    label: "AS & A Level",
  },
];

const schoolHighlights = [
  "Cambridge International Education",
  "Pearson Edexcel pathways",
  "Day and boarding options",
  "Student-centred learning",
  "Holistic student development",
];

// ==================================================
// ABOUT PAGE
// ==================================================

export default function About() {
  const [showFullMessage, setShowFullMessage] = useState(false);

  return (
    <>
      <PageHeader
        title="About Innovar International School"
        subtitle="Aspire. Actualize. Inspire. — Nurturing confident learners through meaningful international education."
      />

      {/* ==================================================
          WHO WE ARE
      ================================================== */}

      <section className="bg-white px-5 py-14 sm:px-8 lg:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          {/* School Image */}

          <div className="relative">
            <div className="overflow-hidden rounded-3xl shadow-[0_20px_60px_rgba(16,26,68,0.12)]">
              <img
                src={schoolImage}
                alt="Innovar International School learning environment"
                className="h-[320px] w-full object-cover sm:h-[440px]"
                loading="lazy"
                decoding="async"
              />
            </div>

            <div className="absolute -bottom-6 left-5 rounded-2xl border border-slate-100 bg-white px-6 py-5 shadow-xl sm:left-8">
              <p className="text-2xl font-black text-[#542080]">2026</p>

              <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
                School Operations Began
              </p>
            </div>
          </div>

          {/* School Introduction */}

          <div className="pt-6 lg:pt-0">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#542080]">
              Who We Are
            </p>

            <h2 className="mb-6 text-3xl font-extrabold leading-tight tracking-tight text-[#101A44] sm:text-4xl lg:text-5xl">
              Welcome to
              <span className="text-[#542080]"> Innovar</span>
            </h2>

            <div className="mb-7 h-1 w-14 rounded-full bg-[#F5BE20]" />

            <p className="mb-5 text-sm leading-8 text-slate-600 sm:text-base">
              Innovar International School is a day and boarding institution
              based in Kakamega, Kenya, providing international education. Its
              academic pathways include Cambridge International Education and
              Pearson Edexcel.
            </p>

            <p className="mb-5 text-sm leading-8 text-slate-600 sm:text-base">
              The school began classes on 5 January 2026 through a homeschool
              arrangement before relocating to its new campus along the
              Kisumu–Kakamega highway on 5 May 2026.
            </p>

            <p className="mb-8 text-sm leading-8 text-slate-600 sm:text-base">
              Our approach to education encourages learners to think
              independently, explore their interests and develop the knowledge,
              confidence and character needed to succeed in an evolving world.
            </p>

            <div className="flex flex-wrap gap-3">
              <Link
                to="/academics"
                className="inline-flex items-center gap-3 rounded-lg bg-[#542080] px-7 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#3C1461]"
              >
                Explore Academics
                <ArrowRight size={17} />
              </Link>

              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-6 py-3.5 text-sm font-bold text-[#542080] transition-colors hover:border-[#542080] hover:bg-[#F8F5FC]"
              >
                Get in Touch
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ==================================================
          MESSAGE FROM THE HEAD OF SCHOOL
      ================================================== */}

      <section className="bg-[#F8F9FE] px-5 py-14 sm:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          {/* Section Heading */}

          <div className="mb-10 text-center">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#542080]">
              School Leadership
            </p>

            <h2 className="text-3xl font-extrabold text-[#101A44] sm:text-4xl">
              Message from the
              <span className="text-[#542080]"> Head of School</span>
            </h2>

            <div className="mx-auto mt-5 h-1 w-16 rounded-full bg-[#F5BE20]" />

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-600">
              A warm welcome to Innovar International School.
            </p>
          </div>

          {/* Leadership Card */}

          <div className="overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-[0_20px_60px_rgba(16,26,68,0.08)]">
            <div className="grid lg:grid-cols-[350px_1fr]">
              {/* ======================================
                  HEAD OF SCHOOL PROFILE
              ====================================== */}

              <div className="relative flex flex-col items-center justify-center overflow-hidden bg-[#101A44] px-6 py-10 text-center sm:px-8">
                {/* Decorative Background */}

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[#542080]/30"
                />

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-white/5"
                />

                <div className="relative z-10 flex w-full flex-col items-center">
                  {/* Head of School Photograph */}

                  <div className="mb-7 w-full max-w-[230px]">
                    <div className="relative rounded-2xl border border-[#F5BE20]/50 bg-white/5 p-1.5 shadow-xl">
                      <img
                        src={headOfSchoolImage}
                        alt="Mr. Mathews Swaka, Head of Innovar International School"
                        className="aspect-[3/4] w-full rounded-xl object-cover object-top"
                        width={600}
                        height={800}
                        loading="lazy"
                        decoding="async"
                      />

                      <div
                        aria-hidden="true"
                        className="absolute -bottom-1 left-1/2 h-1.5 w-16 -translate-x-1/2 rounded-full bg-[#F5BE20]"
                      />
                    </div>
                  </div>

                  {/* Leadership Details */}

                  <h3 className="text-2xl font-extrabold text-white">
                    Mr. Mathews Swaka
                  </h3>

                  <p className="mt-2 text-sm font-semibold text-[#F5BE20]">
                    Head of School
                  </p>

                  <p className="mt-2 text-xs leading-6 text-white/70">
                    Innovar International School
                  </p>

                  <div className="mx-auto my-6 h-px w-16 bg-white/20" />

                  {/* Official Email */}

                  <a
                    href="mailto:hos@innovarschool.com"
                    className="inline-flex max-w-full items-center justify-center gap-2 text-xs font-medium text-white/85 transition-colors hover:text-[#F5BE20]"
                  >
                    <Mail size={16} className="shrink-0 text-[#F5BE20]" />

                    <span className="break-all">hos@innovarschool.com</span>
                  </a>

                  {/* School Motto */}

                  <p className="mt-8 text-xs font-semibold italic tracking-wide text-[#F5BE20]">
                    Aspire. Actualize. Inspire.
                  </p>
                </div>
              </div>

              {/* ======================================
                  WELCOME MESSAGE
              ====================================== */}

              <div className="p-7 sm:p-10 lg:p-12">
                <div
                  aria-hidden="true"
                  className="mb-2 font-serif text-7xl leading-none text-[#F5BE20]"
                >
                  “
                </div>

                <h3 className="mb-5 text-2xl font-extrabold leading-tight text-[#101A44] sm:text-3xl">
                  Welcome to Innovar International School
                </h3>

                <div className="space-y-5 text-sm leading-8 text-slate-600 sm:text-base">
                  <p>
                    I take this opportunity to welcome you to Innovar
                    International School, Kakamega.
                  </p>

                  <p>
                    Innovar is a Spanish word meaning
                    <strong className="text-[#542080]"> innovate.</strong> We
                    believe that 21st-century learning should be fun, engaging
                    and meaningful.
                  </p>

                  <p>
                    At Innovar, learning is inquiry-based and student-centred.
                    Our teachers are friendly, knowledgeable facilitators who
                    encourage learners to explore, question and discover.
                  </p>
                </div>

                {/* Additional Welcome Message */}

                <div
                  id="head-of-school-message"
                  hidden={!showFullMessage}
                  className="mt-5"
                >
                  <div className="space-y-5 text-sm leading-8 text-slate-600 sm:text-base">
                    <p>
                      We endeavour to engage and motivate all learners
                      regardless of their previous academic backgrounds.
                    </p>

                    <p>
                      We are a multiracial, non-religious community of scholars.
                      Our vision is to motivate learners by helping them work
                      towards actualising their aspirations.
                    </p>

                    <p>
                      Our physical and online study modes welcome students from
                      all continents and nationalities.
                    </p>

                    <p className="font-semibold italic text-[#542080]">
                      We aspire to actualise and inspire.
                    </p>
                  </div>
                </div>

                {/* Read More Button */}

                <button
                  type="button"
                  onClick={() => setShowFullMessage((previous) => !previous)}
                  aria-expanded={showFullMessage}
                  aria-controls="head-of-school-message"
                  className="mt-7 inline-flex items-center gap-2 rounded-lg border border-[#542080]/20 bg-[#F8F5FC] px-5 py-3 text-sm font-bold text-[#542080] transition-colors hover:bg-[#F1EBFA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#542080]"
                >
                  {showFullMessage ? (
                    <>
                      Read Less
                      <ChevronUp size={17} />
                    </>
                  ) : (
                    <>
                      Read Full Message
                      <ChevronDown size={17} />
                    </>
                  )}
                </button>

                {/* Signature */}

                <div className="mt-8 border-t border-slate-100 pt-6">
                  <p className="text-lg font-bold text-[#101A44]">
                    Mr. Mathews Swaka
                  </p>

                  <p className="mt-1 text-sm font-medium text-slate-500">
                    Head of School
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================================================
          MISSION AND VISION
      ================================================== */}

      <section className="bg-white px-5 py-14 sm:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 text-center">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#542080]">
              Our Purpose
            </p>

            <h2 className="text-3xl font-extrabold text-[#101A44] sm:text-4xl">
              Our Mission &amp; Vision
            </h2>

            <div className="mx-auto mt-5 h-1 w-14 rounded-full bg-[#F5BE20]" />
          </div>

          <div className="grid gap-7 md:grid-cols-2">
            {/* Mission */}

            <article className="rounded-2xl border border-slate-100 bg-white p-8 shadow-sm sm:p-10">
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-[#F1EBFA]">
                <Target size={28} className="text-[#542080]" />
              </div>

              <h3 className="mb-4 text-2xl font-extrabold text-[#101A44]">
                Our Mission
              </h3>

              <p className="text-sm leading-8 text-slate-600 sm:text-base">
                To nurture confident, creative and responsible learners through
                quality international education, practical skills development
                and holistic learning experiences that prepare them for future
                opportunities.
              </p>
            </article>

            {/* Vision */}

            <article className="rounded-2xl border border-slate-100 bg-white p-8 shadow-sm sm:p-10">
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-[#FFF6DA]">
                <Eye size={28} className="text-[#B8860B]" />
              </div>

              <h3 className="mb-4 text-2xl font-extrabold text-[#101A44]">
                Our Vision
              </h3>

              <p className="text-sm leading-8 text-slate-600 sm:text-base">
                To become a learning community that inspires excellence,
                innovation and lifelong learning, empowering students to realise
                their potential and contribute meaningfully to society.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* ==================================================
          SCHOOL ACADEMIC PATHWAYS
      ================================================== */}

      <section className="bg-[#F8F9FE] px-5 py-14 sm:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-10 max-w-3xl text-center">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#542080]">
              Our Educational Approach
            </p>

            <h2 className="text-3xl font-extrabold text-[#101A44] sm:text-4xl lg:text-5xl">
              Learning at
              <span className="text-[#542080]"> Every Stage</span>
            </h2>

            <div className="mx-auto my-5 h-1 w-14 rounded-full bg-[#F5BE20]" />

            <p className="text-sm leading-8 text-slate-600 sm:text-base">
              Our academic pathways support learners throughout their
              educational journey, from their earliest learning experiences to
              internationally recognised secondary and advanced level
              qualifications.
            </p>
          </div>

          {/* Academic Stages */}

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {academicPathways.map((pathway, index) => (
              <article
                key={pathway.title}
                className="flex flex-col rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg motion-reduce:transform-none"
              >
                <div className="mb-5 flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F1EBFA]">
                    <GraduationCap size={25} className="text-[#542080]" />
                  </div>

                  <span className="text-3xl font-black text-slate-200">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <p className="mb-2 text-[10px] font-bold uppercase tracking-wider text-[#B8860B]">
                  {pathway.label}
                </p>

                <h3 className="mb-3 text-lg font-extrabold text-[#101A44]">
                  {pathway.title}
                </h3>

                <p className="text-sm leading-7 text-slate-600">
                  {pathway.description}
                </p>
              </article>
            ))}
          </div>

          {/* Academic Highlights */}

          <div className="mt-8 rounded-2xl border border-slate-100 bg-white p-7 sm:p-9">
            <div className="grid items-center gap-8 lg:grid-cols-[1fr_1.5fr]">
              <div>
                <h3 className="mb-3 text-xl font-extrabold text-[#101A44]">
                  An International Learning Experience
                </h3>

                <p className="text-sm leading-7 text-slate-600">
                  Discover educational opportunities designed to support
                  academic achievement, personal development and lifelong
                  learning.
                </p>
              </div>

              <ul className="grid gap-4 sm:grid-cols-2">
                {schoolHighlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm text-slate-700"
                  >
                    <CheckCircle2
                      size={19}
                      className="mt-0.5 shrink-0 text-[#542080]"
                    />

                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-8 text-center">
            <Link
              to="/academics"
              className="inline-flex items-center gap-3 rounded-lg bg-[#542080] px-7 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#3C1461]"
            >
              Explore Our Academic Programmes
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* ==================================================
          CORE VALUES
      ================================================== */}

      <section className="bg-white px-5 py-14 sm:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 text-center">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#542080]">
              Our Core Values
            </p>

            <h2 className="text-3xl font-extrabold text-[#101A44] sm:text-4xl">
              What Guides Us
            </h2>

            <div className="mx-auto mt-5 h-1 w-14 rounded-full bg-[#F5BE20]" />
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => {
              const Icon = value.icon;

              return (
                <article
                  key={value.title}
                  className="rounded-2xl border border-slate-100 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg motion-reduce:transform-none"
                >
                  <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-[#F1EBFA]">
                    <Icon size={27} className="text-[#542080]" />
                  </div>

                  <h3 className="mb-3 text-lg font-extrabold text-[#101A44]">
                    {value.title}
                  </h3>

                  <p className="text-sm leading-7 text-slate-600">
                    {value.text}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ==================================================
          STUDENT EXPERIENCE
      ================================================== */}

      <section className="bg-[#F8F9FE] px-5 py-14 sm:px-8 lg:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#542080]">
              Beyond the Classroom
            </p>

            <h2 className="mb-6 text-3xl font-extrabold text-[#101A44] sm:text-4xl">
              Learning, Growth
              <span className="text-[#542080]"> &amp; Discovery</span>
            </h2>

            <p className="mb-7 text-sm leading-8 text-slate-600 sm:text-base">
              Student development at Innovar extends beyond academic subjects.
              Learners can explore activities such as scouting, chess, sports,
              karate, skating, Model United Nations and the World Scholars
              programme.
            </p>

            <Link
              to="/student-life"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#542080] transition-colors hover:text-[#B8860B]"
            >
              Discover School Life
              <ArrowRight size={17} />
            </Link>
          </div>

          <div className="rounded-3xl bg-[#101A44] p-8 text-white sm:p-10">
            <Award size={38} className="mb-6 text-[#F5BE20]" />

            <h3 className="mb-5 text-2xl font-extrabold">
              The Innovar Experience
            </h3>

            <p className="mb-7 text-sm leading-8 text-white/75">
              Our educational approach combines academic learning with
              opportunities for creativity, teamwork, leadership and practical
              discovery.
            </p>

            <div className="grid grid-cols-2 gap-4">
              {["Academic Learning", "Sports", "Leadership", "Creativity"].map(
                (item) => (
                  <div
                    key={item}
                    className="rounded-xl border border-white/10 bg-white/5 p-4"
                  >
                    <p className="text-sm font-semibold text-white">{item}</p>
                  </div>
                ),
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ==================================================
          VISIT OUR SCHOOL
      ================================================== */}

      <section className="bg-white px-5 py-14 sm:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="overflow-hidden rounded-3xl border border-slate-100 bg-[#F8F9FE]">
            <div className="grid items-center gap-8 p-8 sm:p-10 lg:grid-cols-[1.3fr_1fr] lg:p-12">
              {/* Location Introduction */}

              <div>
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-[#F1EBFA]">
                  <MapPin size={28} className="text-[#542080]" />
                </div>

                <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#542080]">
                  Find Us
                </p>

                <h2 className="mb-4 text-3xl font-extrabold text-[#101A44] sm:text-4xl">
                  Visit Our School
                </h2>

                <p className="text-sm leading-8 text-slate-600 sm:text-base">
                  We welcome prospective parents and families to discover our
                  learning environment and learn more about educational
                  opportunities at Innovar International School.
                </p>
              </div>

              {/* School Address */}

              <div className="rounded-2xl border border-slate-100 bg-white p-7 shadow-sm sm:p-8">
                <h3 className="mb-4 text-lg font-extrabold text-[#101A44]">
                  Innovar International School
                </h3>

                <div className="flex items-start gap-3">
                  <MapPin size={20} className="mt-1 shrink-0 text-[#542080]" />

                  <p className="text-sm leading-7 text-slate-600">
                    Amalemba Afya, off Kisumu–Kakamega Road. Approximately 100
                    metres from the Rubis roundabout, next to Child Welfare
                    Society of Kenya, Kakamega.
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-4">
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=Innovar%20International%20School%20Kakamega"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-bold text-[#542080] transition-colors hover:text-[#B8860B]"
                  >
                    Get Directions
                    <ExternalLink size={15} />
                  </a>

                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 text-sm font-bold text-[#542080] transition-colors hover:text-[#B8860B]"
                  >
                    Contact Us
                    <ArrowRight size={15} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================================================
          ADMISSIONS CALL TO ACTION
      ================================================== */}

      <section className="relative isolate overflow-hidden bg-[#542080] px-5 py-16 sm:px-8 lg:py-20">
        {/* Decorative Background */}

        <div
          aria-hidden="true"
          className="absolute -right-32 -top-32 -z-10 h-96 w-96 rounded-full bg-white/5"
        />

        <div
          aria-hidden="true"
          className="absolute -bottom-40 -left-24 -z-10 h-96 w-96 rounded-full bg-[#101A44]/20"
        />

        <div className="mx-auto max-w-4xl text-center">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10 text-[#F5BE20]">
            <GraduationCap size={34} />
          </div>

          <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#F5BE20]">
            Your Child's Journey Starts Here
          </p>

          <h2 className="mb-6 text-3xl font-extrabold text-white sm:text-4xl lg:text-5xl">
            Aspire. Actualize. Inspire.
          </h2>

          <p className="mx-auto mb-9 max-w-2xl text-sm leading-8 text-white/80 sm:text-base">
            Discover how Innovar International School can support your child's
            academic journey, personal development and aspirations for the
            future.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/apply"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#F5BE20] px-7 py-3.5 text-sm font-extrabold text-[#101A44] transition-colors hover:bg-[#FFD34D]"
            >
              Apply for Admission
              <ArrowRight size={17} />
            </Link>

            <Link
              to="/admissions"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/60 px-7 py-3.5 text-sm font-bold text-white transition-colors hover:bg-white hover:text-[#542080]"
            >
              Explore Admissions
            </Link>

            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-lg px-6 py-3.5 text-sm font-bold text-white transition-colors hover:text-[#F5BE20]"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
