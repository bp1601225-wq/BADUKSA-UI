
import { Link } from "react-router-dom";
import {
  ArrowRight,
  FileText,
  Users,
  GraduationCap,
  ClipboardList,
  CalendarDays,
  Database,
  Droplets,
  Sparkles,
  User2,
    Wallet,
  ShieldCheck,
  ArrowUpRight,
  UserCheck,
  BookOpenCheck,
} from "lucide-react";
import MotionSection from "../../utils/MotionSections";

const modules = [
  {
    icon: GraduationCap,
    title: "Admissions",
    description: "Manage applications, admission reviews, approvals, and enrolment.",
  },
  {
    icon: Users,
    title: "Student Management",
    description: "Access student profiles, class assignments, and academic records.",
  },
  {
    icon: Users,
    title: "Staff Management",
    description: "Organise staff profiles, employment details, and responsibilities.",
  },
  {
    icon: ClipboardList,
    title: "Academic Management",
    description: "Manage classes, subjects, and academic information.",
  },
  {
    icon: CalendarDays,
    title: "School Activities",
    description: "Keep track of school schedules, activities, and events.",
  },
  {
    icon: Database,
    title: "Reports and Records",
    description: "Access important school records and administrative reports.",
  },
];

function Benefits() {
  return (
    <div>
      {/* INTRO */}
      <section className="bg-[#171717]">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-6 py-16 md:grid-cols-2 md:px-8 md:py-20">
          <MotionSection className="max-w-xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-amber-500">
              Why BADUKSA?
            </p>

            <h1 className="mt-3 text-3xl font-black leading-tight text-white sm:text-4xl">
              Tired of paperwork and endless school visits?
            </h1>

            <p className="mt-4 text-sm leading-7 text-white/60">
              Searching for records, checking student information, and
              handling daily school tasks shouldn't require constant
              physical visits. BADUKSA brings essential school operations
              together in one centralised platform.
            </p>
          </MotionSection>

          {/* PAPERWORK ILLUSTRATION */}
          <MotionSection delay={0.1}>
            <div className="relative mx-auto flex h-64 max-w-sm items-center justify-center">

              {/* LEFT PAPERS */}
              <div className="absolute bottom-9 left-3 rotate-[-12deg] space-y-1">
                <div className="h-12 w-20 rounded border border-slate-200 bg-white p-2 shadow-lg">
                  <div className="h-1 w-10 rounded bg-slate-300" />
                  <div className="mt-2 h-1 w-14 rounded bg-slate-300" />
                </div>
                <div className="h-12 w-20 rounded border border-slate-200 bg-slate-100 p-2 shadow-lg">
                  <div className="h-1 w-12 rounded bg-slate-300" />
                  <div className="mt-2 h-1 w-10 rounded bg-slate-300" />
                </div>
              </div>

              {/* RIGHT PAPERS */}
              <div className="absolute bottom-9 right-3 rotate-[12deg] space-y-1">
                <div className="h-12 w-20 rounded border border-slate-200 bg-white p-2 shadow-lg">
                  <div className="h-1 w-10 rounded bg-slate-300" />
                  <div className="mt-2 h-1 w-14 rounded bg-slate-300" />
                </div>
                <div className="h-12 w-20 rounded border border-slate-200 bg-slate-100 p-2 shadow-lg">
                  <div className="h-1 w-12 rounded bg-slate-300" />
                  <div className="mt-2 h-1 w-10 rounded bg-slate-300" />
                </div>
              </div>

              {/* ADMIN */}
              <div className="relative z-10 flex h-36 w-36 animate-[bounce_2s_infinite] items-center justify-center rounded-full border border-amber-500/20 bg-amber-500/10">
                <Users size={76} strokeWidth={1.3} className="text-amber-500" />

                <Droplets
                  size={23}
                  className="absolute -right-1 top-5 animate-pulse text-sky-400"
                />

                <Droplets
                  size={17}
                  className="absolute -left-2 top-10 animate-pulse text-sky-400"
                />

                <span className="absolute -right-10 top-0 rounded-full bg-amber-600 px-3 py-1 text-[10px] font-bold text-black">
                  Oh no!
                </span>
              </div>

              <span className="absolute bottom-0 rounded-full bg-white/10 px-4 py-2 text-[11px] font-semibold text-white/70">
                Too much paperwork!
              </span>
            </div>
          </MotionSection>
        </div>
      </section>




{/* Parent Convenience */}
<section className="mx-auto max-w-7xl px-6 py-24 md:px-8 md:py-28 border-l-5 rounded-lg mt-5 border-emerald-600 border-r-5">
  <div className="grid gap-12 md:grid-cols-[0.9fr_1.1fr] md:items-end">

    <MotionSection>
      <div className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-emerald-700/15 bg-emerald-50 px-4 py-2">

        <Users size={15} className="text-emerald-700" />

        <span className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-emerald-800">
          Parent Convenience
        </span>

        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-600" />
        </span>
      </div>

      <h2 className="mt-5 text-3xl font-black leading-tight tracking-tight sm:text-4xl md:text-5xl">
        Stay Connected.
        <span className="flex items-center gap-2 text-emerald-700">
          From Anywhere.
          <BookOpenCheck size={42} className="shrink-0" />
        </span>
      </h2>
    </MotionSection>

    <MotionSection delay={0.1}>
      <p className="max-w-2xl text-base leading-8 text-slate-600">
        Parents no longer have to make frequent trips to school just to
        enquire about their children's progress. With BADUKSA, they can
        conveniently access academic reports, attendance records,
        examination results and important school updates online, keeping
        them informed and involved in their children's education from anywhere.
      </p>

      <Link
        to="/"
        className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-emerald-700 transition-colors hover:text-emerald-900"
      >
        Explore Digital School Management
        <ArrowRight size={16} />
      </Link>
    </MotionSection>

  </div>
</section>

<hr className="mx-auto my-8 h-px max-w-7xl border-0 bg-gradient-to-r from-transparent via-blue-500/50 to-transparent" />





{/* THE BADUKSA DIFFERENCE */}
<section className=" px-6 py-20 md:px-8 md:py-28">
  <div className="mx-auto max-w-7xl">

    {/* HEADER */}
    <MotionSection className="max-w-3xl">
      <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-amber-500">
        The BADUKSA Difference
      </p>

      <h2 className="mt-5 text-3xl font-black leading-tight tracking-tight text-blue-900 sm:text-4xl md:text-5xl">
        Every school record.
        <br />
        Every cedi.
        <br />
        <span className="text-amber-500">
          Every action. Accounted for.
        </span>
      </h2>

      <p className="mt-6 max-w-2xl text-sm leading-7 text-gray-400 md:text-base">
        One connected platform for school administration, academic
        progress, financial transparency and meaningful parent engagement.
      </p>
    </MotionSection>

    {/* FEATURE MODULES */}
    <div className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
      {[
        {
          icon: Wallet,
          title: "Financial Transparency",
          description:
            "Every fee, payment, receipt and outstanding balance recorded and accounted for.",
        },
        {
          icon: GraduationCap,
          title: "Academic Intelligence",
          description:
            "Monitor student performance, track academic progress and identify learning gaps.",
        },
        {
          icon: Users,
          title: "Parent Engagement",
          description:
            "Keep parents connected to their children's academic records, attendance and school activities.",
        },
        {
          icon: ShieldCheck,
          title: "Accountability",
          description:
            "Keep important school activities, user actions and administrative decisions traceable.",
        },
      ].map((item, index) => {
        const Icon = item.icon;

        return (
          <MotionSection key={item.title} delay={index * 0.05}>
       <div className="group h-full bg-white p-7 transition-colors duration-300 hover:bg-emerald-50/40 md:p-8">
  <div className="mb-12 flex items-center justify-between">
    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 transition-all duration-300 group-hover:bg-emerald-700 group-hover:text-white">
      <Icon size={23} strokeWidth={1.8} />
    </div>

    <span className="text-xs font-bold tracking-widest text-slate-300">
      0{index + 1}
    </span>
  </div>

  <h3 className="text-base font-extrabold text-[#171717]">
    {item.title}
  </h3>

  <p className="mt-3 text-sm leading-7 text-slate-600">
    {item.description}
  </p>

  <div className="mt-8 h-px w-full bg-slate-100 transition-colors group-hover:bg-emerald-200" />
</div>
          </MotionSection>
        );
      })}
    </div>



    

    {/* FOOTER */}
    <MotionSection className="mt-10 flex flex-col items-start justify-between gap-5 border-t border-white/10 pt-8 sm:flex-row sm:items-center">
      <p className="max-w-xl text-sm leading-6 text-gray-400">
        More than school management. A connected ecosystem built
        to bring every part of school life together.
      </p>

      <Link
        to="/modules"
        className="inline-flex shrink-0 items-center gap-2 text-sm font-bold text-amber-500 transition hover:gap-3 hover:text-amber-400"
      >
        Explore all modules
        <ArrowRight size={17} />
      </Link>
    </MotionSection>

  </div>
</section>
{/* School visibility */}
<section className="mx-auto max-w-7xl px-6 py-24 md:px-8 md:py-28 border-l-5 rounded-lg mt-2 border-blue-500 mt-5 border-r-5">
  <div className="grid gap-12 md:grid-cols-[0.9fr_1.1fr] md:items-end">

    <MotionSection>
    <div className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-blue-700/15 bg-blue-50/70 px-4 py-2">

  <Sparkles size={15} className="text-blue-700" />
  <span className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-blue-800">
 School Visibilily
  </span>
  <span className="relative flex h-2 w-2">
    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-500 opacity-60" />
    <span className="relative inline-flex h-2 w-2 rounded-full bg-blue-600" />
  </span>
</div>

      <h2 className="mt-5 text-3xl font-black leading-tight tracking-tight  sm:text-4xl md:text-5xl">
        Automatic
        <span className="text-blue-700 flex items-center gap-2"> Online Prescence.
        <UserCheck size={50} className="animate-pulse"/>


        </span>
      </h2>
    </MotionSection>

    <MotionSection delay={0.1}>
    <p className="max-w-2xl text-base leading-8 text-slate-600">
Your scool is visibile on our platform and any one can apply for admission, you do not need to stress hard with admission management, manage the whole process entirely without stepping foot in your school
</p>


      <Link
        to="/admissions"
        className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-green-700 hover:text-green-800"
      >
        Discover the Admission Process
        <ArrowRight size={16} />
      </Link>
    </MotionSection>

  </div>
</section>



      {/* CENTRALISED MANAGEMENT */}
      <section className="mx-auto max-w-7xl px-6 py-16 md:px-8 md:py-20">
        <MotionSection className="max-w-xl">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-green-700 ">
            One central platform
          </p>

          <h2 className="mt-3 text-2xl font-black tracking-tight text-[#171717] sm:text-3xl">
            Everything in one place.
          </h2>

          <p className="mt-3 text-sm leading-7 text-slate-600">
            Manage your school's essential information and daily
            operations online, without unnecessary back-and-forth.
          </p>
        </MotionSection>

        <div className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {modules.map((module, index) => {
            const Icon = module.icon;

            return (
              <MotionSection key={module.title} delay={index * 0.04}>
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-50 text-amber-700">
                  <Icon size={20} />
                </div>

                <h3 className="mt-3 text-base font-bold text-[#171717]">
                  {module.title}
                </h3>

                <p className="mt-1.5 text-sm leading-6 text-slate-600">
                  {module.description}
                </p>
              </MotionSection>
            );
          })}
        </div>

        <Link
          to="/modules"
          className="mt-9 inline-flex items-center gap-2 text-sm font-bold text-amber-700 transition hover:text-amber-800"
        >
          Explore all modules
          <ArrowRight size={16} />
        </Link>
      </section>

      {/* Parent  */}
      <section className="border-l-4 border-r-4 p-4 m-2">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-5 px-6 py-12 md:flex-row md:items-center md:px-8">
          <MotionSection className="max-w-xl">
            <h2 className="text-2xl font-black text-white">
              Simplify your school management with BADUKSA.
            </h2>

            <p className="mt-2 text-sm leading-6 text-white/55">
              Bring your school's operations together in one place.
            </p>
          </MotionSection>

          <MotionSection delay={0.1}>
            <Link
              to="/contact"
              className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-amber-600 px-6 py-3 text-sm font-bold text-black transition hover:bg-amber-500"
            >
              Get in touch
              <ArrowRight size={16} />
            </Link>
          </MotionSection>
        </div>
      </section>



      
    </div>
  );
}

export default Benefits;
