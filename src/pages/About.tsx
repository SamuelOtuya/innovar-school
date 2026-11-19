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
  Laptop,
  Mail,
  Sparkles,
  Target,
  UserRound,
  Users,
} from "lucide-react";

import PageHeader from "../components/common/PageHeader";
import schoolImage from "../assets/images/about.webp";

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

const schoolHighlights = [
  "Cambridge International Education",
  "Pearson Edexcel pathways",
  "Kindergarten and Primary Education",
  "Secondary Education and IGCSE",
  "Day and Boarding Options",
];

const instituteHighlights = [
  "Information Technology",
  "Computer Programming",
  "Web Development",
  "Networking",
  "Cybersecurity",
];

// ==================================================
// ABOUT PAGE
// ==================================================

export default function About() {
  const [showFullProfile, setShowFullProfile] = useState(false);

  return (
    <>
      <PageHeader
        title="About Innovar"
        subtitle="Aspire. Actualize. Inspire. — Discover our approach to international education and practical skills development."
      />

      {/* ==================================================
          WHO WE ARE
      ================================================== */}

      <section className="bg-white px-5 py-20 sm:px-8 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
          {/* School Image */}
          <div className="relative">
            <div className="overflow-hidden rounded-3xl shadow-[0_20px_60px_rgba(16,26,68,0.12)]">
              <img
                src={schoolImage}
                alt="Innovar International School learning environment"
                className="h-[350px] w-full object-cover sm:h-[460px]"
                loading="lazy"
              />
            </div>

            <div className="absolute -bottom-6 left-5 rounded-2xl border border-slate-100 bg-white px-6 py-5 shadow-xl sm:left-8">
              <p className="text-2xl font-black text-[#542080]">2026</p>

              <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
                School Operations Began
              </p>
            </div>
          </div>

          {/* Introduction */}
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
              based in Kakamega, Kenya, providing international education for
              learners aged 3 to 19. Its academic pathways include Cambridge
              International Education and Pearson Edexcel.
            </p>

            <p className="mb-5 text-sm leading-8 text-slate-600 sm:text-base">
              The school began classes on 5 January 2026 through a homeschool
              arrangement before relocating to its new campus along the
              Kisumu–Kakamega highway on 5 May 2026.
            </p>

            <p className="mb-8 text-sm leading-8 text-slate-600 sm:text-base">
              Alongside Innovar International School, Innovar Institute provides
              practical technical and digital skills training for learners
              interested in technology and career-focused education.
            </p>

            <Link
              to="/contact"
              className="inline-flex items-center gap-3 rounded-lg bg-[#542080] px-7 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#3C1461]"
            >
              Get in Touch
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* ==================================================
          MESSAGE FROM HEAD OF SCHOOL
      ================================================== */}

      <section className="bg-[#F8F9FE] px-5 py-20 sm:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          {/* Section Heading */}
          <div className="mb-12 text-center">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#542080]">
              School Leadership
            </p>

            <h2 className="text-3xl font-extrabold text-[#101A44] sm:text-4xl">
              Message from the
              <span className="text-[#542080]"> Head of School</span>
            </h2>

            <div className="mx-auto mt-5 h-1 w-16 rounded-full bg-[#F5BE20]" />

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-600">
              A warm welcome to Innovar International School from our Head of
              School.
            </p>
          </div>

          {/* Leadership Card */}
          <div className="overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-[0_20px_60px_rgba(16,26,68,0.08)]">
            <div className="grid lg:grid-cols-[360px_1fr]">
              {/* Left - Photograph and Contact */}
              <div className="bg-[#101A44] p-7 text-center sm:p-9">
                {/* Photo Placeholder */}
                {/* Replace this with an img when the photo is ready */}
                <div className="mx-auto mb-7 flex aspect-[4/5] w-full max-w-[290px] flex-col items-center justify-center overflow-hidden rounded-2xl border-2 border-dashed border-white/30 bg-white/10">
                  <UserRound
                    size={75}
                    strokeWidth={1.2}
                    className="mb-4 text-white/50"
                  />

                  <p className="text-sm font-semibold text-white/80">
                    Head of School
                  </p>

                  <p className="mt-2 text-xs text-white/50">
                    Official photograph coming soon
                  </p>
                </div>

                <h3 className="text-2xl font-extrabold text-white">
                  Mr. Mathews Swaka
                </h3>

                <p className="mt-2 text-sm font-semibold text-[#F5BE20]">
                  Head of School
                </p>

                <p className="mt-1 text-xs text-white/60">
                  Innovar International School
                </p>

                <div className="mx-auto my-6 h-px w-20 bg-white/20" />

                <a
                  href="mailto:headofschool@innovarschool.com"
                  className="inline-flex max-w-full items-center justify-center gap-2 break-all text-xs font-medium text-white/85 transition hover:text-[#F5BE20] sm:text-sm"
                >
                  <Mail size={17} className="shrink-0 text-[#F5BE20]" />
                  headofschool@innovarschool.com
                </a>
              </div>

              {/* Right - Welcome Message */}
              <div className="p-7 sm:p-10 lg:p-12">
                <div
                  aria-hidden="true"
                  className="mb-4 font-serif text-7xl leading-none text-[#F5BE20]"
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

                {/* Expandable Profile */}
                <div
                  id="head-of-school-profile"
                  hidden={!showFullProfile}
                  className="mt-6"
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

                  {/* Qualifications */}
                  <div className="mt-8 rounded-2xl border border-purple-100 bg-[#F8F5FC] p-6">
                    <h4 className="mb-5 text-lg font-extrabold text-[#101A44]">
                      Academic & Professional Profile
                    </h4>

                    <ul className="space-y-3 text-sm leading-7 text-slate-700">
                      {[
                        {
                          title: "BSc. Information Technology",
                          detail:
                            "Jomo Kenyatta University of Agriculture and Technology (JKUAT)",
                        },
                        {
                          title: "PGED",
                          detail: "KSTVET",
                        },
                        {
                          title: "DELF / DALF",
                          detail: "French Language Qualifications",
                        },
                        {
                          title: "Instituto Cervantes",
                          detail: "",
                        },
                        {
                          title: "Diploma in Theology",
                          detail: "TWBS, USA",
                        },
                      ].map((qualification) => (
                        <li
                          key={qualification.title}
                          className="flex items-start gap-3"
                        >
                          <span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-[#F5BE20]" />

                          <span>
                            <strong>{qualification.title}</strong>

                            {qualification.detail && (
                              <>
                                {" — "}
                                {qualification.detail}
                              </>
                            )}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Expand / Collapse */}
                <button
                  type="button"
                  onClick={() => setShowFullProfile((previous) => !previous)}
                  aria-expanded={showFullProfile}
                  aria-controls="head-of-school-profile"
                  className="mt-8 inline-flex items-center gap-3 rounded-xl bg-[#542080] px-7 py-3.5 text-sm font-bold text-white transition hover:bg-[#401663] focus:outline-none focus:ring-4 focus:ring-purple-200"
                >
                  {showFullProfile ? (
                    <>
                      Show Less
                      <ChevronUp size={18} />
                    </>
                  ) : (
                    <>
                      Read Full Message & Profile
                      <ChevronDown size={18} />
                    </>
                  )}
                </button>

                {/* Signature */}
                <div className="mt-9 border-t border-slate-100 pt-6">
                  <p className="font-semibold text-[#101A44]">
                    Mr. Mathews Swaka
                  </p>

                  <p className="mt-1 text-sm text-slate-500">Head of School</p>

                  <p className="text-sm text-[#542080]">
                    Innovar International School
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

      <section className="bg-white px-5 py-20 sm:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#542080]">
              Our Purpose
            </p>

            <h2 className="text-3xl font-extrabold text-[#101A44] sm:text-4xl">
              Our Mission & Vision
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
          EDUCATIONAL PATHWAYS
      ================================================== */}

      <section className="bg-white px-5 py-20 sm:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-14 max-w-3xl text-center">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#542080]">
              Our Educational Approach
            </p>

            <h2 className="text-3xl font-extrabold text-[#101A44] sm:text-4xl lg:text-5xl">
              Discover Our
              <span className="text-[#542080]"> Learning Pathways</span>
            </h2>

            <div className="mx-auto my-5 h-1 w-14 rounded-full bg-[#F5BE20]" />

            <p className="text-sm leading-8 text-slate-600 sm:text-base">
              Innovar brings together international academic education and
              practical skills training through two neighbouring institutions.
              Innovar International School and Innovar Institute operate from
              separate compounds, each providing a learning environment suited
              to its educational programmes.
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-2">
            {/* International School */}
            <article className="overflow-hidden rounded-2xl border border-slate-100 bg-[#F8F9FE]">
              <div className="bg-[#092C80] p-8 text-white">
                <GraduationCap size={36} className="mb-5 text-[#F5BE20]" />

                <h3 className="mb-3 text-2xl font-extrabold">
                  Innovar International School
                </h3>

                <p className="text-sm leading-7 text-white/75">
                  International academic pathways designed to support learning
                  from the early years through secondary education.
                </p>
              </div>

              <div className="p-8">
                <ul className="mb-8 space-y-4">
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

                <Link
                  to="/academics"
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#542080] hover:text-[#B8860B]"
                >
                  Explore Academics
                  <ArrowRight size={17} />
                </Link>
              </div>
            </article>

            {/* Institute */}
            <article className="overflow-hidden rounded-2xl border border-slate-100 bg-[#F8F9FE]">
              <div className="bg-[#542080] p-8 text-white">
                <Laptop size={36} className="mb-5 text-[#F5BE20]" />

                <h3 className="mb-3 text-2xl font-extrabold">
                  Innovar Institute
                </h3>

                <p className="text-sm leading-7 text-white/75">
                  Practical technical and digital skills training for learners
                  seeking to build knowledge and career-focused abilities.
                </p>
              </div>

              <div className="p-8">
                <ul className="mb-8 space-y-4">
                  {instituteHighlights.map((item) => (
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

                <Link
                  to="/courses"
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#542080] hover:text-[#B8860B]"
                >
                  Explore Institute Programmes
                  <ArrowRight size={17} />
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* ==================================================
          CORE VALUES
      ================================================== */}

      <section className="bg-[#F8F9FE] px-5 py-20 sm:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 text-center">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#542080]">
              Our Core Values
            </p>

            <h2 className="text-3xl font-extrabold text-[#101A44] sm:text-4xl">
              What Guides Us
            </h2>

            <div className="mx-auto mt-5 h-1 w-14 rounded-full bg-[#F5BE20]" />
          </div>

          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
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

      <section className="bg-white px-5 py-20 sm:px-8 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#542080]">
              Beyond the Classroom
            </p>

            <h2 className="mb-6 text-3xl font-extrabold text-[#101A44] sm:text-4xl">
              Learning, Growth
              <span className="text-[#542080]"> & Discovery</span>
            </h2>

            <p className="mb-7 text-sm leading-8 text-slate-600 sm:text-base">
              Student development at Innovar extends beyond academic subjects.
              Learners can explore activities such as scouting, chess, sports,
              karate, skating, Model United Nations and the World Scholars
              programme.
            </p>

            <Link
              to="/student-life"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#542080] hover:text-[#B8860B]"
            >
              Discover Student Life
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
          LOCATION
      ================================================== */}

      {/* LOCATION */}
      <section className="bg-[#F8F9FE] px-5 py-20 sm:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#542080]">
              Find Us
            </p>

            <h2 className="text-3xl font-extrabold text-[#101A44] sm:text-4xl">
              Visit Innovar
            </h2>

            <div className="mx-auto my-5 h-1 w-14 rounded-full bg-[#F5BE20]" />

            <p className="text-sm leading-8 text-slate-600">
              Our two institutions are conveniently located next to each other
              in Amalemba Afya, Kakamega, Kenya. Each occupies its own separate
              compound.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {/* INTERNATIONAL SCHOOL */}
            <article className="flex flex-col rounded-2xl border border-slate-100 bg-white p-8 shadow-sm sm:p-10">
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-[#F1EBFA]">
                <GraduationCap size={28} className="text-[#542080]" />
              </div>

              <h3 className="mb-3 text-xl font-extrabold text-[#101A44]">
                Innovar International School
              </h3>

              <p className="mb-4 text-sm leading-7 text-slate-600">
                Amalemba Afya, off Kisumu–Kakamega Road. Approximately 100
                metres from the Rubis roundabout, next to Child Welfare Society
                of Kenya, Kakamega.
              </p>

              <p className="mb-6 text-sm leading-7 text-slate-600">
                Our dedicated school compound provides a learning environment
                for kindergarten, primary and secondary education.
              </p>

              <a
                href="https://www.google.com/maps/search/?api=1&query=Innovar%20International%20School%20Kakamega"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto inline-flex items-center gap-2 text-sm font-bold text-[#542080] hover:text-[#B8860B]"
              >
                Find the School
                <ExternalLink size={16} />
              </a>
            </article>

            {/* INNOVAR INSTITUTE */}
            <article className="flex flex-col rounded-2xl border border-slate-100 bg-white p-8 shadow-sm sm:p-10">
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-[#FFF6DA]">
                <Laptop size={28} className="text-[#B8860B]" />
              </div>

              <h3 className="mb-3 text-xl font-extrabold text-[#101A44]">
                Innovar Institute
              </h3>

              <p className="mb-4 text-sm leading-7 text-slate-600">
                Adjacent to Innovar International School, Amalemba Afya,
                Kakamega, Kenya.
              </p>

              <p className="mb-6 text-sm leading-7 text-slate-600">
                The Institute occupies a separate neighbouring compound
                dedicated to practical technical, digital and career-focused
                training.
              </p>

              <Link
                to="/courses"
                className="mt-auto inline-flex items-center gap-2 text-sm font-bold text-[#542080] hover:text-[#B8860B]"
              >
                Explore Institute Programmes
                <ArrowRight size={16} />
              </Link>
            </article>
          </div>

          <p className="mt-7 text-center text-xs text-slate-500">
            Please confirm your destination and the relevant entrance before
            travelling.
          </p>
        </div>
      </section>

      {/* ==================================================
          CALL TO ACTION
      ================================================== */}

      <section className="bg-[#542080] px-5 py-20 sm:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#F5BE20]">
            Your Journey Starts Here
          </p>

          <h2 className="mb-6 text-3xl font-extrabold text-white sm:text-4xl">
            Aspire. Actualize. Inspire.
          </h2>

          <p className="mx-auto mb-9 max-w-2xl text-sm leading-8 text-white/80 sm:text-base">
            Explore the educational opportunities available at Innovar
            International School and Innovar Institute, and take the next step
            towards your learning goals.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/admissions"
              className="inline-flex items-center gap-2 rounded-lg bg-[#F5BE20] px-7 py-3.5 text-sm font-bold text-[#092C80] transition-colors hover:bg-[#FFD34D]"
            >
              Explore Admissions
              <ArrowRight size={17} />
            </Link>

            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-lg border border-white/60 px-7 py-3.5 text-sm font-bold text-white transition-colors hover:bg-white hover:text-[#542080]"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
