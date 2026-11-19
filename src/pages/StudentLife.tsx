import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Activity,
  ArrowRight,
  Award,
  Bike,
  BookOpen,
  Camera,
  CheckCircle2,
  ChevronRight,
  Drama,
  Dumbbell,
  Footprints,
  Globe2,
  HeartHandshake,
  ImageIcon,
  Lightbulb,
  Medal,
  School,
  ShieldCheck,
  Swords,
  Target,
  Trophy,
  Users,
  Waves,
  Zap,
} from "lucide-react";

import PageHeader from "../components/common/PageHeader";
import ImageGallery from "../components/common/ImageGallery";
import { supabase } from "../services/supabase";
import studentLifeImage from "../assets/images/innovar1.jpg";

type GalleryImage = {
  id: string;
  title: string;
  image_url: string;
};

const activities = [
  {
    icon: Trophy,
    title: "Sports & Recreation",
    description:
      "Explore opportunities in football, basketball, karate, swimming, athletics, skating and more.",
  },
  {
    icon: BookOpen,
    title: "Chess & Academic Clubs",
    description:
      "Activities that encourage strategic thinking, concentration, teamwork and academic curiosity.",
  },
  {
    icon: Globe2,
    title: "Global Citizenship",
    description:
      "Model United Nations and World Scholars activities encourage awareness of global issues and different perspectives.",
  },
  {
    icon: Award,
    title: "Leadership Development",
    description:
      "Scouting and the Presidential Award programme provide opportunities for responsibility, teamwork and personal growth.",
  },
  {
    icon: Lightbulb,
    title: "Innovation & Discovery",
    description:
      "Creative projects and problem-solving activities help learners explore ideas beyond their regular lessons.",
  },
  {
    icon: Drama,
    title: "Creativity & Expression",
    description:
      "Creative activities encourage imagination, self-expression and confidence.",
  },
  {
    icon: Users,
    title: "Friendship & Community",
    description:
      "Shared experiences help learners build positive relationships, cooperation and a sense of belonging.",
  },
  {
    icon: HeartHandshake,
    title: "Character Development",
    description:
      "Learning experiences encourage respect, responsibility, confidence and consideration for others.",
  },
];

type SportCategory =
  | "Team Sports"
  | "Individual & Racket Sports"
  | "Martial Arts & Fitness"
  | "Mind Sports & Recreation";

const sports: {
  name: string;
  category: SportCategory;
  description: string;
  icon: typeof Trophy;
}[] = [
  {
    name: "Football (Soccer)",
    category: "Team Sports",
    description: "Ball control, teamwork, fitness and friendly competition.",
    icon: Trophy,
  },
  {
    name: "Basketball",
    category: "Team Sports",
    description: "Passing, shooting, coordination and team strategy.",
    icon: Target,
  },
  {
    name: "Volleyball",
    category: "Team Sports",
    description: "Serving, setting, communication and cooperation.",
    icon: Activity,
  },
  {
    name: "Netball",
    category: "Team Sports",
    description: "Court movement, passing accuracy and teamwork.",
    icon: Target,
  },
  {
    name: "Rugby",
    category: "Team Sports",
    description: "Team discipline, movement and age-appropriate skills.",
    icon: Trophy,
  },
  {
    name: "Cricket",
    category: "Team Sports",
    description: "Batting, bowling, fielding and tactical awareness.",
    icon: Target,
  },
  {
    name: "Handball",
    category: "Team Sports",
    description: "Agility, quick decisions and coordinated team play.",
    icon: Activity,
  },
  {
    name: "Hockey",
    category: "Team Sports",
    description: "Stick control, positioning and team communication.",
    icon: Trophy,
  },
  {
    name: "Athletics",
    category: "Individual & Racket Sports",
    description: "Sprints, distance running, relays, jumps and throws.",
    icon: Footprints,
  },
  {
    name: "Swimming",
    category: "Individual & Racket Sports",
    description: "Water confidence, swimming technique and safety skills.",
    icon: Waves,
  },
  {
    name: "Tennis",
    category: "Individual & Racket Sports",
    description: "Racket technique, coordination and match play.",
    icon: Target,
  },
  {
    name: "Badminton",
    category: "Individual & Racket Sports",
    description: "Footwork, reflexes and racket control.",
    icon: Zap,
  },
  {
    name: "Table Tennis",
    category: "Individual & Racket Sports",
    description: "Hand-eye coordination, concentration and fast reactions.",
    icon: Target,
  },
  {
    name: "Cycling",
    category: "Individual & Racket Sports",
    description: "Balance, endurance and responsible riding habits.",
    icon: Bike,
  },
  {
    name: "Gymnastics",
    category: "Individual & Racket Sports",
    description: "Flexibility, balance, strength and body awareness.",
    icon: Activity,
  },
  {
    name: "Karate",
    category: "Martial Arts & Fitness",
    description: "Self-discipline, respect, focus and controlled technique.",
    icon: Swords,
  },
  {
    name: "Taekwondo",
    category: "Martial Arts & Fitness",
    description: "Balance, coordination, self-control and martial arts skills.",
    icon: Swords,
  },
  {
    name: "Judo",
    category: "Martial Arts & Fitness",
    description: "Respect, balance, safe movement and self-discipline.",
    icon: Medal,
  },
  {
    name: "Skating",
    category: "Martial Arts & Fitness",
    description: "Balance, confidence and movement coordination.",
    icon: Zap,
  },
  {
    name: "Fitness & Aerobics",
    category: "Martial Arts & Fitness",
    description: "Age-appropriate exercise, movement and healthy habits.",
    icon: Dumbbell,
  },
  {
    name: "Chess",
    category: "Mind Sports & Recreation",
    description: "Strategy, patience, concentration and critical thinking.",
    icon: BookOpen,
  },
  {
    name: "Scrabble",
    category: "Mind Sports & Recreation",
    description: "Vocabulary, planning and friendly intellectual competition.",
    icon: BookOpen,
  },
  {
    name: "Draughts (Checkers)",
    category: "Mind Sports & Recreation",
    description: "Logical thinking, pattern recognition and planning.",
    icon: Target,
  },
  {
    name: "Outdoor Adventure",
    category: "Mind Sports & Recreation",
    description: "Team challenges, nature activities and leadership skills.",
    icon: Footprints,
  },
];

const sportCategories: SportCategory[] = [
  "Team Sports",
  "Individual & Racket Sports",
  "Martial Arts & Fitness",
  "Mind Sports & Recreation",
];

const galleryCategories = [
  "Student Activities",
  "Campus Life",
  "Practical Training",
  "Sports",
  "Clubs",
  "School Events",
];

export default function StudentLife() {
  const [gallery, setGallery] = useState<GalleryImage[]>([]);
  const [loading, setLoading] = useState(true);
  const [galleryError, setGalleryError] = useState(false);

  useEffect(() => {
    let active = true;

    async function fetchStudentLifeGallery() {
      try {
        const { data, error } = await supabase
          .from("gallery_images")
          .select("id,title,image_url")
          .eq("status", "published")
          .in("category", galleryCategories)
          .order("created_at", { ascending: false })
          .limit(6);

        if (!active) return;
        if (error) throw error;

        setGallery(data ?? []);
        setGalleryError(false);
      } catch (error) {
        if (!active) return;

        console.error("Unable to load student life gallery:", error);
        setGalleryError(true);
      } finally {
        if (active) setLoading(false);
      }
    }

    fetchStudentLifeGallery();

    return () => {
      active = false;
    };
  }, []);

  return (
    <>
      <PageHeader
        title="Student Life"
        subtitle="Discover the experiences, friendships and opportunities that make life at Innovar International School special."
      />

      {/* INTRODUCTION */}
      <section className="bg-white px-5 py-20 sm:px-8 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
          <div className="relative">
            <div className="overflow-hidden rounded-3xl shadow-[0_20px_60px_rgba(16,26,68,0.12)]">
              <img
                src={studentLifeImage}
                alt="Innovar International School learning environment"
                className="h-[350px] w-full object-cover sm:h-[460px]"
                loading="lazy"
              />
            </div>

            <div className="absolute -bottom-6 left-5 right-5 rounded-2xl bg-[#542080] p-5 text-white shadow-xl sm:left-8 sm:right-auto sm:px-7">
              <p className="text-lg font-extrabold">
                Aspire. Actualize. Inspire.
              </p>
              <p className="mt-1 text-xs text-white/75">
                Learning beyond the classroom
              </p>
            </div>
          </div>

          <div className="pt-7 lg:pt-0">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#542080]">
              The Innovar Experience
            </p>

            <h2 className="mb-6 text-3xl font-extrabold leading-tight text-[#101A44] sm:text-4xl lg:text-5xl">
              Learn, Grow
              <span className="block text-[#542080]">& Thrive</span>
            </h2>

            <div className="mb-7 h-1 w-14 rounded-full bg-[#F5BE20]" />

            <p className="mb-5 text-sm leading-8 text-slate-600 sm:text-base">
              At Innovar International School, education extends beyond academic
              lessons. Student life includes opportunities to explore interests,
              develop talents, build friendships and strengthen essential life
              skills.
            </p>

            <p className="mb-8 text-sm leading-8 text-slate-600 sm:text-base">
              Through sports, clubs, leadership activities and creative
              experiences, learners can discover their strengths and grow in
              confidence within the school community.
            </p>

            <Link
              to="/admissions"
              className="inline-flex items-center gap-3 rounded-lg bg-[#542080] px-7 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#3C1461]"
            >
              Explore Admissions
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* STUDENT ACTIVITIES */}
      <section className="bg-[#F8F9FE] px-5 py-20 sm:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-14 max-w-3xl text-center">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#542080]">
              Beyond the Classroom
            </p>

            <h2 className="text-3xl font-extrabold text-[#101A44] sm:text-4xl lg:text-5xl">
              Explore Student
              <span className="text-[#542080]"> Activities</span>
            </h2>

            <div className="mx-auto my-5 h-1 w-14 rounded-full bg-[#F5BE20]" />

            <p className="text-sm leading-8 text-slate-600 sm:text-base">
              Discover opportunities that support physical development,
              creativity, leadership and personal growth.
            </p>
          </div>

          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {activities.map((activity) => {
              const Icon = activity.icon;

              return (
                <article
                  key={activity.title}
                  className="group rounded-2xl border border-slate-100 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg motion-reduce:transform-none"
                >
                  <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-[#F1EBFA] transition-colors group-hover:bg-[#542080]">
                    <Icon
                      size={27}
                      className="text-[#542080] transition-colors group-hover:text-white"
                    />
                  </div>

                  <h3 className="mb-3 text-lg font-extrabold text-[#101A44]">
                    {activity.title}
                  </h3>

                  <p className="text-sm leading-7 text-slate-600">
                    {activity.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SPORTS AND ATHLETICS */}
      <section id="sports" className="bg-white px-5 py-20 sm:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-14 max-w-3xl text-center">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#542080]">
              Discover Your Potential
            </p>

            <h2 className="text-3xl font-extrabold text-[#101A44] sm:text-4xl lg:text-5xl">
              Sports, Athletics
              <span className="text-[#542080]"> & Mind Games</span>
            </h2>

            <div className="mx-auto my-5 h-1 w-14 rounded-full bg-[#F5BE20]" />

            <p className="text-sm leading-8 text-slate-600 sm:text-base">
              Sport and recreation play an important role in holistic education.
              From team games and athletics to martial arts and chess, learners
              can develop discipline, confidence, resilience and teamwork.
            </p>

            <p className="mt-3 text-xs leading-6 text-slate-500">
              Activities shown represent possible sports and recreational
              opportunities. Availability may vary by age group, facilities and
              school programme.
            </p>
          </div>

          <div className="space-y-14">
            {sportCategories.map((category) => (
              <div key={category}>
                <div className="mb-7 flex items-center gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#542080] text-white">
                    <Trophy size={23} />
                  </div>

                  <div>
                    <h3 className="text-xl font-extrabold text-[#101A44] sm:text-2xl">
                      {category}
                    </h3>
                    <p className="text-sm text-slate-500">
                      Explore skills, talents and personal growth.
                    </p>
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                  {sports
                    .filter((sport) => sport.category === category)
                    .map((sport) => {
                      const Icon = sport.icon;

                      return (
                        <article
                          key={sport.name}
                          className="group relative overflow-hidden rounded-2xl border border-slate-100 bg-[#F8F9FE] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#542080]/20 hover:bg-white hover:shadow-xl motion-reduce:transform-none"
                        >
                          <div className="absolute right-0 top-0 h-20 w-20 rounded-bl-[70px] bg-[#F5BE20]/10 transition-colors group-hover:bg-[#F5BE20]/20" />

                          <div className="relative mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-[#542080] shadow-sm transition-colors group-hover:bg-[#542080] group-hover:text-white">
                            <Icon size={27} />
                          </div>

                          <h4 className="relative mb-3 text-base font-extrabold text-[#101A44]">
                            {sport.name}
                          </h4>

                          <p className="relative text-sm leading-7 text-slate-600">
                            {sport.description}
                          </p>
                        </article>
                      );
                    })}
                </div>
              </div>
            ))}
          </div>

          {/* BENEFITS OF SPORTS */}
          <div className="mt-16 rounded-3xl bg-[#101A44] p-8 text-white sm:p-12">
            <div className="grid items-center gap-10 lg:grid-cols-2">
              <div>
                <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#F5BE20]">
                  More Than Just Games
                </p>

                <h3 className="mb-5 text-2xl font-extrabold sm:text-3xl">
                  Building Champions
                  <span className="block text-[#F5BE20]">In Life</span>
                </h3>

                <p className="text-sm leading-8 text-white/75 sm:text-base">
                  Participation in sports and mind games can support healthy
                  development, encourage positive habits and help learners
                  discover talents beyond academics.
                </p>

                <Link
                  to="/contact"
                  className="mt-7 inline-flex items-center gap-2 rounded-lg bg-[#F5BE20] px-6 py-3 text-sm font-bold text-[#101A44] transition-colors hover:bg-[#FFD34D]"
                >
                  Enquire About Sports
                  <ArrowRight size={17} />
                </Link>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  {
                    title: "Physical Fitness",
                    text: "Encourages active and healthy lifestyles.",
                    icon: Activity,
                  },
                  {
                    title: "Teamwork",
                    text: "Develops cooperation and communication.",
                    icon: Users,
                  },
                  {
                    title: "Discipline",
                    text: "Builds focus, consistency and self-control.",
                    icon: ShieldCheck,
                  },
                  {
                    title: "Critical Thinking",
                    text: "Strengthens planning and problem-solving.",
                    icon: Lightbulb,
                  },
                ].map((benefit) => {
                  const Icon = benefit.icon;

                  return (
                    <div
                      key={benefit.title}
                      className="rounded-2xl border border-white/10 bg-white/10 p-5"
                    >
                      <Icon size={27} className="mb-4 text-[#F5BE20]" />

                      <h4 className="mb-2 text-sm font-bold">
                        {benefit.title}
                      </h4>

                      <p className="text-xs leading-6 text-white/70">
                        {benefit.text}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DAY AND BOARDING */}
      <section className="bg-[#F8F9FE] px-5 py-20 sm:px-8 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#542080]">
              Our School Community
            </p>

            <h2 className="mb-6 text-3xl font-extrabold text-[#101A44] sm:text-4xl">
              A Place to Learn
              <span className="text-[#542080]"> & Belong</span>
            </h2>

            <p className="mb-6 text-sm leading-8 text-slate-600 sm:text-base">
              Innovar International School provides day and boarding options,
              offering families different arrangements for their children's
              education.
            </p>

            <p className="mb-8 text-sm leading-8 text-slate-600 sm:text-base">
              Our student experience encourages learners to participate in
              school activities, develop independence and build meaningful
              relationships.
            </p>

            <Link
              to="/contact"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#542080] hover:text-[#B8860B]"
            >
              Enquire About School Life
              <ArrowRight size={17} />
            </Link>
          </div>

          <div className="rounded-3xl bg-[#101A44] p-8 text-white sm:p-10">
            <School size={38} className="mb-6 text-[#F5BE20]" />

            <h3 className="mb-6 text-2xl font-extrabold">
              The Innovar Community
            </h3>

            <div className="space-y-5">
              {[
                {
                  title: "Day School",
                  text: "A school-day learning experience with access to academic and co-curricular activities.",
                },
                {
                  title: "Boarding",
                  text: "A residential option for families seeking a boarding arrangement.",
                },
                {
                  title: "Co-curricular Activities",
                  text: "Opportunities to participate in sports, clubs and school programmes.",
                },
                {
                  title: "Personal Growth",
                  text: "Experiences that encourage independence, responsibility and teamwork.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="flex items-start gap-4 border-b border-white/10 pb-5 last:border-b-0 last:pb-0"
                >
                  <CheckCircle2
                    size={21}
                    className="mt-1 shrink-0 text-[#F5BE20]"
                  />

                  <div>
                    <h4 className="mb-1 text-sm font-bold">{item.title}</h4>

                    <p className="text-sm leading-7 text-white/70">
                      {item.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* DYNAMIC GALLERY */}
      <section className="bg-white px-5 py-20 sm:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#542080]">
              Moments at Innovar
            </p>

            <h2 className="text-3xl font-extrabold text-[#101A44] sm:text-4xl">
              Student Life Gallery
            </h2>

            <div className="mx-auto my-5 h-1 w-14 rounded-full bg-[#F5BE20]" />

            <p className="text-sm leading-8 text-slate-600">
              Explore photographs of activities, learning experiences and events
              from our school community.
            </p>
          </div>

          {loading ? (
            <div
              className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
              aria-busy="true"
              aria-label="Loading student life photographs"
            >
              {Array.from({ length: 6 }).map((_, index) => (
                <div
                  key={index}
                  className="aspect-[4/3] animate-pulse rounded-2xl bg-slate-200 motion-reduce:animate-none"
                />
              ))}
            </div>
          ) : galleryError ? (
            <div
              role="status"
              className="rounded-2xl border border-slate-100 bg-[#F8F9FE] p-12 text-center"
            >
              <ImageIcon size={38} className="mx-auto mb-4 text-[#542080]" />

              <h3 className="mb-2 text-lg font-bold text-[#101A44]">
                Gallery Temporarily Unavailable
              </h3>

              <p className="text-sm text-slate-600">
                We couldn't load the photographs right now. Please try again
                later.
              </p>
            </div>
          ) : gallery.length > 0 ? (
            <ImageGallery
              images={gallery.map((item) => ({
                src: item.image_url,
                title: item.title,
              }))}
              columns={3}
            />
          ) : (
            <div className="rounded-2xl border border-slate-100 bg-[#F8F9FE] p-12 text-center">
              <Camera size={38} className="mx-auto mb-4 text-[#542080]" />

              <h3 className="mb-2 text-lg font-bold text-[#101A44]">
                More Moments Coming Soon
              </h3>

              <p className="text-sm text-slate-600">
                Student life photographs will appear here as they are published.
              </p>
            </div>
          )}

          <div className="mt-12 text-center">
            <Link
              to="/gallery"
              className="inline-flex items-center gap-3 rounded-lg bg-[#542080] px-8 py-4 text-sm font-bold text-white transition-colors hover:bg-[#3C1461]"
            >
              View Full Gallery
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* FINAL CALL TO ACTION */}
      <section className="bg-[#542080] px-5 py-20 sm:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <ShieldCheck size={38} className="mx-auto mb-6 text-[#F5BE20]" />

          <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#F5BE20]">
            Aspire. Actualize. Inspire.
          </p>

          <h2 className="mb-6 text-3xl font-extrabold text-white sm:text-4xl">
            Discover Life at Innovar
          </h2>

          <p className="mx-auto mb-9 max-w-2xl text-sm leading-8 text-white/80 sm:text-base">
            Explore an international school experience that brings together
            academic learning, student activities and opportunities for personal
            growth.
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
              <ChevronRight size={17} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
