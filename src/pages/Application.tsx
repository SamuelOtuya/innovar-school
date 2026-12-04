import {
  useEffect,
  useState,
  type ChangeEvent,
  type FormEvent,
  type InputHTMLAttributes,
  type ReactNode,
} from "react";

import { Link, useSearchParams } from "react-router-dom";

import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  ClipboardList,
  GraduationCap,
  Info,
  Loader2,
  Mail,
  Phone,
  Send,
  ShieldCheck,
  UserRound,
  Users,
} from "lucide-react";

import PageHeader from "../components/common/PageHeader";
import { supabase } from "../services/supabase";

// --------------------------------------------------
// TYPES
// --------------------------------------------------

type Institution = "school" | "institute";

type Programme = {
  id: string;
  title: string;
  slug: string;
  institution: Institution;
  intake: string[];
  ages?: string;
  levels?: string[];
  aliases?: string[];
};

type ApplicationForm = {
  full_name: string;
  date_of_birth: string;
  gender: string;
  nationality: string;
  phone: string;
  email: string;
  programme: string;
  entry_level: string;
  previous_school: string;
  previous_curriculum: string;
  qualification: string;
  preferred_intake: string;
  schooling: string;
  parent_name: string;
  relationship: string;
  message: string;
};

// --------------------------------------------------
// SCHOOL ACADEMIC PATHWAYS
// --------------------------------------------------

const schoolProgrammes: Programme[] = [
  {
    id: "school-kindergarten",
    title: "Cambridge Early Years",
    slug: "kindergarten",
    institution: "school",
    ages: "3–6 years",
    levels: [
      "Play Group (3–4 years)",
      "Kindergarten (4–5 years)",
      "Reception (5–6 years)",
    ],
    aliases: [
      "early-years",
      "cambridge-early-years",
      "Kindergarten / Early Years",
    ],
    intake: [],
  },
  {
    id: "school-primary",
    title: "Cambridge Primary",
    slug: "primary-school",
    institution: "school",
    ages: "5–12 years",
    levels: ["Year 1", "Year 2", "Year 3", "Year 4", "Year 5", "Year 6"],
    aliases: [
      "primary",
      "cambridge-primary",
      "Primary School (Years 1–6)",
      "Cambridge Primary Section iPRIMARY.",
    ],
    intake: [],
  },
  {
    id: "school-lower-secondary",
    title: "Cambridge Lower Secondary",
    slug: "lower-secondary",
    institution: "school",
    ages: "11–14 years",
    levels: ["Year 7", "Year 8", "Year 9"],
    aliases: ["cambridge-lower-secondary", "Lower Secondary (Years 7–9)"],
    intake: [],
  },
  {
    id: "school-igcse",
    title: "Cambridge Upper Secondary",
    slug: "igcse",
    institution: "school",
    ages: "14–17 years",
    levels: ["Year 10", "Year 11"],
    aliases: [
      "upper-secondary",
      "cambridge-upper-secondary",
      "IGCSE (Years 10–11)",
    ],
    intake: [],
  },
  {
    id: "school-advanced",
    title: "Cambridge Advanced",
    slug: "advanced",
    institution: "school",
    ages: "16–22 years",
    levels: ["AS Level", "A Level"],
    aliases: ["cambridge-advanced", "a-level", "as-level"],
    intake: [],
  },
];

const curriculumOptions = [
  "Cambridge International",
  "Pearson Edexcel",
  "Kenyan CBC / CBE",
  "Kenyan 8-4-4",
  "International Baccalaureate (IB)",
  "International Early Years Curriculum (IEYC)",
  "Montessori",
  "Accelerated Christian Education (ACE)",
  "Other International Curriculum",
  "Other",
  "Not Applicable",
];

// --------------------------------------------------
// INITIAL FORM
// --------------------------------------------------

const initialForm: ApplicationForm = {
  full_name: "",
  date_of_birth: "",
  gender: "",
  nationality: "",
  phone: "",
  email: "",
  programme: "",
  entry_level: "",
  previous_school: "",
  previous_curriculum: "",
  qualification: "",
  preferred_intake: "",
  schooling: "",
  parent_name: "",
  relationship: "",
  message: "",
};

const fieldClass =
  "w-full rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-sm text-[#101A44] outline-none transition focus:border-[#542080] focus:ring-2 focus:ring-purple-100 disabled:bg-slate-50 disabled:opacity-60";

// --------------------------------------------------
// HELPERS
// --------------------------------------------------

function getErrorMessage(error: unknown): string {
  if (
    error &&
    typeof error === "object" &&
    "message" in error &&
    typeof error.message === "string"
  ) {
    return error.message;
  }

  if (typeof error === "string") {
    return error;
  }

  return "An unexpected error occurred. Please try again.";
}

function matchesProgramme(programme: Programme, requested: string): boolean {
  const value = requested.trim().toLowerCase();

  return [
    programme.id,
    programme.slug,
    programme.title,
    ...(programme.aliases ?? []),
  ].some((item) => item.toLowerCase() === value);
}

// --------------------------------------------------
// MAIN COMPONENT
// --------------------------------------------------

export default function Application() {
  const [searchParams] = useSearchParams();

  const requestedProgramme = searchParams.get("programme") ?? "";

  const institution: Institution =
    searchParams.get("institution") === "institute" ? "institute" : "school";

  const isSchool = institution === "school";

  const institutionName = isSchool
    ? "Innovar International School"
    : "Innovar Institute";

  const [instituteProgrammes, setInstituteProgrammes] = useState<Programme[]>(
    [],
  );

  const [loadingProgrammes, setLoadingProgrammes] = useState(false);

  const [programmeError, setProgrammeError] = useState("");

  const [form, setForm] = useState<ApplicationForm>(initialForm);

  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [consent, setConsent] = useState(false);

  // --------------------------------------------------
  // RESET WHEN APPLICATION TYPE CHANGES
  // --------------------------------------------------

  useEffect(() => {
    setForm({ ...initialForm });
    setConsent(false);
    setSuccess(false);
    setSubmitError("");
  }, [institution]);

  // --------------------------------------------------
  // LOAD INSTITUTE PROGRAMMES ONLY WHEN REQUIRED
  // --------------------------------------------------

  useEffect(() => {
    let active = true;

    if (isSchool) {
      setLoadingProgrammes(false);
      setProgrammeError("");
      return;
    }

    async function fetchInstituteProgrammes() {
      setLoadingProgrammes(true);
      setProgrammeError("");

      try {
        const { data, error } = await supabase
          .from("programmes")
          .select("id,title,slug,institution,intake")
          .eq("institution", "institute")
          .eq("status", "published")
          .order("title", { ascending: true });

        if (error) throw error;

        if (!active) return;

        const programmes: Programme[] = (data ?? []).map((item) => ({
          id: String(item.id),
          title: item.title,
          slug: item.slug,
          institution: "institute",
          intake: Array.isArray(item.intake)
            ? item.intake.filter(
                (value): value is string => typeof value === "string",
              )
            : [],
        }));

        setInstituteProgrammes(programmes);
      } catch (error: unknown) {
        console.error("PROGRAMME LOADING ERROR:", error);

        if (active) {
          setProgrammeError(getErrorMessage(error));
        }
      } finally {
        if (active) {
          setLoadingProgrammes(false);
        }
      }
    }

    void fetchInstituteProgrammes();

    return () => {
      active = false;
    };
  }, [isSchool]);

  const availableProgrammes = isSchool ? schoolProgrammes : instituteProgrammes;

  // --------------------------------------------------
  // AUTO SELECT PROGRAMME FROM URL
  // --------------------------------------------------

  useEffect(() => {
    if (!requestedProgramme) return;

    const selected = availableProgrammes.find((item) =>
      matchesProgramme(item, requestedProgramme),
    );

    if (!selected) return;

    setForm((previous) => ({
      ...previous,
      programme: selected.title,
      entry_level: "",
      preferred_intake: "",
    }));
  }, [requestedProgramme, availableProgrammes]);

  const selectedProgramme = availableProgrammes.find(
    (item) => item.title === form.programme,
  );

  const intakeOptions = (selectedProgramme?.intake ?? []).filter(
    (value) => value.trim().length > 0,
  );

  // --------------------------------------------------
  // HANDLE INPUT
  // --------------------------------------------------

  function handleChange(
    event: ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) {
    const { name, value } = event.target;

    setSubmitError("");

    setForm((previous) => ({
      ...previous,
      [name]: value,
      ...(name === "programme"
        ? {
            entry_level: "",
            preferred_intake: "",
          }
        : {}),
    }));
  }

  // --------------------------------------------------
  // SUBMIT APPLICATION
  // --------------------------------------------------

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (saving || success) return;

    setSubmitError("");

    if (!selectedProgramme) {
      setSubmitError("Please select a valid programme.");
      return;
    }

    if (!form.full_name.trim() || !form.phone.trim()) {
      setSubmitError("Please provide the applicant's name and contact number.");
      return;
    }

    if (isSchool && !form.entry_level) {
      setSubmitError("Please select the preferred year or entry level.");
      return;
    }

    if (isSchool && form.relationship !== "Self" && !form.parent_name.trim()) {
      setSubmitError("Please provide the parent or guardian's name.");
      return;
    }

    if (!consent) {
      setSubmitError("Please confirm your consent before submitting.");
      return;
    }

    setSaving(true);

    try {
      const additionalInformation = [
        `Institution: ${institutionName}`,
        ...(isSchool
          ? [
              `Entry Level: ${form.entry_level}`,
              `Date of Birth: ${form.date_of_birth || "Not provided"}`,
              `Gender: ${form.gender || "Not provided"}`,
              `Nationality: ${form.nationality.trim() || "Not provided"}`,
              `Previous School: ${form.previous_school.trim() || "Not provided"}`,
              `Previous Curriculum: ${form.previous_curriculum || "Not provided"}`,
              `Schooling Preference: ${form.schooling || "Not specified"}`,
              `Parent / Guardian: ${
                form.relationship === "Self"
                  ? "Self-applicant"
                  : form.parent_name.trim()
              }`,
              `Relationship: ${form.relationship || "Not specified"}`,
            ]
          : []),
        "Consent to application processing: Confirmed",
        "",
        "Additional Information:",
        form.message.trim() || "None",
      ].join("\n");

      const payload = {
        full_name: form.full_name.trim(),
        phone: form.phone.trim(),
        email: form.email.trim() || null,
        programme: selectedProgramme.title,
        qualification: form.qualification.trim() || null,
        preferred_intake: form.preferred_intake.trim() || null,
        message: additionalInformation,
      };

      const { error } = await supabase.from("applications").insert(payload);

      if (error) throw error;

      setSuccess(true);
      setForm({ ...initialForm });
      setConsent(false);

      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    } catch (error: unknown) {
      console.error("APPLICATION SUBMISSION ERROR:", error);

      setSubmitError(getErrorMessage(error));
    } finally {
      setSaving(false);
    }
  }

  // --------------------------------------------------
  // RENDER
  // --------------------------------------------------

  return (
    <>
      <PageHeader
        title={isSchool ? "Application for Admission" : "Programme Application"}
        subtitle={
          isSchool
            ? "Begin your educational journey at Innovar International School."
            : "Take the next step in your professional development."
        }
      />

      <section className="bg-[#F8F9FE] px-5 py-12 sm:px-8 lg:px-16 lg:py-20">
        <div className="mx-auto max-w-7xl">
          {/* INTRODUCTION */}

          <div className="mb-10 max-w-3xl">
            <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.2em] text-[#542080]">
              Aspire. Actualize. Inspire.
            </p>

            <h1 className="text-3xl font-extrabold text-[#101A44] sm:text-4xl">
              {isSchool ? "Your Journey Starts Here" : "Apply for a Programme"}
            </h1>

            <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
              {isSchool
                ? "Thank you for considering Innovar International School. Complete the application form below and our admissions team will contact you regarding the next steps."
                : "Select your preferred programme and provide your contact and educational information to submit your application."}
            </p>
          </div>

          {/* SUCCESS STATE */}

          {success ? (
            <div className="rounded-3xl border border-green-100 bg-white p-8 text-center shadow-sm sm:p-14">
              <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-green-50 text-green-600">
                <CheckCircle2 size={42} />
              </div>

              <h2 className="text-2xl font-black text-[#101A44] sm:text-3xl">
                Application Successfully Submitted
              </h2>

              <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-slate-600">
                Thank you for applying to {institutionName}. Your application
                has been received. Our team will contact you using the
                information you provided.
              </p>

              <div className="mt-8 flex flex-wrap justify-center gap-4">
                <Link
                  to="/"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#542080] px-6 py-3.5 text-sm font-bold text-white hover:bg-[#401663]"
                >
                  Return to Homepage
                  <ArrowRight size={17} />
                </Link>

                <button
                  type="button"
                  onClick={() => {
                    setSuccess(false);
                    setSubmitError("");
                  }}
                  className="rounded-xl border border-slate-200 px-6 py-3.5 text-sm font-bold text-[#101A44] hover:bg-slate-50"
                >
                  Submit Another Application
                </button>
              </div>
            </div>
          ) : (
            <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_320px]">
              {/* APPLICATION FORM */}

              <form
                onSubmit={handleSubmit}
                className="overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm"
              >
                <div className="bg-[#101A44] px-6 py-7 sm:px-9">
                  <div className="flex items-center gap-4">
                    <div className="rounded-xl bg-white/10 p-3 text-[#F5BE20]">
                      <GraduationCap size={30} />
                    </div>

                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-[#F5BE20]">
                        Online Application
                      </p>

                      <h2 className="mt-1 text-xl font-extrabold text-white">
                        {institutionName}
                      </h2>
                    </div>
                  </div>
                </div>

                <fieldset disabled={saving} className="min-w-0">
                  {/* SECTION 1 */}

                  <FormSection
                    number="01"
                    icon={<UserRound size={22} />}
                    title={
                      isSchool ? "Learner Information" : "Applicant Information"
                    }
                    description="Provide the applicant's personal details."
                  >
                    <div className="grid gap-5 sm:grid-cols-2">
                      <Input
                        label={isSchool ? "Learner's Full Name" : "Full Name"}
                        name="full_name"
                        value={form.full_name}
                        onChange={handleChange}
                        placeholder="Enter full name"
                        maxLength={150}
                        required
                      />

                      {isSchool ? (
                        <>
                          <Input
                            label="Date of Birth"
                            name="date_of_birth"
                            type="date"
                            value={form.date_of_birth}
                            onChange={handleChange}
                            max={new Date().toISOString().split("T")[0]}
                            required
                          />

                          <SelectField
                            label="Gender"
                            name="gender"
                            value={form.gender}
                            onChange={handleChange}
                            placeholder="Select gender"
                            options={["Male", "Female", "Prefer not to say"]}
                          />

                          <Input
                            label="Nationality"
                            name="nationality"
                            value={form.nationality}
                            onChange={handleChange}
                            placeholder="Enter nationality"
                            maxLength={100}
                          />
                        </>
                      ) : (
                        <>
                          <Input
                            label="Phone Number"
                            name="phone"
                            type="tel"
                            value={form.phone}
                            onChange={handleChange}
                            placeholder="+254..."
                            autoComplete="tel"
                            maxLength={30}
                            required
                          />

                          <Input
                            label="Email Address"
                            name="email"
                            type="email"
                            value={form.email}
                            onChange={handleChange}
                            placeholder="Enter email address"
                            maxLength={254}
                          />
                        </>
                      )}
                    </div>
                  </FormSection>

                  {/* SECTION 2 */}

                  <FormSection
                    number="02"
                    icon={<BookOpen size={22} />}
                    title="Academic Information"
                    description="Select the preferred programme and provide previous educational information."
                  >
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div className="sm:col-span-2">
                        <label
                          htmlFor="application-programme"
                          className="mb-2 block text-sm font-bold text-[#101A44]"
                        >
                          {isSchool
                            ? "Academic Pathway"
                            : "Programme Applying For"}
                          <span className="ml-1 text-red-500">*</span>
                        </label>

                        <select
                          id="application-programme"
                          name="programme"
                          value={form.programme}
                          onChange={handleChange}
                          className={fieldClass}
                          disabled={loadingProgrammes}
                          required
                        >
                          <option value="">
                            {loadingProgrammes
                              ? "Loading programmes..."
                              : "Select preferred programme"}
                          </option>

                          {availableProgrammes.map((programme) => (
                            <option key={programme.id} value={programme.title}>
                              {programme.title}
                              {programme.ages ? ` (${programme.ages})` : ""}
                            </option>
                          ))}
                        </select>

                        {programmeError && (
                          <p role="alert" className="mt-2 text-xs text-red-600">
                            {programmeError}
                          </p>
                        )}

                        {!isSchool &&
                          !loadingProgrammes &&
                          !programmeError &&
                          availableProgrammes.length === 0 && (
                            <p className="mt-2 text-xs text-slate-500">
                              No published programmes are currently available.
                            </p>
                          )}
                      </div>

                      {isSchool && (
                        <>
                          {selectedProgramme?.ages && (
                            <div className="flex items-start gap-3 rounded-xl border border-purple-100 bg-purple-50 p-4 sm:col-span-2">
                              <Info
                                size={20}
                                className="mt-0.5 shrink-0 text-[#542080]"
                              />

                              <div>
                                <p className="text-sm font-bold text-[#542080]">
                                  {selectedProgramme.title}
                                  {" — "}
                                  {selectedProgramme.ages}
                                </p>

                                <p className="mt-1 text-xs leading-6 text-slate-600">
                                  Age ranges are indicative. Placement may also
                                  consider previous learning and the learner's
                                  individual circumstances.
                                </p>
                              </div>
                            </div>
                          )}

                          <SelectField
                            label="Preferred Entry Level"
                            name="entry_level"
                            value={form.entry_level}
                            onChange={handleChange}
                            placeholder={
                              selectedProgramme
                                ? "Select year or level"
                                : "Select pathway first"
                            }
                            options={selectedProgramme?.levels ?? []}
                            disabled={!selectedProgramme}
                            required
                          />

                          <SelectField
                            label="Schooling Preference"
                            name="schooling"
                            value={form.schooling}
                            onChange={handleChange}
                            placeholder="Select preference"
                            options={[
                              "Day School",
                              "Boarding School",
                              "To Be Discussed",
                            ]}
                          />

                          <Input
                            label="Previous School"
                            name="previous_school"
                            value={form.previous_school}
                            onChange={handleChange}
                            placeholder="If applicable"
                            maxLength={150}
                          />

                          <SelectField
                            label="Previous Curriculum"
                            name="previous_curriculum"
                            value={form.previous_curriculum}
                            onChange={handleChange}
                            placeholder="Select curriculum"
                            options={curriculumOptions}
                          />
                        </>
                      )}

                      <Input
                        label={
                          isSchool
                            ? "Last Completed Year / Level"
                            : "Previous Qualification"
                        }
                        name="qualification"
                        value={form.qualification}
                        onChange={handleChange}
                        placeholder={
                          isSchool
                            ? "e.g. Year 6, Grade 6, KPSEA"
                            : "Enter previous qualification"
                        }
                        maxLength={200}
                      />

                      {intakeOptions.length > 0 ? (
                        <SelectField
                          label="Preferred Intake"
                          name="preferred_intake"
                          value={form.preferred_intake}
                          onChange={handleChange}
                          placeholder="Select intake"
                          options={intakeOptions}
                        />
                      ) : (
                        <Input
                          label="Preferred Intake"
                          name="preferred_intake"
                          value={form.preferred_intake}
                          onChange={handleChange}
                          placeholder="e.g. January 2027"
                          maxLength={100}
                        />
                      )}
                    </div>

                    {isSchool && (
                      <p className="mt-5 text-xs leading-6 text-slate-500">
                        Innovar recognises prior learning. Birth documents,
                        previous school reports and relevant academic records
                        may be requested during the admissions review.
                      </p>
                    )}
                  </FormSection>

                  {/* SECTION 3 - SCHOOL CONTACT DETAILS */}

                  {isSchool && (
                    <FormSection
                      number="03"
                      icon={<Users size={22} />}
                      title="Parent / Guardian Information"
                      description="Provide the contact details of the person responsible for the application. Adult learners may apply for themselves."
                    >
                      <div className="grid gap-5 sm:grid-cols-2">
                        <SelectField
                          label="Relationship to Learner"
                          name="relationship"
                          value={form.relationship}
                          onChange={handleChange}
                          placeholder="Select relationship"
                          options={[
                            "Father",
                            "Mother",
                            "Guardian",
                            "Self",
                            "Other",
                          ]}
                          required
                        />

                        {form.relationship !== "Self" && (
                          <Input
                            label="Parent / Guardian Full Name"
                            name="parent_name"
                            value={form.parent_name}
                            onChange={handleChange}
                            placeholder="Enter full name"
                            maxLength={150}
                            required
                          />
                        )}

                        <Input
                          label="Contact Phone Number"
                          name="phone"
                          type="tel"
                          value={form.phone}
                          onChange={handleChange}
                          placeholder="+254..."
                          autoComplete="tel"
                          maxLength={30}
                          required
                        />

                        <Input
                          label="Contact Email Address"
                          name="email"
                          type="email"
                          value={form.email}
                          onChange={handleChange}
                          placeholder="Enter email address"
                          autoComplete="email"
                          maxLength={254}
                        />
                      </div>
                    </FormSection>
                  )}

                  {/* FINAL SECTION */}

                  <FormSection
                    number={isSchool ? "04" : "03"}
                    icon={<ClipboardList size={22} />}
                    title="Additional Information"
                    description="Share any other information relevant to your application."
                  >
                    <label
                      htmlFor="application-message"
                      className="mb-2 block text-sm font-bold text-[#101A44]"
                    >
                      Additional Comments
                    </label>

                    <textarea
                      id="application-message"
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      rows={5}
                      maxLength={3000}
                      placeholder="Tell us anything else you would like our admissions team to know..."
                      className={`${fieldClass} resize-y`}
                    />

                    <p className="mt-2 text-right text-xs text-slate-400">
                      {form.message.length}/3000
                    </p>

                    <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-5">
                      <label className="flex cursor-pointer items-start gap-3">
                        <input
                          type="checkbox"
                          checked={consent}
                          onChange={(event) => setConsent(event.target.checked)}
                          required
                          className="mt-1 h-4 w-4 shrink-0 accent-[#542080]"
                        />

                        <span className="text-sm leading-6 text-slate-600">
                          I confirm that the information provided is accurate
                          and consent to its processing for admission purposes.
                          I am authorised to provide the applicant's
                          information.
                        </span>
                      </label>
                    </div>

                    {submitError && (
                      <div
                        role="alert"
                        className="mt-6 rounded-xl border border-red-200 bg-red-50 p-5"
                      >
                        <p className="text-sm font-bold text-red-800">
                          Unable to Submit Application
                        </p>

                        <p className="mt-2 break-words text-sm text-red-700">
                          {submitError}
                        </p>
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={
                        saving ||
                        loadingProgrammes ||
                        availableProgrammes.length === 0
                      }
                      className="mt-6 flex w-full items-center justify-center gap-3 rounded-xl bg-[#542080] px-7 py-4 text-sm font-extrabold text-white transition hover:bg-[#401663] disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {saving ? (
                        <>
                          <Loader2 size={19} className="animate-spin" />
                          Submitting Application...
                        </>
                      ) : (
                        <>
                          <Send size={18} />
                          Submit Application
                        </>
                      )}
                    </button>

                    <p className="mt-4 flex items-center justify-center gap-2 text-center text-xs text-slate-500">
                      <ShieldCheck
                        size={16}
                        className="shrink-0 text-[#542080]"
                      />
                      Information submitted for admission purposes.
                    </p>
                  </FormSection>
                </fieldset>
              </form>

              {/* SIDEBAR */}

              <aside className="space-y-6 lg:sticky lg:top-28">
                {/* ADMISSION PROCESS */}

                <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
                  <h3 className="text-lg font-extrabold text-[#101A44]">
                    What Happens Next?
                  </h3>

                  <div className="mt-6 space-y-6">
                    <ProcessStep
                      number="1"
                      title="Submit Application"
                      description="Complete the online application form."
                    />

                    <ProcessStep
                      number="2"
                      title="Application Review"
                      description="Our team reviews the information provided."
                    />

                    <ProcessStep
                      number="3"
                      title="Admissions Contact"
                      description="We contact you to discuss the next steps."
                    />

                    <ProcessStep
                      number="4"
                      title="Admission Guidance"
                      description="Receive guidance on placement, requirements and enrolment."
                    />
                  </div>
                </div>

                {/* SCHOOL PATHWAYS */}

                {isSchool && (
                  <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
                    <div className="mb-5 flex items-center gap-3">
                      <GraduationCap size={24} className="text-[#542080]" />

                      <h3 className="font-extrabold text-[#101A44]">
                        Academic Pathways
                      </h3>
                    </div>

                    <div className="divide-y divide-slate-100">
                      {schoolProgrammes.map((programme) => (
                        <div
                          key={programme.id}
                          className="flex items-center justify-between gap-3 py-3"
                        >
                          <p className="text-xs font-bold leading-5 text-[#101A44]">
                            {programme.title.replace("Cambridge ", "")}
                          </p>

                          <span className="shrink-0 rounded-md bg-purple-50 px-2 py-1 text-[11px] font-semibold text-[#542080]">
                            {programme.ages}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* CONTACT CARD */}

                <div className="rounded-2xl bg-[#101A44] p-6 text-white">
                  <div className="mb-4 inline-flex rounded-xl bg-white/10 p-3 text-[#F5BE20]">
                    <Phone size={23} />
                  </div>

                  <h3 className="text-lg font-extrabold">Need Assistance?</h3>

                  <p className="mt-3 text-sm leading-6 text-white/75">
                    Our team is available to guide you through the application
                    process.
                  </p>

                  <div className="mt-5 space-y-4">
                    <a
                      href="tel:+254720658818"
                      className="flex items-center gap-3 text-sm font-semibold hover:text-[#F5BE20]"
                    >
                      <Phone size={16} className="shrink-0 text-[#F5BE20]" />
                      +254 720 658 818
                    </a>

                    <a
                      href="mailto:info@innovarschool.com"
                      className="flex items-center gap-3 break-all text-sm font-semibold hover:text-[#F5BE20]"
                    >
                      <Mail size={16} className="shrink-0 text-[#F5BE20]" />
                      info@innovarschool.com
                    </a>
                  </div>

                  <Link
                    to="/contact"
                    className="mt-6 flex items-center justify-center gap-2 rounded-xl bg-[#F5BE20] px-4 py-3 text-sm font-extrabold text-[#101A44] transition hover:bg-[#e5ae12]"
                  >
                    Contact Us
                    <ArrowRight size={17} />
                  </Link>
                </div>

                {isSchool && (
                  <div className="rounded-2xl border border-purple-100 bg-purple-50 p-5">
                    <CalendarDays size={23} className="mb-3 text-[#542080]" />

                    <h3 className="font-bold text-[#101A44]">
                      Visit Our School
                    </h3>

                    <p className="mt-2 text-xs leading-6 text-slate-600">
                      Discover our learning environment and discuss your child's
                      educational journey with our team.
                    </p>

                    <Link
                      to="/contact"
                      className="mt-3 inline-flex items-center gap-2 text-xs font-bold text-[#542080] hover:underline"
                    >
                      Arrange a School Visit
                      <ArrowRight size={15} />
                    </Link>
                  </div>
                )}
              </aside>
            </div>
          )}
        </div>
      </section>
    </>
  );
}

// --------------------------------------------------
// FORM SECTION COMPONENT
// --------------------------------------------------

function FormSection({
  number,
  icon,
  title,
  description,
  children,
}: {
  number: string;
  icon: ReactNode;
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <div className="border-b border-slate-100 p-6 last:border-b-0 sm:p-9">
      <div className="mb-7 flex items-start gap-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-purple-50 text-[#542080]">
          {icon}
        </div>

        <div>
          <p className="text-[10px] font-extrabold uppercase tracking-widest text-[#542080]">
            Section {number}
          </p>

          <h2 className="mt-1 text-lg font-extrabold text-[#101A44] sm:text-xl">
            {title}
          </h2>

          <p className="mt-2 text-xs leading-6 text-slate-500 sm:text-sm">
            {description}
          </p>
        </div>
      </div>

      {children}
    </div>
  );
}

// --------------------------------------------------
// REUSABLE INPUT
// --------------------------------------------------

function Input({
  label,
  name,
  required,
  ...props
}: InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  name: string;
}) {
  return (
    <div>
      <label
        htmlFor={`application-${name}`}
        className="mb-2 block text-sm font-bold text-[#101A44]"
      >
        {label}

        {required && <span className="ml-1 text-red-500">*</span>}
      </label>

      <input
        {...props}
        id={`application-${name}`}
        name={name}
        required={required}
        className={fieldClass}
      />
    </div>
  );
}

// --------------------------------------------------
// REUSABLE SELECT
// --------------------------------------------------

function SelectField({
  label,
  name,
  value,
  onChange,
  placeholder,
  options,
  required = false,
  disabled = false,
}: {
  label: string;
  name: string;
  value: string;
  onChange: (event: ChangeEvent<HTMLSelectElement>) => void;
  placeholder: string;
  options: string[];
  required?: boolean;
  disabled?: boolean;
}) {
  return (
    <div>
      <label
        htmlFor={`application-${name}`}
        className="mb-2 block text-sm font-bold text-[#101A44]"
      >
        {label}

        {required && <span className="ml-1 text-red-500">*</span>}
      </label>

      <select
        id={`application-${name}`}
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        disabled={disabled}
        className={fieldClass}
      >
        <option value="">{placeholder}</option>

        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </div>
  );
}

// --------------------------------------------------
// ADMISSION PROCESS STEP
// --------------------------------------------------

function ProcessStep({
  number,
  title,
  description,
}: {
  number: string;
  title: string;
  description: string;
}) {
  return (
    <div className="flex items-start gap-3">
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-purple-50 text-xs font-black text-[#542080]">
        {number}
      </div>

      <div>
        <h4 className="text-sm font-bold text-[#101A44]">{title}</h4>

        <p className="mt-1 text-xs leading-5 text-slate-500">{description}</p>
      </div>
    </div>
  );
}
