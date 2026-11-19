import { useEffect, useState } from "react";
import type {
  ChangeEvent,
  FormEvent,
  InputHTMLAttributes,
  TextareaHTMLAttributes,
} from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Save,
  Building2,
  GraduationCap,
  BookOpen,
  AlertCircle,
  Loader2,
} from "lucide-react";

import { supabase } from "../../services/supabase";
import DynamicListField from "../components/DynamicListField";
import ImageUploadField from "../components/ImageUploadField";

type Institution = "school" | "institute";

type TrainingArea = {
  id: string;
  name: string;
  slug: string;
};

type ProgrammeForm = {
  institution: Institution;
  training_area_id: string;
  title: string;
  slug: string;
  category: string;
  level: string;
  duration: string;
  study_mode: string;
  image_url: string;
  short_description: string;
  overview: string;
  fees: string;
  status: "published" | "draft";
  featured: boolean;
  intake: string;
  requirements: string[];
  learning_outcomes: string[];
  career_opportunities: string[];
};

const initialForm: ProgrammeForm = {
  institution: "institute",
  training_area_id: "",
  title: "",
  slug: "",
  category: "",
  level: "",
  duration: "",
  study_mode: "Full Time",
  image_url: "",
  short_description: "",
  overview: "",
  fees: "",
  status: "draft",
  featured: false,
  intake: "",
  requirements: [],
  learning_outcomes: [],
  career_opportunities: [],
};

const fieldClass =
  "w-full rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-sm text-[#101A44] outline-none transition focus:border-[#542080] focus:ring-2 focus:ring-purple-100";

const labelClass = "mb-2 block text-sm font-bold text-[#101A44]";

function generateSlug(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export default function AddProgramme() {
  const navigate = useNavigate();

  const [form, setForm] = useState<ProgrammeForm>(initialForm);
  const [trainingAreas, setTrainingAreas] = useState<TrainingArea[]>([]);
  const [loadingAreas, setLoadingAreas] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [slugEdited, setSlugEdited] = useState(false);

  useEffect(() => {
    let active = true;

    async function loadTrainingAreas() {
      setLoadingAreas(true);

      const { data, error: fetchError } = await supabase
        .from("training_areas")
        .select("id,name,slug")
        .eq("is_active", true)
        .order("display_order", { ascending: true })
        .order("name", { ascending: true });

      if (!active) return;

      if (fetchError) {
        console.error("Unable to load training areas:", fetchError);
        setError(`Unable to load training areas: ${fetchError.message}`);
      } else {
        setTrainingAreas((data ?? []) as TrainingArea[]);
      }

      setLoadingAreas(false);
    }

    void loadTrainingAreas();

    return () => {
      active = false;
    };
  }, []);

  function handleChange(
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  function handleInstitutionChange(value: Institution) {
    setForm((prev) => ({
      ...prev,
      institution: value,
      training_area_id: "",
      category: "",
    }));

    setError("");
  }

  function handleTrainingAreaChange(value: string) {
    setForm((prev) => ({
      ...prev,
      training_area_id: value,
    }));
  }

  function handleTitleChange(e: ChangeEvent<HTMLInputElement>) {
    const title = e.target.value;

    setForm((prev) => ({
      ...prev,
      title,
      slug: slugEdited ? prev.slug : generateSlug(title),
    }));
  }

  function handleSlugChange(e: ChangeEvent<HTMLInputElement>) {
    setSlugEdited(true);

    setForm((prev) => ({
      ...prev,
      slug: e.target.value,
    }));
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (saving) return;

    setError("");

    const title = form.title.trim();
    const slug = generateSlug(form.slug || title);

    if (!title || !slug) {
      setError("Programme title and slug are required.");
      return;
    }

    if (form.institution === "institute" && !form.training_area_id) {
      setError("Please select an Institute training area.");
      return;
    }

    if (form.institution === "school" && !form.category.trim()) {
      setError("Please enter the school academic category.");
      return;
    }

    setSaving(true);

    try {
      const selectedTrainingArea = trainingAreas.find(
        (area) => area.id === form.training_area_id,
      );

      const payload = {
        institution: form.institution,
        training_area_id:
          form.institution === "institute" ? form.training_area_id : null,

        title,
        slug,

        // Keep the existing category column compatible
        // with pages that still read programme.category.
        category:
          form.institution === "institute"
            ? (selectedTrainingArea?.name ?? null)
            : form.category.trim(),

        level: form.level.trim(),
        duration: form.duration.trim(),
        study_mode: form.study_mode.trim(),
        image_url: form.image_url.trim(),
        short_description: form.short_description.trim(),
        overview: form.overview.trim(),
        fees: form.fees.trim(),
        status: form.status,
        featured: form.featured,

        intake: form.intake
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean),

        requirements: form.requirements
          .map((item) => item.trim())
          .filter(Boolean),

        learning_outcomes: form.learning_outcomes
          .map((item) => item.trim())
          .filter(Boolean),

        career_opportunities: form.career_opportunities
          .map((item) => item.trim())
          .filter(Boolean),
      };

      const { data, error: insertError } = await supabase
        .from("programmes")
        .insert(payload)
        .select("id")
        .single();

      if (insertError) throw insertError;

      if (!data) {
        throw new Error("Programme could not be created.");
      }

      navigate("/admin/programmes", {
        replace: true,
      });
    } catch (err) {
      console.error("Failed to add programme:", err);

      setError(
        err instanceof Error
          ? err.message
          : "Unable to save programme. Please try again.",
      );
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-7">
      {/* BACK BUTTON */}
      <button
        type="button"
        onClick={() => navigate("/admin/programmes")}
        className="inline-flex items-center gap-2 text-sm font-bold text-[#542080] transition hover:text-[#101A44]"
      >
        <ArrowLeft size={18} />
        Back to Programmes
      </button>

      {/* PAGE HEADING */}
      <div>
        <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-[#542080]">
          Innovar Administration
        </p>

        <h1 className="text-3xl font-extrabold text-[#101A44] sm:text-4xl">
          Add Programme
        </h1>

        <p className="mt-2 text-sm text-slate-500">
          Create a new academic pathway or Institute training programme.
        </p>
      </div>

      {/* ERROR MESSAGE */}
      {error && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
        >
          <AlertCircle size={20} className="mt-0.5 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-7">
        {/* INSTITUTION */}
        <section className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm sm:p-8">
          <h2 className="mb-2 text-xl font-extrabold text-[#101A44]">
            Institution
          </h2>

          <p className="mb-6 text-sm text-slate-500">
            Choose where this programme will appear on the website.
          </p>

          <div className="grid gap-4 md:grid-cols-2">
            <button
              type="button"
              onClick={() => handleInstitutionChange("school")}
              aria-pressed={form.institution === "school"}
              className={`flex items-center gap-4 rounded-xl border-2 p-5 text-left transition ${
                form.institution === "school"
                  ? "border-[#542080] bg-[#F5F0FC]"
                  : "border-slate-200 hover:border-purple-200"
              }`}
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-purple-100 text-[#542080]">
                <GraduationCap size={25} />
              </div>

              <div>
                <p className="font-extrabold text-[#101A44]">
                  International School
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Academic pathways and school programmes
                </p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => handleInstitutionChange("institute")}
              aria-pressed={form.institution === "institute"}
              className={`flex items-center gap-4 rounded-xl border-2 p-5 text-left transition ${
                form.institution === "institute"
                  ? "border-[#542080] bg-[#F5F0FC]"
                  : "border-slate-200 hover:border-purple-200"
              }`}
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-purple-100 text-[#542080]">
                <Building2 size={25} />
              </div>

              <div>
                <p className="font-extrabold text-[#101A44]">
                  Innovar Institute
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  ICT, foreign languages and professional training
                </p>
              </div>
            </button>
          </div>
        </section>

        {/* BASIC INFORMATION */}
        <section className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm sm:p-8">
          <div className="mb-6 flex items-center gap-3">
            <BookOpen size={23} className="text-[#542080]" />

            <h2 className="text-xl font-extrabold text-[#101A44]">
              Basic Information
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <Input
              label="Programme Title"
              name="title"
              value={form.title}
              onChange={handleTitleChange}
              placeholder={
                form.institution === "school"
                  ? "e.g. Primary Education"
                  : "e.g. French Language A1"
              }
              required
            />

            <Input
              label="Slug"
              name="slug"
              value={form.slug}
              onChange={handleSlugChange}
              placeholder="programme-url-slug"
              required
            />

            {form.institution === "institute" ? (
              <div>
                <label htmlFor="training_area_id" className={labelClass}>
                  Training Area *
                </label>

                <select
                  id="training_area_id"
                  name="training_area_id"
                  value={form.training_area_id}
                  onChange={(e) => handleTrainingAreaChange(e.target.value)}
                  className={fieldClass}
                  disabled={loadingAreas || trainingAreas.length === 0}
                  required
                >
                  <option value="">
                    {loadingAreas
                      ? "Loading training areas..."
                      : "Select Training Area"}
                  </option>

                  {trainingAreas.map((area) => (
                    <option key={area.id} value={area.id}>
                      {area.name}
                    </option>
                  ))}
                </select>

                <p className="mt-2 text-xs text-slate-500">
                  Training areas are managed in Supabase.
                </p>
              </div>
            ) : (
              <Input
                label="Academic Category"
                name="category"
                value={form.category}
                onChange={handleChange}
                placeholder="e.g. Kindergarten, Primary, Lower Secondary"
                required
              />
            )}

            <Input
              label="Level"
              name="level"
              value={form.level}
              onChange={handleChange}
              placeholder={
                form.institution === "institute"
                  ? "e.g. A1, Beginner, Certificate"
                  : "e.g. Early Years, Primary, IGCSE"
              }
            />

            <Input
              label="Duration"
              name="duration"
              value={form.duration}
              onChange={handleChange}
              placeholder="e.g. 3 Months"
            />

            <div>
              <label htmlFor="study_mode" className={labelClass}>
                Study Mode
              </label>

              <select
                id="study_mode"
                name="study_mode"
                value={form.study_mode}
                onChange={handleChange}
                className={fieldClass}
              >
                <option value="Full Time">Full Time</option>
                <option value="Part Time">Part Time</option>
                <option value="Online">Online</option>
                <option value="Hybrid">Hybrid</option>
                <option value="Weekend">Weekend</option>
              </select>
            </div>

            <Input
              label="Intakes"
              name="intake"
              value={form.intake}
              onChange={handleChange}
              placeholder="January, May, September"
            />

            <Input
              label="Fees"
              name="fees"
              value={form.fees}
              onChange={handleChange}
              placeholder="e.g. KSh 15,000"
            />
          </div>
        </section>

        {/* IMAGE */}
        <section className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm sm:p-8">
          <h2 className="mb-5 text-xl font-extrabold text-[#101A44]">
            Programme Image
          </h2>

          <ImageUploadField
            value={form.image_url}
            folder="programmes"
            onChange={(url) =>
              setForm((prev) => ({
                ...prev,
                image_url: url,
              }))
            }
          />
        </section>

        {/* CONTENT */}
        <section className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm sm:p-8">
          <h2 className="mb-6 text-xl font-extrabold text-[#101A44]">
            Programme Content
          </h2>

          <div className="space-y-6">
            <Textarea
              label="Short Description"
              name="short_description"
              value={form.short_description}
              onChange={handleChange}
              rows={3}
              placeholder="A short summary displayed on programme cards."
            />

            <Textarea
              label="Full Programme Overview"
              name="overview"
              value={form.overview}
              onChange={handleChange}
              rows={7}
              placeholder="Provide a detailed description of the programme."
            />
          </div>
        </section>

        {/* DYNAMIC LISTS */}
        <div className="space-y-6">
          <DynamicListField
            title="Entry Requirements"
            items={form.requirements}
            onChange={(items) =>
              setForm((prev) => ({
                ...prev,
                requirements: items,
              }))
            }
          />

          <DynamicListField
            title="Learning Outcomes"
            items={form.learning_outcomes}
            onChange={(items) =>
              setForm((prev) => ({
                ...prev,
                learning_outcomes: items,
              }))
            }
          />

          <DynamicListField
            title="Career Opportunities"
            items={form.career_opportunities}
            onChange={(items) =>
              setForm((prev) => ({
                ...prev,
                career_opportunities: items,
              }))
            }
          />
        </div>

        {/* PUBLISHING */}
        <section className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm sm:p-8">
          <h2 className="mb-6 text-xl font-extrabold text-[#101A44]">
            Publishing Settings
          </h2>

          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <label htmlFor="status" className={labelClass}>
                Publication Status
              </label>

              <select
                id="status"
                name="status"
                value={form.status}
                onChange={handleChange}
                className={fieldClass}
              >
                <option value="draft">Draft</option>
                <option value="published">Published</option>
              </select>
            </div>

            <div className="flex items-center gap-3 md:pt-8">
              <input
                id="featured"
                type="checkbox"
                checked={form.featured}
                onChange={(e) =>
                  setForm((prev) => ({
                    ...prev,
                    featured: e.target.checked,
                  }))
                }
                className="h-5 w-5 accent-[#542080]"
              />

              <label
                htmlFor="featured"
                className="text-sm font-bold text-[#101A44]"
              >
                Mark as Featured
              </label>
            </div>
          </div>

          <p className="mt-4 text-xs leading-6 text-slate-500">
            Published programmes can appear on the public website. Featured
            programmes may also appear in highlighted programme sections.
          </p>
        </section>

        {/* SUBMIT */}
        <div className="flex flex-wrap items-center gap-4">
          <button
            type="submit"
            disabled={
              saving ||
              (form.institution === "institute" &&
                (loadingAreas || trainingAreas.length === 0))
            }
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#F5BE20] px-8 py-4 text-sm font-extrabold text-[#101A44] transition hover:bg-[#E5AB10] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {saving ? (
              <Loader2 size={19} className="animate-spin" />
            ) : (
              <Save size={19} />
            )}

            {saving ? "Saving Programme..." : "Save Programme"}
          </button>

          <button
            type="button"
            onClick={() => navigate("/admin/programmes")}
            disabled={saving}
            className="rounded-xl border border-slate-200 px-7 py-4 text-sm font-bold text-slate-600 transition hover:bg-slate-50 disabled:opacity-60"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

function Input({
  label,
  ...props
}: InputHTMLAttributes<HTMLInputElement> & {
  label: string;
}) {
  return (
    <div>
      <label htmlFor={props.name} className={labelClass}>
        {label}
      </label>

      <input {...props} id={props.name} className={fieldClass} />
    </div>
  );
}

function Textarea({
  label,
  ...props
}: TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label: string;
}) {
  return (
    <div>
      <label htmlFor={props.name} className={labelClass}>
        {label}
      </label>

      <textarea {...props} id={props.name} className={fieldClass} />
    </div>
  );
}
