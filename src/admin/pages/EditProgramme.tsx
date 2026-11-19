import { useEffect, useState } from "react";
import type {
  ChangeEvent,
  FormEvent,
  InputHTMLAttributes,
  TextareaHTMLAttributes,
} from "react";
import { useNavigate, useParams } from "react-router-dom";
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
type PublicationStatus = "published" | "draft";

type TrainingArea = {
  id: string;
  name: string;
  slug: string;
  is_active: boolean;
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
  status: PublicationStatus;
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

function toStringArray(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value.filter((item): item is string => typeof item === "string");
}

export default function EditProgramme() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [form, setForm] = useState<ProgrammeForm>(initialForm);
  const [trainingAreas, setTrainingAreas] = useState<TrainingArea[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    let active = true;

    async function loadData() {
      if (!id) {
        setError("No programme ID was provided.");
        setLoading(false);
        return;
      }

      setLoading(true);
      setError("");

      try {
        const [programmeResult, areasResult] = await Promise.all([
          supabase.from("programmes").select("*").eq("id", id).single(),

          supabase
            .from("training_areas")
            .select("id,name,slug,is_active")
            .order("display_order", { ascending: true })
            .order("name", { ascending: true }),
        ]);

        if (programmeResult.error) {
          throw programmeResult.error;
        }

        if (areasResult.error) {
          throw areasResult.error;
        }

        if (!programmeResult.data) {
          throw new Error("Programme not found.");
        }

        if (!active) return;

        const data = programmeResult.data;

        setTrainingAreas((areasResult.data ?? []) as TrainingArea[]);

        setForm({
          institution: data.institution === "school" ? "school" : "institute",

          training_area_id: data.training_area_id ?? "",
          title: data.title ?? "",
          slug: data.slug ?? "",
          category: data.category ?? "",
          level: data.level ?? "",
          duration: data.duration ?? "",
          study_mode: data.study_mode ?? "Full Time",
          image_url: data.image_url ?? "",
          short_description: data.short_description ?? "",
          overview: data.overview ?? "",
          fees: data.fees ?? "",
          status: data.status === "published" ? "published" : "draft",
          featured: Boolean(data.featured),

          intake: Array.isArray(data.intake) ? data.intake.join(", ") : "",

          requirements: toStringArray(data.requirements),
          learning_outcomes: toStringArray(data.learning_outcomes),
          career_opportunities: toStringArray(data.career_opportunities),
        });
      } catch (err) {
        if (!active) return;

        console.error("Failed to load programme:", err);

        setError(
          err instanceof Error ? err.message : "Unable to load programme.",
        );
      } finally {
        if (active) setLoading(false);
      }
    }

    void loadData();

    return () => {
      active = false;
    };
  }, [id]);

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
    setSuccess("");
  }

  function handleTitleChange(e: ChangeEvent<HTMLInputElement>) {
    const title = e.target.value;

    // Preserve the existing slug when editing the title.
    // The slug can still be edited manually.
    setForm((prev) => ({
      ...prev,
      title,
    }));
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!id || saving) return;

    setError("");
    setSuccess("");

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
      const selectedArea = trainingAreas.find(
        (area) => area.id === form.training_area_id,
      );

      if (form.institution === "institute" && !selectedArea) {
        throw new Error("The selected training area is invalid.");
      }

      const payload = {
        institution: form.institution,

        training_area_id:
          form.institution === "institute" ? form.training_area_id : null,

        title,
        slug,

        category:
          form.institution === "institute"
            ? (selectedArea?.name ?? null)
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

        updated_at: new Date().toISOString(),
      };

      const { data, error: updateError } = await supabase
        .from("programmes")
        .update(payload)
        .eq("id", id)
        .select("id")
        .single();

      if (updateError) throw updateError;

      if (!data) {
        throw new Error(
          "Programme was not updated. Check administrator permissions.",
        );
      }

      setSuccess("Programme updated successfully.");

      navigate("/admin/programmes", {
        replace: true,
      });
    } catch (err) {
      console.error("Failed to update programme:", err);

      setError(
        err instanceof Error
          ? err.message
          : "Unable to update programme. Please try again.",
      );
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center gap-3 rounded-2xl bg-white p-12 text-[#542080] shadow-sm">
        <Loader2 size={23} className="animate-spin" />
        <span className="text-sm font-semibold">Loading programme...</span>
      </div>
    );
  }

  if (error && !form.title) {
    return (
      <div className="rounded-2xl bg-white p-8 shadow-sm">
        <div
          role="alert"
          className="mb-6 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
        >
          <AlertCircle size={20} className="shrink-0" />
          {error}
        </div>

        <button
          type="button"
          onClick={() => navigate("/admin/programmes")}
          className="inline-flex items-center gap-2 font-bold text-[#542080]"
        >
          <ArrowLeft size={18} />
          Back to Programmes
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-7">
      {/* BACK */}
      <button
        type="button"
        onClick={() => navigate("/admin/programmes")}
        className="inline-flex items-center gap-2 text-sm font-bold text-[#542080] hover:text-[#101A44]"
      >
        <ArrowLeft size={18} />
        Back to Programmes
      </button>

      {/* HEADING */}
      <div>
        <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-[#542080]">
          Innovar Administration
        </p>

        <h1 className="text-3xl font-extrabold text-[#101A44] sm:text-4xl">
          Edit Programme
        </h1>

        <p className="mt-2 text-sm text-slate-500">
          Update programme details, institution, training area, image and
          publication settings.
        </p>
      </div>

      {error && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
        >
          <AlertCircle size={20} className="shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {success && (
        <div
          role="status"
          className="rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-700"
        >
          {success}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-7">
        {/* INSTITUTION */}
        <section className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm sm:p-8">
          <h2 className="mb-2 text-xl font-extrabold text-[#101A44]">
            Institution
          </h2>

          <p className="mb-6 text-sm text-slate-500">
            Choose the institution to which this programme belongs.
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
                  School academic pathways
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
                  ICT, languages and professional courses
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
              required
            />

            <Input
              label="Slug"
              name="slug"
              value={form.slug}
              onChange={handleChange}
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
                  onChange={handleChange}
                  className={fieldClass}
                  required
                >
                  <option value="">Select Training Area</option>

                  {trainingAreas
                    .filter(
                      (area) =>
                        area.is_active || area.id === form.training_area_id,
                    )
                    .map((area) => (
                      <option key={area.id} value={area.id}>
                        {area.name}
                        {!area.is_active ? " (Inactive)" : ""}
                      </option>
                    ))}
                </select>

                <p className="mt-2 text-xs text-slate-500">
                  The selected area determines where the programme appears on
                  the Institute website.
                </p>
              </div>
            ) : (
              <Input
                label="Academic Category"
                name="category"
                value={form.category}
                onChange={handleChange}
                placeholder="e.g. Primary Education"
                required
              />
            )}

            <Input
              label="Level"
              name="level"
              value={form.level}
              onChange={handleChange}
              placeholder="e.g. A1, Certificate, Primary"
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
                {["Full Time", "Part Time", "Online", "Hybrid", "Weekend"].map(
                  (mode) => (
                    <option key={mode} value={mode}>
                      {mode}
                    </option>
                  ),
                )}

                {![
                  "Full Time",
                  "Part Time",
                  "Online",
                  "Hybrid",
                  "Weekend",
                ].includes(form.study_mode) && (
                  <option value={form.study_mode}>{form.study_mode}</option>
                )}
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
            />

            <Textarea
              label="Full Programme Overview"
              name="overview"
              value={form.overview}
              onChange={handleChange}
              rows={7}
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
        </section>

        {/* ACTIONS */}
        <div className="flex flex-wrap items-center gap-4">
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-xl bg-[#F5BE20] px-8 py-4 text-sm font-extrabold text-[#101A44] transition hover:bg-[#E5AB10] disabled:opacity-60"
          >
            {saving ? (
              <Loader2 size={19} className="animate-spin" />
            ) : (
              <Save size={19} />
            )}

            {saving ? "Updating Programme..." : "Update Programme"}
          </button>

          <button
            type="button"
            onClick={() => navigate("/admin/programmes")}
            disabled={saving}
            className="rounded-xl border border-slate-200 px-7 py-4 text-sm font-bold text-slate-600 hover:bg-slate-50 disabled:opacity-60"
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
