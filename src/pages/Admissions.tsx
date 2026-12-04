import { useState } from "react";
import { Link } from "react-router-dom";

import {
  ArrowRight,
  Baby,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  ClipboardList,
  Download,
  FileText,
  GraduationCap,
  Mail,
  MapPin,
  MessageCircle,
  PhoneCall,
  School,
  ShieldCheck,
  Users,
} from "lucide-react";

import PageHeader from "../components/common/PageHeader";

// ==============================================
// ADMISSION PROCESS
// ==============================================

const admissionSteps = [
  {
    icon: BookOpen,
    title: "Explore Our School",
    description:
      "Discover our academic pathways, learning environment and the appropriate year group for your child.",
    link: "/academics",
    linkLabel: "Explore Academics",
  },
  {
    icon: FileText,
    title: "Submit an Application",
    description:
      "Complete our online admission form with the learner's details, academic background and parent or guardian information.",
    link: "/apply",
    linkLabel: "Apply Online",
  },
  {
    icon: MessageCircle,
    title: "Admissions Review",
    description:
      "Our admissions team will review your application and provide guidance on placement, requirements and availability.",
    link: "/contact",
    linkLabel: "Contact Admissions",
  },
  {
    icon: CheckCircle2,
    title: "Confirm Enrolment",
    description:
      "Follow the guidance provided by our admissions team to complete enrolment and prepare for your child's learning journey.",
    link: "/downloads",
    linkLabel: "View Resources",
  },
];

// ==============================================
// ACADEMIC PATHWAYS
// ==============================================

const schoolLevels = [
  {
    icon: Baby,
    name: "Early Years",
    description: "Play Group, Kindergarten and Reception",
    age: "3–6 years",
    slug: "kindergarten",
    color: "#542080",
  },
  {
    icon: BookOpen,
    name: "Primary School",
    description: "Years 1–6",
    age: "5–12 years",
    slug: "primary-school",
    color: "#092C80",
  },
  {
    icon: School,
    name: "Lower Secondary",
    description: "Years 7–9",
    age: "11–14 years",
    slug: "lower-secondary",
    color: "#542080",
  },
  {
    icon: GraduationCap,
    name: "Upper Secondary",
    description: "Years 10–11 · IGCSE",
    age: "14–17 years",
    slug: "igcse",
    color: "#092C80",
  },
  {
    icon: GraduationCap,
    name: "Advanced Level",
    description: "Cambridge International AS & A Level",
    age: "16–22 years",
    slug: "a-level",
    color: "#542080",
  },
];

// ==============================================
// APPLICATION PREPARATION
// ==============================================

const applicationItems = [
  "Learner's full name and date of birth",
  "Intended academic pathway and year group",
  "Previous school or learning background",
  "Previous curriculum, where applicable",
  "Parent or guardian contact information",
  "Preferred admission period",
  "Day or boarding preference, where applicable",
  "Any additional learning support requirements",
];

// ==============================================
// ADMISSIONS FAQs
// ==============================================

const faqs = [
  {
    question: "How do I apply to Innovar International School?",
    answer:
      "You can begin by completing our online application form. Select your child's intended academic pathway and year group, provide the required learner and parent or guardian information, and submit the application. Our admissions team will guide you through the next steps.",
    link: "/apply",
    linkLabel: "Start Your Application",
  },
  {
    question: "What age can my child join Innovar International School?",
    answer:
      "Our Early Years pathway caters for learners aged approximately 3–6 years. Other academic pathways accommodate learners at different stages of their education. Placement is guided by the learner's age, academic background and the school's admission requirements.",
    link: "/academics",
    linkLabel: "View Academic Pathways",
  },
  {
    question: "Which international academic pathways are offered?",
    answer:
      "Our academic pathways include Early Years, Primary School, Lower Secondary, Upper Secondary and Advanced Level. Innovar's international education offering includes Cambridge International Education and Pearson Edexcel pathways. Contact the school to confirm the available subjects and qualifications.",
    link: "/academics",
    linkLabel: "Explore Academics",
  },
  {
    question: "Can my child transfer from another school or curriculum?",
    answer:
      "Parents and guardians can submit an application for a learner transferring from another school or curriculum. Our admissions team will review the learner's previous educational background and provide guidance on appropriate placement.",
    link: "/apply",
    linkLabel: "Submit an Application",
  },
  {
    question: "Does Innovar offer day and boarding options?",
    answer:
      "Innovar International School offers day and boarding arrangements. Please contact our admissions team to confirm availability and arrangements for your child's intended year group.",
    link: "/contact",
    linkLabel: "Enquire About Boarding",
  },
  {
    question: "Where can I find the school fees?",
    answer:
      "School fees and payment arrangements should be confirmed with the admissions team for the learner's intended academic level. You may also visit our Downloads page to access any available published admission documents.",
    link: "/downloads",
    linkLabel: "View Available Downloads",
  },
  {
    question: "What documents are required for admission?",
    answer:
      "Admission documentation may vary depending on the learner's academic level and previous educational background. Our admissions team will advise you on the applicable documents after reviewing your enquiry or application.",
    link: "/contact",
    linkLabel: "Contact Admissions",
  },
  {
    question: "Can I visit the school before applying?",
    answer:
      "Parents and guardians are encouraged to contact the school to arrange a visit and learn more about our academic programmes, learning environment and admission arrangements.",
    link: "/contact",
    linkLabel: "Arrange a School Visit",
  },
  {
    question: "Does submitting an application guarantee admission?",
    answer:
      "Submitting an application begins the admission review process. Final admission is subject to the school's applicable requirements, availability and confirmation by the admissions team.",
    link: "/contact",
    linkLabel: "Speak to Admissions",
  },
];

// ==============================================
// MAIN COMPONENT
// ==============================================

export default function Admissions() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <>
      <PageHeader
        title="Admissions"
        subtitle="Begin your child's educational journey at Innovar International School."
      />

      {/* ====================================== */}
      {/* ADMISSIONS INTRODUCTION */}
      {/* ====================================== */}

      <section className="bg-white px-5 py-14 sm:px-8 lg:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
          <div>
            <span className="mb-5 inline-flex items-center gap-2 rounded-full bg-[#542080]/10 px-4 py-2 text-xs font-bold text-[#542080]">
              <GraduationCap size={17} />
              Welcome to Innovar
            </span>

            <h2 className="text-3xl font-extrabold leading-tight text-[#101A44] sm:text-4xl lg:text-5xl">
              Your Child's Future
              <span className="block text-[#542080]">Begins Here</span>
            </h2>

            <div className="my-6 h-1 w-16 rounded-full bg-[#F5BE20]" />

            <p className="text-sm leading-8 text-slate-600 sm:text-base">
              Choosing the right school is an important decision in every
              child's educational journey. At Innovar International School, we
              are committed to supporting learners as they develop their
              knowledge, confidence and potential.
            </p>

            <p className="mt-4 text-sm leading-8 text-slate-600 sm:text-base">
              Whether your child is beginning their education or transferring
              from another school, our admissions team is available to guide you
              through the application and enrolment process.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/apply"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#F5BE20] px-7 py-4 text-sm font-extrabold text-[#101A44] transition hover:bg-[#E5AB10]"
              >
                Apply for Admission
                <ArrowRight size={18} />
              </Link>

              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#542080]/30 px-7 py-4 text-sm font-bold text-[#542080] transition hover:bg-[#542080]/5"
              >
                <PhoneCall size={17} />
                Contact Admissions
              </Link>
            </div>
          </div>

          {/* Admission quick information */}

          <div className="relative overflow-hidden rounded-3xl bg-[#101A44] p-7 text-white shadow-xl sm:p-9">
            <div
              aria-hidden="true"
              className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#542080]/30"
            />

            <div
              aria-hidden="true"
              className="absolute -bottom-24 -left-20 h-64 w-64 rounded-full bg-white/5"
            />

            <div className="relative">
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-[#F5BE20]">
                <ClipboardList size={28} />
              </div>

              <h3 className="text-2xl font-extrabold">
                Admissions Information
              </h3>

              <p className="mt-3 text-sm leading-7 text-white/75">
                Everything you need to begin your child's admission journey.
              </p>

              <div className="mt-7 space-y-5">
                <AdmissionFact
                  icon={<GraduationCap size={21} />}
                  label="Academic Pathways"
                  value="Early Years to Advanced Level"
                />

                <AdmissionFact
                  icon={<CalendarDays size={21} />}
                  label="Applications"
                  value="Online application available"
                />

                <AdmissionFact
                  icon={<Users size={21} />}
                  label="Schooling Options"
                  value="Day and boarding, subject to availability"
                />

                <AdmissionFact
                  icon={<MapPin size={21} />}
                  label="Location"
                  value="Amalemba Afya, Kakamega, Kenya"
                />
              </div>

              <Link
                to="/downloads"
                className="mt-8 flex items-center justify-center gap-2 rounded-xl border border-white/25 px-5 py-3.5 text-sm font-bold text-white transition hover:bg-white/10"
              >
                <Download size={18} />
                Admission Resources
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================== */}
      {/* ADMISSION PROCESS */}
      {/* ====================================== */}

      <section className="bg-[#F8F9FE] px-5 py-14 sm:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Getting Started"
            title="Your Admission Journey"
            description="Follow these four steps to begin your child's educational journey at Innovar."
          />

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {admissionSteps.map((step, index) => {
              const Icon = step.icon;

              return (
                <article
                  key={step.title}
                  className="group flex flex-col rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="mb-5 flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#542080]/10 text-[#542080]">
                      <Icon size={25} />
                    </div>

                    <span className="text-4xl font-black text-[#542080]/15">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h3 className="mb-3 text-lg font-extrabold text-[#101A44]">
                    {step.title}
                  </h3>

                  <p className="mb-5 flex-1 text-sm leading-7 text-slate-600">
                    {step.description}
                  </p>

                  <Link
                    to={step.link}
                    className="inline-flex items-center gap-2 border-t border-slate-100 pt-4 text-sm font-bold text-[#542080] hover:text-[#092C80]"
                  >
                    {step.linkLabel}
                    <ArrowRight
                      size={16}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ====================================== */}
      {/* ACADEMIC ENTRY LEVELS */}
      {/* ====================================== */}

      <section className="bg-white px-5 py-14 sm:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Academic Pathways"
            title="Find the Right Starting Point"
            description="Explore the academic levels available at Innovar International School."
          />

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {schoolLevels.map((level) => {
              const Icon = level.icon;

              return (
                <article
                  key={level.slug}
                  className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 transition-all hover:border-[#542080]/40 hover:shadow-md"
                >
                  <div
                    style={{
                      backgroundColor: `${level.color}12`,
                      color: level.color,
                    }}
                    className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl"
                  >
                    <Icon size={25} />
                  </div>

                  <span className="mb-3 w-fit rounded-full bg-[#F5BE20]/15 px-3 py-1 text-xs font-bold text-[#101A44]">
                    Ages {level.age}
                  </span>

                  <h3 className="mb-2 text-base font-extrabold text-[#101A44]">
                    {level.name}
                  </h3>

                  <p className="mb-5 flex-1 text-sm leading-6 text-slate-500">
                    {level.description}
                  </p>

                  <Link
                    to={`/apply?programme=${encodeURIComponent(level.slug)}`}
                    className="inline-flex items-center justify-between gap-2 border-t border-slate-100 pt-4 text-sm font-bold text-[#542080] hover:text-[#092C80]"
                  >
                    Apply Now
                    <ArrowRight size={16} />
                  </Link>
                </article>
              );
            })}
          </div>

          <div className="mt-6 flex items-start gap-3 rounded-xl bg-[#F8F9FE] p-4">
            <ShieldCheck size={20} className="mt-0.5 shrink-0 text-[#542080]" />

            <p className="text-xs leading-6 text-slate-600 sm:text-sm">
              Age ranges are indicative. Final year-group placement is guided by
              the learner's age, educational background and the school's
              admission requirements.
            </p>
          </div>

          <div className="mt-7 text-center">
            <Link
              to="/academics"
              className="inline-flex items-center gap-2 rounded-xl border border-[#542080]/30 px-6 py-3.5 text-sm font-bold text-[#542080] transition hover:bg-[#542080]/5"
            >
              Explore All Academic Pathways
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* ====================================== */}
      {/* APPLICATION PREPARATION */}
      {/* ====================================== */}

      <section className="bg-[#F8F9FE] px-5 py-14 sm:px-8 lg:py-20">
        <div className="mx-auto grid max-w-7xl items-start gap-7 lg:grid-cols-2">
          {/* Application checklist */}

          <div className="rounded-2xl border border-slate-100 bg-white p-7 shadow-sm sm:p-9">
            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-[#542080]/10 text-[#542080]">
              <ClipboardList size={28} />
            </div>

            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#542080]">
              Be Prepared
            </p>

            <h2 className="text-2xl font-extrabold text-[#101A44] sm:text-3xl">
              Before You Apply
            </h2>

            <p className="mb-7 mt-4 text-sm leading-7 text-slate-600">
              Having the following information ready will help you complete your
              application and enable our admissions team to assist you more
              effectively.
            </p>

            <ul className="space-y-4">
              {applicationItems.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm leading-6 text-slate-600"
                >
                  <CheckCircle2
                    size={19}
                    className="mt-0.5 shrink-0 text-[#542080]"
                  />

                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-7 rounded-xl border border-[#F5BE20]/30 bg-[#F5BE20]/10 p-4">
              <p className="text-xs leading-6 text-slate-600">
                This is an application preparation checklist, not a formal list
                of mandatory admission documents. Our admissions team will
                confirm any additional requirements.
              </p>
            </div>

            <Link
              to="/apply"
              className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#542080] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#3C1461]"
            >
              Start Online Application
              <ArrowRight size={17} />
            </Link>
          </div>

          {/* Admission resources */}

          <div className="space-y-5">
            <div className="rounded-2xl bg-[#101A44] p-7 text-white sm:p-9">
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-white/10 text-[#F5BE20]">
                <Download size={27} />
              </div>

              <h3 className="text-2xl font-extrabold">
                Admission Documents & Resources
              </h3>

              <p className="mt-4 text-sm leading-7 text-white/75">
                Access available school documents, admission information and
                other useful resources through our Downloads page.
              </p>

              <Link
                to="/downloads"
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#F5BE20] px-6 py-3.5 text-sm font-extrabold text-[#101A44] transition hover:bg-[#E5AB10]"
              >
                <Download size={18} />
                View Downloads
              </Link>
            </div>

            {/* Fees and intake information */}

            <div className="rounded-2xl border border-slate-100 bg-white p-7 shadow-sm sm:p-8">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#542080]/10 text-[#542080]">
                <CalendarDays size={24} />
              </div>

              <h3 className="text-xl font-extrabold text-[#101A44]">
                Fees & Admission Availability
              </h3>

              <p className="mt-3 text-sm leading-7 text-slate-600">
                Contact our admissions team to confirm school fees, available
                places, admission periods and applicable payment arrangements
                for your child's intended academic level.
              </p>

              <Link
                to="/contact"
                className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#542080] hover:underline"
              >
                Request Admission Information
                <ArrowRight size={17} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================== */}
      {/* SCHOOL VISITS AND ADMISSIONS SUPPORT */}
      {/* ====================================== */}

      <section className="bg-white px-5 py-14 sm:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="We Are Here to Help"
            title="Speak to Our Admissions Team"
            description="We welcome parents and guardians who would like to learn more about Innovar International School."
          />

          <div className="grid gap-6 lg:grid-cols-2">
            {/* School visit */}

            <div className="rounded-2xl border border-slate-200 bg-[#F8F9FE] p-7 sm:p-9">
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-[#542080]/10 text-[#542080]">
                <MapPin size={28} />
              </div>

              <h3 className="text-2xl font-extrabold text-[#101A44]">
                Visit Our School
              </h3>

              <p className="mt-4 text-sm leading-7 text-slate-600">
                Discover our learning environment and speak to our team about
                academic pathways, admission arrangements and your child's
                educational needs.
              </p>

              <div className="mt-5 flex items-start gap-3 text-sm font-medium text-[#101A44]">
                <MapPin size={18} className="mt-0.5 shrink-0 text-[#542080]" />

                <span>Amalemba Afya, Kakamega, Kenya</span>
              </div>

              <Link
                to="/contact"
                className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#542080] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#3C1461]"
              >
                Arrange a School Visit
                <ArrowRight size={17} />
              </Link>
            </div>

            {/* Admissions support */}

            <div className="rounded-2xl bg-[#542080] p-7 text-white sm:p-9">
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-white/10 text-[#F5BE20]">
                <PhoneCall size={27} />
              </div>

              <h3 className="text-2xl font-extrabold">Need Help Applying?</h3>

              <p className="mt-4 text-sm leading-7 text-white/80">
                Our admissions team is available to assist with questions about
                applications, academic placement, school fees and enrolment
                arrangements.
              </p>

              <a
                href="mailto:info@innovarschool.com"
                className="mt-5 inline-flex items-center gap-3 break-all text-sm font-medium text-white transition hover:text-[#F5BE20]"
              >
                <Mail size={18} className="shrink-0 text-[#F5BE20]" />
                info@innovarschool.com
              </a>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#F5BE20] px-6 py-3.5 text-sm font-extrabold text-[#101A44] transition hover:bg-[#E5AB10]"
                >
                  Contact Admissions
                  <ArrowRight size={17} />
                </Link>

                <Link
                  to="/apply"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/30 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-white/10"
                >
                  Apply Online
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================== */}
      {/* ADMISSIONS FAQ */}
      {/* ====================================== */}

      <section className="bg-[#F8F9FE] px-5 py-14 sm:px-8 lg:py-20">
        <div className="mx-auto max-w-4xl">
          <SectionHeading
            eyebrow="Frequently Asked Questions"
            title="Admissions FAQs"
            description="Find answers to common questions about joining Innovar International School."
          />

          <div className="space-y-3">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index;

              return (
                <article
                  key={faq.question}
                  className={`overflow-hidden rounded-xl border bg-white transition-all ${
                    isOpen
                      ? "border-[#542080]/30 shadow-sm"
                      : "border-slate-200"
                  }`}
                >
                  <button
                    type="button"
                    id={`admission-question-${index}`}
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    aria-expanded={isOpen}
                    aria-controls={`admission-faq-${index}`}
                    className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left sm:px-6"
                  >
                    <span
                      className={`text-sm font-bold sm:text-base ${
                        isOpen ? "text-[#542080]" : "text-[#101A44]"
                      }`}
                    >
                      {faq.question}
                    </span>

                    <div
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors ${
                        isOpen
                          ? "bg-[#542080] text-white"
                          : "bg-[#542080]/10 text-[#542080]"
                      }`}
                    >
                      <ChevronDown
                        size={18}
                        className={`transition-transform duration-200 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </div>
                  </button>

                  <div
                    id={`admission-faq-${index}`}
                    role="region"
                    aria-labelledby={`admission-question-${index}`}
                    hidden={!isOpen}
                    className="border-t border-slate-100 px-5 pb-6 pt-4 sm:px-6"
                  >
                    <p className="text-sm leading-8 text-slate-600">
                      {faq.answer}
                    </p>

                    <Link
                      to={faq.link}
                      className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-[#542080] hover:underline"
                    >
                      {faq.linkLabel}
                      <ArrowRight size={16} />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="mt-8 text-center">
            <p className="text-sm text-slate-500">
              Still have questions about admissions?
            </p>

            <Link
              to="/contact"
              className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-[#542080] hover:underline"
            >
              Speak to Our Admissions Team
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* ====================================== */}
      {/* FINAL ADMISSIONS CTA */}
      {/* ====================================== */}

      <section className="relative isolate overflow-hidden bg-[#101A44] px-5 py-16 text-white sm:px-8 lg:py-20">
        <div
          aria-hidden="true"
          className="absolute -right-28 -top-28 -z-10 h-96 w-96 rounded-full bg-[#542080]/40"
        />

        <div
          aria-hidden="true"
          className="absolute -bottom-40 -left-20 -z-10 h-96 w-96 rounded-full bg-white/5"
        />

        <div className="mx-auto max-w-4xl text-center">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10 text-[#F5BE20]">
            <GraduationCap size={34} />
          </div>

          <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-[#F5BE20]">
            Aspire. Actualize. Inspire.
          </p>

          <h2 className="text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">
            Begin Your Child's Journey
            <span className="block text-[#F5BE20]">With Innovar</span>
          </h2>

          <p className="mx-auto mb-8 mt-5 max-w-2xl text-sm leading-8 text-white/75 sm:text-base">
            Take the next step towards your child's future. Complete our online
            application or contact our admissions team for personalised
            guidance.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/apply"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#F5BE20] px-8 py-4 text-sm font-extrabold text-[#101A44] transition hover:bg-[#E5AB10]"
            >
              Apply for Admission
              <ArrowRight size={18} />
            </Link>

            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/30 px-8 py-4 text-sm font-bold text-white transition hover:bg-white/10"
            >
              <MessageCircle size={18} />
              Make an Enquiry
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

// ==============================================
// REUSABLE SECTION HEADING
// ==============================================

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="mx-auto mb-10 max-w-3xl text-center">
      <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#542080]">
        {eyebrow}
      </p>

      <h2 className="text-3xl font-extrabold leading-tight text-[#101A44] sm:text-4xl">
        {title}
      </h2>

      <div className="mx-auto my-5 h-1 w-14 rounded-full bg-[#F5BE20]" />

      {description && (
        <p className="text-sm leading-7 text-slate-600 sm:text-base">
          {description}
        </p>
      )}
    </div>
  );
}

// ==============================================
// ADMISSION INFORMATION ITEM
// ==============================================

function AdmissionFact({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-4">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#F5BE20]">
        {icon}
      </div>

      <div>
        <p className="text-xs font-medium text-white/60">{label}</p>

        <p className="mt-1 text-sm font-semibold leading-6 text-white">
          {value}
        </p>
      </div>
    </div>
  );
}
