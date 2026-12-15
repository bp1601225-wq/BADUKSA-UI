
import { Link } from "react-router-dom";
import {
ArrowRight,
GraduationCap,
Users,
ShieldCheck,
Sparkles,
CheckCircle2,
} from "lucide-react";
import MotionSection from "../../utils/MotionSections";


const values = [
"Quality education",
"Strong moral values",
"Student leadership",
"Personal development",
];

function Home() {
return (
<main className="overflow-hidden bg-white">

  {/* HERO SECTION */}
  <section className="relative isolate overflow-hidden bg-[#171717] text-white">
    <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_80%_20%,rgba(217,119,6,0.20),transparent_45%)]" />
    <div className="absolute -right-32 bottom-0 -z-10 h-96 w-96 rounded-full border border-amber-500/10" />
    <div className="absolute -right-20 bottom-10 -z-10 h-72 w-72 rounded-full border border-amber-500/10" />

    <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-24 md:grid-cols-2 md:px-8 md:py-32 lg:gap-20">

  
<MotionSection>
<div className="mb-7 inline-flex items-center gap-2 rounded-full border border-amber-500/25 bg-amber-500/10 px-4 py-2">
<span className="h-2 w-2 rounded-full bg-amber-500" />
<span className="text-[11px] font-bold uppercase tracking-[0.2em] text-amber-500">
  Welcome to BADUKSA
</span>
</div>

<h1 className="max-w-2xl text-4xl font-black leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">
Let's get your
<br />
school
<span className="text-amber-500"> set up.</span>
</h1>

<p className="mt-7 max-w-xl text-base leading-8 text-white/65 md:text-lg">
Looking for a smarter way to manage your school? Explore BADUKSA,
discover how our solutions can support your institution, or
talk to us about your school's needs.
</p>

<span className="mt-10 flex gap-4">



      <Link
        to="/modules"
        className="group mt-8 inline-flex items-center gap-3 rounded-lg bg-green-600 px-6 py-3.5 text-sm font-bold text-black transition hover:bg-green-500"
      >
        Register Your School
        <ArrowRight
          size={17}
          className="transition-transform group-hover:translate-x-1"
        />
      </Link>
  
      <Link
        to="/modules"
        className="group mt-8 inline-flex items-center gap-3 rounded-lg bg-amber-600 px-6 py-3.5 text-sm font-bold text-black transition hover:bg-amber-500"
      >
       Explore Benefits
        <ArrowRight
          size={17}
          className="transition-transform group-hover:translate-x-1"
        />
      </Link>
</span>

<div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-white/10 pt-7">
<div className="flex items-center gap-2 text-sm text-white/60">
  <ShieldCheck size={17} className="text-amber-500" />
  Simplified school management
</div>

<div className="flex items-center gap-2 text-sm text-white/60">
  <GraduationCap size={18} className="text-amber-500" />
  Built for schools
</div>
</div>
</MotionSection>


      {/* HERO VISUAL */}
 
<MotionSection delay={0.15} className="relative">
  <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#222222] p-3 shadow-2xl">
    <div className="relative flex min-h-[390px] flex-col justify-between overflow-hidden rounded-2xl bg-gradient-to-br from-[#343434] via-[#242424] to-[#171717] p-7 md:min-h-[470px] md:p-10">

      <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-amber-600/10 blur-3xl" />

      <div className="relative">
        <span className="text-xs font-bold uppercase tracking-[0.25em] text-amber-500">
          A smarter way to run your school
        </span>

        <h2 className="mt-7 max-w-sm text-lg font-bold leading-snug md:text-2xl">
          Why struggle piles of paperwork and manual school records?
        </h2>

<p className="mt-5 max-w-sm text-sm leading-7 text-white/55">
  Reduce paperwork, simplify daily school operations, and keep
  student, staff, and school records organised in one place.
  Manage your school easily, anytime and anywhere.
</p>

      </div>

      <div className="relative mt-12">
        <div className="mb-5 h-px bg-white/15" />

        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-sm font-bold text-white">
              Less paperwork. More productivity.
            </p>
            <p className="mt-2 text-xs text-white/45">
              Bring your school's operations together with BADUKSA.
            </p>
          </div>

          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-amber-600 text-black">
            <GraduationCap size={24} />
          </div>
        </div>
      </div>
    </div>
  </div>

  <div className="absolute -bottom-5 -left-5 hidden rounded-xl border border-slate-200 bg-white p-5 shadow-xl sm:block">
    <div className="flex items-center gap-3">
      <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-amber-50 text-amber-700">
        <Sparkles size={22} />
      </div>
      <div>
        <p className="text-sm font-bold text-slate-900">
          Simplify school management.
        </p>
        <p className="mt-1 text-xs text-slate-500">
          Everything in one place.
        </p>
      </div>
    </div>
  </div>
</MotionSection>

    </div>
  </section>

  {/* INTRODUCTION */}
 
<section className="mx-auto max-w-7xl px-6 py-24 md:px-8 md:py-28 border-l-5 rounded-lg mt-2 border-amber-500 mt-5 border-r-5">
  <div className="grid gap-12 md:grid-cols-[0.9fr_1.1fr] md:items-end">

    <MotionSection>
    <div className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-amber-700/15 bg-amber-50/70 px-4 py-2">
  <Sparkles size={15} className="text-amber-700" />
  <span className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-amber-800">
    School management, simplified
  </span>
  <span className="relative flex h-2 w-2">
    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-500 opacity-60" />
    <span className="relative inline-flex h-2 w-2 rounded-full bg-amber-600" />
  </span>
</div>

      <h2 className="mt-5 text-3xl font-black leading-tight tracking-tight  sm:text-4xl md:text-5xl">
        Manage your school.
        <span className="text-amber-500"> Anytime, anywhere.</span>
      </h2>
    </MotionSection>

    <MotionSection delay={0.1}>
    <p className="max-w-2xl text-base leading-8 text-slate-600">
  No more relying on physical files or visiting school just to
  check records. Simply log in, make a quick query, and get the
  information you need, anytime and anywhere.
</p>

      <Link
        to="/about"
        className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-amber-700 hover:text-amber-800"
      >
        Discover BADUKSA
        <ArrowRight size={16} />
      </Link>
    </MotionSection>

  </div>
</section>


  {/* HIGHLIGHTS */}
 

<section className="mt-5 relative isolate overflow-hidden bg-gradient-to-br from-[#171717] via-[#21190f] to-black">
  {/* Decorative gradients */}
  <div className="pointer-events-none absolute -right-40 -top-40 -z-10 h-96 w-96 rounded-full bg-amber-600/20 blur-[100px]" />
  <div className="pointer-events-none absolute -bottom-40 -left-40 -z-10 h-96 w-96 rounded-full bg-amber-500/10 blur-[100px]" />

  <div className="mx-auto grid max-w-7xl gap-14 px-6 py-24 md:grid-cols-2 md:items-center md:px-8">

    {/* LEFT CONTENT */}
    <MotionSection>
      <div className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-amber-500/25 bg-amber-500/10 px-4 py-2">
        <Sparkles size={15} className="text-amber-400" />
        <span className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-amber-400">
          School management, simplified
        </span>
      </div>

      <h2 className="mt-3 text-3xl font-black leading-tight tracking-tight text-white sm:text-4xl md:text-5xl">
        Your entire school,
        <span className="text-amber-500"> at a glance.</span>
      </h2>

      <p className="mt-5 max-w-lg text-sm leading-8 text-white/65">
        With just a few clicks, manage student records, staff information,
        admissions, and school activities. Get the information you need
        at a glance, anytime and anywhere, without having to physically
        visit your school.
      </p>

<span className="flex items-center gap-3">

      <Link
        to="/modules"
        className="group mt-8 inline-flex items-center gap-3 rounded-lg bg-amber-600 px-6 py-3.5 text-sm font-bold text-black transition hover:bg-amber-500"
      >
        Explore all modules
        <ArrowRight
          size={17}
          className="transition-transform group-hover:translate-x-1"
        />
      </Link>

</span>

    </MotionSection>

    {/* RIGHT CONTENT */}
    <MotionSection delay={0.12}>
      <div className="space-y-9">

        {/* STUDENT MANAGEMENT */}
        <div className="group flex gap-5">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-amber-500/20 bg-amber-500/10 text-amber-400 transition group-hover:bg-amber-500 group-hover:text-black">
            <GraduationCap size={23} />
          </div>

          <div>
            <h3 className="text-lg font-bold text-white">
              Student Management
            </h3>
            <p className="mt-2 text-sm leading-7 text-white/55">
              View student profiles, academic records, class assignments,
              and other important student information with ease.
            </p>
          </div>
        </div>

        {/* STAFF MANAGEMENT */}
        <div className="group flex gap-5">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-amber-500/20 bg-amber-500/10 text-amber-400 transition group-hover:bg-amber-500 group-hover:text-black">
            <Users size={23} />
          </div>

          <div>
            <h3 className="text-lg font-bold text-white">
              Staff Management
            </h3>
            <p className="mt-2 text-sm leading-7 text-white/55">
              Access staff profiles, employment records, responsibilities,
              and staff information from wherever you are.
            </p>
          </div>
        </div>

      </div>
    </MotionSection>

  </div>
</section>


  {/* OUR VALUES */}
 
<section className="mx-auto grid max-w-7xl gap-14 px-6 py-24 md:grid-cols-2 md:items-center md:px-8 md:py-28">

  <MotionSection>
    <p className="text-xs font-bold uppercase tracking-[0.22em] text-amber-700">
      Our Approach
    </p>

    <h2 className="mt-4 text-3xl font-black leading-tight tracking-tight text-[#171717] sm:text-4xl">
      Making school management simpler, smarter, and more organised.
    </h2>

    <p className="mt-5 text-sm leading-8 text-slate-600">
      Managing a school involves many responsibilities. BADUKSA brings
      essential school operations into one platform, helping administrators
      organise records, monitor activities, access information, and manage
      everyday tasks with greater ease.
    </p>

    <div className="mt-8 grid gap-4 sm:grid-cols-2">
      {values.map((value) => (
        <div key={value} className="flex items-center gap-3">
          <CheckCircle2 size={18} className="shrink-0 text-amber-700" />
          <span className="text-sm font-semibold text-slate-700">
            {value}
          </span>
        </div>
      ))}
    </div>
  </MotionSection>

  <MotionSection delay={0.12}>
    <div className="relative rounded-3xl bg-[#171717] p-8 text-white md:p-12">
      <div className="absolute right-8 top-8 text-amber-500/20">
        <GraduationCap size={65} />
      </div>

      <Users size={30} className="text-amber-500" />

      <p className="mt-10 text-xs font-bold uppercase tracking-[0.22em] text-amber-500">
        Our Philosophy
      </p>

      <h3 className="mt-5 text-3xl font-bold leading-snug">
        Better organisation. Better decisions. Better school management.
      </h3>

      <p className="mt-5 text-sm leading-7 text-white/55">
        We believe school administrators should spend less time
        handling paperwork and more time focusing on what matters.
        BADUKSA makes school information easier to manage and access.
      </p>

      <div className="mt-9 h-1 w-16 rounded-full bg-amber-600" />
    </div>
  </MotionSection>

</section>


  {/* ADMISSIONS CTA */}

<section className="bg-[#171717]">
  <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-6 py-20 md:flex-row md:items-center md:px-8 md:py-24">

    <MotionSection className="max-w-2xl">
      <p className="text-xs font-bold uppercase tracking-[0.22em] text-amber-500">
        Ready to get started?
      </p>

      <h2 className="mt-4 text-3xl font-black leading-tight text-white sm:text-4xl">
        Make managing your school easier with BADUKSA.
      </h2>

      <p className="mt-4 text-sm leading-7 text-white/55">
        Bring your school operations together in one platform.
        Explore our modules and discover a smarter way to manage
        your school's daily activities.
      </p>
    </MotionSection>

    <MotionSection delay={0.1}>
      <Link
        to="/contact"
        className="inline-flex shrink-0 items-center gap-3 rounded-lg bg-amber-600 px-7 py-4 text-sm font-bold text-black transition hover:bg-amber-500"
      >
        Talk to us
        <ArrowRight size={17} />
      </Link>
    </MotionSection>

  </div>
</section>

</main>
);
}

export default Home;
