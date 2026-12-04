import { useEffect, useRef, useState } from "react";
import type { ChangeEvent, FormEvent, ReactNode } from "react";
import { Link } from "react-router-dom";

import {
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  GraduationCap,
  FileDown,
  LoaderCircle,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";

import PageHeader from "../components/common/PageHeader";
import { supabase } from "../services/supabase";

// ==================================================
// CONTACT INFORMATION
// ==================================================

const CONTACT = {
  phones: [
    { label: "0720 658 818", value: "+254720658818" },
    { label: "0101 400 530", value: "+254101400530" },
    { label: "0795 636 384", value: "+254795636384" },
  ],
  email: "info@innovarschool.com",
  whatsapp: "254720658818",
  location:
    "Amalemba Afya, approximately 100 metres off Kisumu–Kakamega Road, Kakamega, Kenya.",
};

const mapQuery = encodeURIComponent(
  "Innovar International School Kakamega Kenya",
);

const mapEmbedUrl = `https://www.google.com/maps?q=${mapQuery}&output=embed`;

const mapSearchUrl = `https://www.google.com/maps/search/?api=1&query=${mapQuery}`;

const whatsappUrl = `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(
  "Hello Innovar International School, I would like to enquire about your school and admissions.",
)}`;

// ==================================================
// CONTACT FORM CONFIGURATION
// ==================================================

type ContactForm = {
  full_name: string;
  email: string;
  phone: string;
  inquiry_type: string;
  message: string;
};

const initialForm: ContactForm = {
  full_name: "",
  email: "",
  phone: "",
  inquiry_type: "",
  message: "",
};

const inquiryOptions = [
  {
    value: "School Admissions",
    label: "School Admissions",
  },
  {
    value: "School Academics",
    label: "Academic Programmes",
  },
  {
    value: "School Fees",
    label: "School Fees",
  },
  {
    value: "School Day and Boarding",
    label: "Day & Boarding",
  },
  {
    value: "School General Enquiry",
    label: "School Visits & General Information",
  },
  {
    value: "Partnerships",
    label: "Partnerships",
  },
  {
    value: "Institute Courses",
    label: "Technical Training Programmes",
  },
  {
    value: "Other Inquiry",
    label: "Other Enquiries",
  },
];

const inputClass =
  "w-full rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-sm text-[#101A44] outline-none transition-colors placeholder:text-slate-400 focus:border-[#542080] focus:ring-2 focus:ring-[#542080]/10";

// ==================================================
// CONTACT PAGE
// ==================================================

export default function Contact() {
  const [form, setForm] = useState<ContactForm>(initialForm);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const mounted = useRef(true);

  useEffect(() => {
    mounted.current = true;

    return () => {
      mounted.current = false;
    };
  }, []);

  // ==================================================
  // FORM INPUT HANDLER
  // ==================================================

  function handleChange(
    event: ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setErrorMessage("");
    setSuccess(false);
  }

  // ==================================================
  // FORM SUBMISSION
  // ==================================================

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (saving) return;

    if (!form.full_name.trim() || !form.message.trim()) {
      setErrorMessage("Please complete all the required fields.");
      return;
    }

    if (!form.email.trim() && !form.phone.trim()) {
      setErrorMessage(
        "Please provide either an email address or a phone number.",
      );
      return;
    }

    if (!inquiryOptions.some((option) => option.value === form.inquiry_type)) {
      setErrorMessage("Please select a valid enquiry type.");
      return;
    }

    setSaving(true);
    setSuccess(false);
    setErrorMessage("");

    try {
      // Preserve the existing Supabase database structure.

      const { error } = await supabase.from("contact_messages").insert({
        full_name: form.full_name.trim(),
        email: form.email.trim() || null,
        phone: form.phone.trim() || null,
        inquiry_type: form.inquiry_type,
        message: form.message.trim(),
      });

      if (error) throw error;

      if (!mounted.current) return;

      setSuccess(true);
      setForm(initialForm);
    } catch (error) {
      console.error("Contact form submission failed:", error);

      if (!mounted.current) return;

      setErrorMessage(
        "We couldn't submit your message right now. Please try again or contact us directly.",
      );
    } finally {
      if (mounted.current) {
        setSaving(false);
      }
    }
  }

  return (
    <>
      <PageHeader
        title="Contact Us"
        subtitle="Connect with Innovar International School. We are here to help you with admissions, academic programmes and your child's educational journey."
      />

      {/* ==================================================
          CONTACT INFORMATION
      ================================================== */}

      <section className="bg-white px-5 py-16 sm:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          {/* Section Heading */}

          <div className="mx-auto mb-12 max-w-3xl text-center">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#542080]">
              Get in Touch
            </p>

            <h2 className="text-3xl font-extrabold text-[#101A44] sm:text-4xl">
              We'd Love to Hear
              <span className="text-[#542080]"> From You</span>
            </h2>

            <div className="mx-auto my-5 h-1 w-14 rounded-full bg-[#F5BE20]" />

            <p className="text-sm leading-8 text-slate-600 sm:text-base">
              Whether you are exploring school admissions, planning a campus
              visit or seeking more information about our academic programmes,
              our team is here to assist you.
            </p>
          </div>

          {/* Contact Cards */}

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {/* PHONE */}

            <ContactCard icon={<Phone size={27} />} title="Call Us">
              <div className="space-y-3">
                {CONTACT.phones.map((phone) => (
                  <a
                    key={phone.value}
                    href={`tel:${phone.value}`}
                    className="block text-sm font-semibold text-slate-600 transition-colors hover:text-[#542080]"
                  >
                    {phone.label}
                  </a>
                ))}
              </div>

              <p className="mt-4 text-xs leading-6 text-slate-500">
                Admissions and general school enquiries.
              </p>
            </ContactCard>

            {/* EMAIL */}

            <ContactCard icon={<Mail size={27} />} title="Email Us">
              <a
                href={`mailto:${CONTACT.email}`}
                className="break-all text-sm font-semibold text-slate-600 transition-colors hover:text-[#542080]"
              >
                {CONTACT.email}
              </a>

              <p className="mt-4 text-xs leading-6 text-slate-500">
                Send us your questions and requests for additional school
                information.
              </p>
            </ContactCard>

            {/* WHATSAPP */}

            <ContactCard icon={<MessageCircle size={27} />} title="WhatsApp">
              <p className="mb-5 text-sm leading-7 text-slate-600">
                Have a question? Connect with our team directly through
                WhatsApp.
              </p>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-emerald-50 px-4 py-2.5 text-xs font-bold text-emerald-700 transition-colors hover:bg-emerald-100"
              >
                <MessageCircle size={16} />
                Chat With Us
                <ExternalLink size={13} />
              </a>
            </ContactCard>

            {/* SCHOOL LOCATION */}

            <ContactCard icon={<MapPin size={27} />} title="Visit Our School">
              <p className="text-sm leading-7 text-slate-600">
                {CONTACT.location}
              </p>

              <a
                href={mapSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-[#542080] transition-colors hover:text-[#B8860B]"
              >
                Get Directions
                <ExternalLink size={15} />
              </a>
            </ContactCard>
          </div>
        </div>
      </section>

      {/* ==================================================
          CONTACT FORM AND SCHOOL LOCATION
      ================================================== */}

      <section className="bg-[#F8F9FE] px-5 py-16 sm:px-8 lg:py-20">
        <div className="mx-auto grid max-w-7xl items-start gap-9 lg:grid-cols-[1.1fr_0.9fr]">
          {/* ==========================================
              CONTACT FORM
          ========================================== */}

          <div className="rounded-2xl border border-slate-100 bg-white p-7 shadow-sm sm:p-10">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#542080]">
              Send Us a Message
            </p>

            <h2 className="mb-4 text-3xl font-extrabold text-[#101A44]">
              Make an Enquiry
            </h2>

            <div className="mb-6 h-1 w-14 rounded-full bg-[#F5BE20]" />

            <p className="mb-8 text-sm leading-7 text-slate-600">
              Complete the form below and our team will get back to you
              regarding your enquiry.
            </p>

            {/* Success Message */}

            {success && (
              <div
                role="status"
                className="mb-6 flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-5"
              >
                <CheckCircle2
                  size={23}
                  className="mt-0.5 shrink-0 text-emerald-600"
                />

                <div>
                  <h3 className="font-bold text-emerald-800">
                    Message Submitted Successfully
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-emerald-700">
                    Thank you for contacting Innovar. Your enquiry has been
                    received and is awaiting review by our team.
                  </p>
                </div>
              </div>
            )}

            {/* Error Message */}

            {errorMessage && (
              <div
                role="alert"
                className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm leading-6 text-red-700"
              >
                {errorMessage}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Full Name */}

              <FormField label="Full Name" htmlFor="full_name" required>
                <input
                  id="full_name"
                  name="full_name"
                  type="text"
                  value={form.full_name}
                  onChange={handleChange}
                  className={inputClass}
                  placeholder="Enter your full name"
                  autoComplete="name"
                  maxLength={150}
                  disabled={saving}
                  required
                />
              </FormField>

              {/* Email and Phone */}

              <div className="grid gap-5 sm:grid-cols-2">
                <FormField label="Email Address" htmlFor="email">
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    className={inputClass}
                    placeholder="Your email address"
                    autoComplete="email"
                    maxLength={254}
                    disabled={saving}
                  />
                </FormField>

                <FormField label="Phone Number" htmlFor="phone">
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={form.phone}
                    onChange={handleChange}
                    className={inputClass}
                    placeholder="e.g. 07XXXXXXXX"
                    autoComplete="tel"
                    maxLength={30}
                    disabled={saving}
                  />
                </FormField>
              </div>

              <p className="text-xs leading-6 text-slate-500">
                Please provide at least one contact method: email or phone
                number.
              </p>

              {/* Enquiry Type */}

              <FormField
                label="How Can We Help You?"
                htmlFor="inquiry_type"
                required
              >
                <select
                  id="inquiry_type"
                  name="inquiry_type"
                  value={form.inquiry_type}
                  onChange={handleChange}
                  className={inputClass}
                  disabled={saving}
                  required
                >
                  <option value="">Select enquiry type</option>

                  {inquiryOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </FormField>

              {/* Message */}

              <FormField label="Your Message" htmlFor="message" required>
                <textarea
                  id="message"
                  name="message"
                  rows={6}
                  value={form.message}
                  onChange={handleChange}
                  className={`${inputClass} resize-y`}
                  placeholder="Tell us how we can assist you..."
                  maxLength={5000}
                  disabled={saving}
                  required
                />

                <p className="mt-2 text-right text-xs text-slate-400">
                  {form.message.length}/5000
                </p>
              </FormField>

              {/* Submit Button */}

              <button
                type="submit"
                disabled={saving}
                className="inline-flex w-full items-center justify-center gap-3 rounded-xl bg-[#542080] px-7 py-4 text-sm font-bold text-white transition-colors hover:bg-[#3C1461] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {saving ? (
                  <>
                    <LoaderCircle size={19} className="animate-spin" />
                    Sending Message...
                  </>
                ) : (
                  <>
                    Send Message
                    <Send size={18} />
                  </>
                )}
              </button>

              <p className="text-center text-xs leading-6 text-slate-500">
                Your contact details will be used to respond to your enquiry.
              </p>
            </form>
          </div>

          {/* ==========================================
              MAP AND PARENT RESOURCES
          ========================================== */}

          <div className="flex flex-col gap-7">
            {/* SCHOOL MAP */}

            <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">
              <iframe
                title="Innovar International School location in Kakamega"
                src={mapEmbedUrl}
                className="h-[350px] w-full border-0 sm:h-[380px]"
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />

              <div className="p-7">
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F1EBFA]">
                    <MapPin size={22} className="text-[#542080]" />
                  </div>

                  <div>
                    <h3 className="mb-2 text-lg font-extrabold text-[#101A44]">
                      Innovar International School
                    </h3>

                    <p className="mb-4 text-sm leading-7 text-slate-600">
                      {CONTACT.location}
                    </p>

                    <p className="mb-5 text-sm leading-7 text-slate-600">
                      Located near the Rubis roundabout, next to the Child
                      Welfare Society of Kenya, Kakamega.
                    </p>

                    <a
                      href={mapSearchUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-bold text-[#542080] transition-colors hover:text-[#B8860B]"
                    >
                      Open in Google Maps
                      <ExternalLink size={16} />
                    </a>

                    <p className="mt-3 text-xs leading-6 text-slate-500">
                      Contact our team if you need assistance finding the
                      school.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* PARENT RESOURCES */}

            <div className="rounded-2xl bg-[#101A44] p-8 text-white sm:p-10">
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#F5BE20]">
                Helpful Information
              </p>

              <h3 className="mb-4 text-2xl font-extrabold">
                Information for Parents
              </h3>

              <p className="mb-7 text-sm leading-8 text-white/75">
                Find useful information about our curriculum, admissions process
                and school resources.
              </p>

              <div className="space-y-3">
                <QuickLink
                  to="/admissions"
                  icon={<CheckCircle2 size={23} />}
                  label="Admissions Information"
                  description="Learn about joining our school"
                />

                <QuickLink
                  to="/academics"
                  icon={<GraduationCap size={23} />}
                  label="Academic Programmes"
                  description="Explore our learning pathways"
                />

                <QuickLink
                  to="/downloads"
                  icon={<FileDown size={23} />}
                  label="Downloads & Resources"
                  description="Access useful school documents"
                />
              </div>
            </div>

            {/* SCHOOL VISIT CARD */}

            <div className="rounded-2xl border border-purple-100 bg-white p-7 shadow-sm sm:p-8">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#F1EBFA]">
                <GraduationCap size={25} className="text-[#542080]" />
              </div>

              <h3 className="mb-3 text-xl font-extrabold text-[#101A44]">
                Plan a School Visit
              </h3>

              <p className="mb-6 text-sm leading-7 text-slate-600">
                We welcome prospective parents and families to visit our school,
                meet our team and learn more about the Innovar learning
                experience.
              </p>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#542080] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#3C1461]"
              >
                Arrange a Visit
                <ArrowRight size={16} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ==================================================
          ADMISSIONS CALL TO ACTION
      ================================================== */}

      <section className="bg-[#542080] px-5 py-16 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-7 md:flex-row md:items-center">
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-[#F5BE20]">
              Aspire. Actualize. Inspire.
            </p>

            <h2 className="text-2xl font-extrabold text-white sm:text-3xl">
              Your Child's Future Starts Here
            </h2>

            <p className="mt-3 max-w-2xl text-sm leading-7 text-white/80">
              Take the next step towards an inspiring international education.
              Discover how Innovar International School can support your child's
              learning journey.
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap gap-3">
            <Link
              to="/admissions"
              className="inline-flex items-center justify-center rounded-lg border border-white/50 px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-white hover:text-[#542080]"
            >
              Learn More
            </Link>

            <Link
              to="/apply"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#F5BE20] px-7 py-3.5 text-sm font-bold text-[#092C80] transition-colors hover:bg-[#FFD34D]"
            >
              Apply Now
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

// ==================================================
// REUSABLE CONTACT CARD
// ==================================================

function ContactCard({
  icon,
  title,
  children,
}: {
  icon: ReactNode;
  title: string;
  children: ReactNode;
}) {
  return (
    <article className="rounded-2xl border border-slate-100 bg-[#F8F9FE] p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg motion-reduce:transform-none">
      <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-[#F1EBFA] text-[#542080]">
        {icon}
      </div>

      <h3 className="mb-4 text-lg font-extrabold text-[#101A44]">{title}</h3>

      {children}
    </article>
  );
}

// ==================================================
// REUSABLE FORM FIELD
// ==================================================

function FormField({
  label,
  htmlFor,
  required = false,
  children,
}: {
  label: string;
  htmlFor: string;
  required?: boolean;
  children: ReactNode;
}) {
  return (
    <div>
      <label
        htmlFor={htmlFor}
        className="mb-2 block text-sm font-semibold text-[#101A44]"
      >
        {label}

        {required && <span className="ml-1 text-red-500">*</span>}
      </label>

      {children}
    </div>
  );
}

// ==================================================
// REUSABLE QUICK LINK
// ==================================================

function QuickLink({
  to,
  icon,
  label,
  description,
}: {
  to: string;
  icon: ReactNode;
  label: string;
  description?: string;
}) {
  return (
    <Link
      to={to}
      className="group flex items-center justify-between gap-4 rounded-xl border border-white/10 bg-white/5 p-4 transition-colors hover:border-white/20 hover:bg-white/10"
    >
      <div className="flex min-w-0 items-center gap-4">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-white/10 text-[#F5BE20]">
          {icon}
        </div>

        <div className="min-w-0">
          <p className="text-sm font-bold">{label}</p>

          {description && (
            <p className="mt-1 text-xs leading-5 text-white/55">
              {description}
            </p>
          )}
        </div>
      </div>

      <ArrowRight
        size={17}
        className="shrink-0 text-white/60 transition-transform group-hover:translate-x-1 group-hover:text-[#F5BE20]"
      />
    </Link>
  );
}
