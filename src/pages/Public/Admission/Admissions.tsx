
import {
Search,
GraduationCap,
ArrowRight,
School,
FileText,
CheckCircle2,
SlidersHorizontal,
Building2,
BadgeCheck,
ArrowUpRight,
ClipboardCheck,
Globe2,
Sparkles,
  Mail,
  Phone,
  MapPin,
  Loader2,
} from "lucide-react";
import MotionSection from "../../../utils/MotionSections";
import { useState, useEffect, useRef } from "react";
import API, { handleAxiosError } from "../../../components/configuration/API";
import { Link, useNavigate } from "react-router-dom";

const benefits = [
{
icon: School,
title: "Discover Schools",
description: "Explore schools and find the right learning environment.",
color: "bg-blue-50 text-blue-700",
},
{
icon: FileText,
title: "Easy Applications",
description: "Apply to your preferred school through one platform.",
color: "bg-amber-50 text-amber-700",
},
{
icon: ClipboardCheck,
title: "Application Tracking",
description: "Stay informed about your admission progress.",
color: "bg-emerald-50 text-emerald-700",
},
];

const steps = [
{
number: "01",
icon: Search,
title: "Find a School",
description:
"Discover registered schools and explore their educational programmes and admission opportunities.",
color: "bg-blue-50 text-blue-700",
},
{
number: "02",
icon: FileText,
title: "Submit Application",
description:
"Select your preferred school, review its requirements and complete the admission application.",
color: "bg-amber-50 text-amber-700",
},
{
number: "03",
icon: BadgeCheck,
title: "Get Updates",
description:
"Follow your application progress and receive updates from your selected school.",
color: "bg-emerald-50 text-emerald-700",
},
];

export default function AdmissionsApplication() {


const [schoolSearch, setSchoolSearch] = useState("")

const [loading, setLoading]  = useState<boolean>(false)
const [searchPending, setSearchPending] = useState(false)
const [results, setResults] = useState<any[] | undefined>(undefined);

// const [selectedSchool, setSelectedSchool]  = useState<string>("")

const navigate = useNavigate()


  async function LoadSchoolsForApplication(){

try {
setLoading(true)

const response = await API.get("/load-all-schools-for-admissions", {
  params: {
    SchoolName: schoolSearch?.trim() || undefined,
  },
});


setResults(response.data.data || []);

} catch (err:any){
  handleAxiosError(err)
  setResults([]);
} finally {
setLoading(false)
}


  }

useEffect(() => {
  LoadSchoolsForApplication();
}, []);

const isInitialSearch = useRef(true);
useEffect(() => {
  if (isInitialSearch.current) {
    isInitialSearch.current = false;
    return;
  }

  const timeoutId = window.setTimeout(() => {
    setSearchPending(false);
    LoadSchoolsForApplication();
  }, 500);

  return () => window.clearTimeout(timeoutId);
}, [schoolSearch]);
  if (!results){

  }

return (
<div className="min-h-screen bg-white text-[#171717]">

{/* HERO */}
<section className="relative overflow-hidden border-b border-slate-100">
<div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-blue-50/70 blur-3xl" />
<div className="absolute -left-32 bottom-0 h-80 w-80 rounded-full bg-amber-50/70 blur-3xl" />

<div className="relative mx-auto max-w-7xl px-6 pb-20 pt-20 md:px-8 md:pb-24 md:pt-28">
  <div className="grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr]">

    <MotionSection>
      <div className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-2">
        <GraduationCap size={15} className="text-blue-700" />
        <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-blue-800">
          BADUKSA Admission Portal
        </span>
      </div>

      <h1 className="mt-7 text-5xl font-black leading-[1.08] tracking-[-0.05em] md:text-6xl xl:text-7xl">
        The right school.
        <br />
        <span className="text-blue-700">A brighter</span>
        <br />
        <span className="text-amber-600">future.</span>
      </h1>

      <p className="mt-7 max-w-xl text-base leading-8 text-slate-500 md:text-lg">
        Discover schools, explore admission opportunities and
        find the right educational environment for your child.
        Your next academic journey begins here.
      </p>

      <div className="mt-9 flex flex-wrap gap-4">
        <a
          href="#schools"
          className="inline-flex items-center gap-3 rounded-lg bg-amber-600 px-7 py-4 text-sm font-bold text-white shadow-lg shadow-amber-600/20 transition hover:bg-amber-700"
        >
          Explore Schools
          <ArrowRight size={17} />
        </a>

        <Link
          to="/admissions-tracking"
          className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-6 py-4 text-sm font-bold text-slate-800 transition hover:border-blue-600 hover:text-blue-700"
        >
          Track Application
          <ArrowUpRight size={17} />
        </Link>
      </div>

      <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-3 text-xs font-semibold text-slate-500">
        <span className="flex items-center gap-2">
          <CheckCircle2 size={15} className="text-emerald-600" />
          Simple application process
        </span>
        <span className="flex items-center gap-2">
          <CheckCircle2 size={15} className="text-emerald-600" />
          Multiple schools
        </span>
      </div>
    </MotionSection>

    {/* Visual feature panel */}
    <MotionSection delay={0.15}>
      <div className="relative mx-auto max-w-md">
        <div className="rounded-2xl bg-[#171717] p-7 shadow-2xl shadow-slate-900/15 md:p-9">
          <div className="flex items-center justify-between">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/15 text-blue-400">
              <GraduationCap size={27} />
            </div>
            <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 text-[10px] font-bold text-emerald-400">
              ADMISSIONS PORTAL
            </span>
          </div>

          <h2 className="mt-9 text-2xl font-black leading-tight text-white">
            Every great journey starts with an opportunity.
          </h2>

          <p className="mt-3 text-sm leading-7 text-slate-400">
            Find a school that matches your child's ambitions
            and educational needs.
          </p>

          <div className="mt-8 space-y-3">
            {[
              { icon: Search, title: "Discover opportunities", color: "text-blue-400", bg: "bg-blue-500/10" },
              { icon: FileText, title: "Complete applications", color: "text-amber-400", bg: "bg-amber-500/10" },
              { icon: BadgeCheck, title: "Follow admission progress", color: "text-emerald-400", bg: "bg-emerald-500/10" },
            ].map((item) => (
              <div key={item.title} className="flex items-center gap-4 rounded-xl p-4">
                <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${item.bg} ${item.color}`}>
                  <item.icon size={19} />
                </div>
                <span className="text-sm font-semibold text-white">
                  {item.title}
                </span>
                <CheckCircle2 size={17} className="ml-auto text-emerald-400" />
              </div>
            ))}
          </div>

          <div className="mt-7 flex items-center gap-2 border-t border-white/10 pt-6 text-xs text-slate-400">
            <Globe2 size={15} className="text-amber-400" />
            Education opportunities, made accessible.
          </div>
        </div>

        <div className="absolute -bottom-5 -left-5 hidden items-center gap-3 rounded-xl border border-slate-100 bg-white p-4 shadow-xl sm:flex">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700">
            <School size={21} />
          </div>
          <div>
            <p className="text-xs font-bold text-slate-900">Your next chapter</p>
            <p className="mt-1 text-[10px] text-slate-500">Starts with the right choice</p>
          </div>
        </div>
      </div>
    </MotionSection>
  </div>
</div>
</section>

{/* BENEFITS */}
<section className="mx-auto max-w-7xl px-6 py-16 md:px-8">
<MotionSection>
  <div className="grid gap-5 md:grid-cols-3">
    {benefits.map((item) => (
      <div key={item.title} className="group flex gap-4 rounded-xl border border-slate-100 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-slate-200 hover:shadow-lg">
        <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${item.color}`}>
          <item.icon size={23} />
        </div>
        <div>
          <h3 className="font-bold text-slate-900">{item.title}</h3>
          <p className="mt-2 text-sm leading-6 text-slate-500">
            {item.description}
          </p>
        </div>
      </div>
    ))}
  </div>
</MotionSection>
</section>

{/* SCHOOL SEARCH */}
<section id="schools" className="border-y border-slate-100 bg-slate-50/60">
<div className="mx-auto max-w-7xl px-6 py-20 md:px-8 md:py-24">

  <MotionSection className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
    <div>
      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-blue-700">
        <Building2 size={16} />
        School Directory
      </div>
      <h2 className="mt-3 text-3xl font-black tracking-tight text-[#171717] md:text-4xl">
        Discover your next school.
      </h2>
      <p className="mt-3 max-w-xl text-sm leading-7 text-slate-500">
        Explore registered schools and find admission opportunities
        that suit your child's educational journey.
      </p>
    </div>

    <a href="/schools" className="inline-flex items-center gap-2 text-sm font-bold text-blue-700 hover:text-blue-900">
      Explore directory <ArrowRight size={16} />
    </a>
  </MotionSection>

  {/* Search panel */}
  <MotionSection delay={0.1} className="mt-10 rounded-xl border-l-3 border-green-500 p-4 md:p-5">
<div className="grid grid-cols-1 items-end gap-4">
<div className="w-full">
<label className="mb-2 block text-sm font-bold text-slate-700">
School Name
</label>

<div className="flex h-14 w-full items-center gap-3 rounded-xl border border-slate-200 px-5 focus-within:border-blue-600">
<Search size={20} className="shrink-0 text-blue-600" />

<input
value={schoolSearch}
onChange={(e) => {
  const value = e.currentTarget.value;
  setSchoolSearch(value);
  setSearchPending(true);

}}
  type="text"
  required
  placeholder="e.g. Vicar Trust..."
  className="h-full w-full bg-transparent text-base outline-none placeholder:text-slate-400"
/>
</div>
</div>

</div>
</MotionSection>
  {/* Results area */}
  <MotionSection delay={0.15} className="mt-12">
    <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-5">
      <div>
        <h3 className="text-lg font-black text-slate-900">
          Schools accepting applications
        </h3>
        <p className="mt-1 text-xs text-slate-500">
          Explore institutions with current admission opportunities.
        </p>
      </div>

      <button type="button" className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-xs font-bold text-slate-700 hover:border-blue-600">
        <SlidersHorizontal size={15} />
        Filters
      </button>
    </div>

    {/* Database results will be rendered here */}
{loading || searchPending ? (
  <div className="mt-7 flex flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white px-6 py-20 text-center shadow-sm">
    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-50">
      <Loader2 className="animate-spin text-amber-600" size={30} />
    </div>
    <h3 className="mt-5 font-bold text-slate-900">
      Searching schools
    </h3>
    <p className="mt-2 text-sm text-slate-500">
      Please wait while we find matching schools for you.
    </p>
  </div>
) : results?.length! > 0 ? (
  <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
    {results?.map((school: any, index: number) => (
      <div
        key={school.id || index}
        className="group rounded-2xl border-l-3 border-green-500 bg-white p-5  transition-all duration-300 hover:-translate-y-1 hover:border-amber-400 hover:shadow-lg"
      >
        <div className="flex items-center gap-3">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-slate-100 bg-slate-50">
            {school.logo ? (
              <img
                src={`${import.meta.env.VITE_API_URL}${school.logo}`}
                alt={school.name}
                className="h-full w-full object-cover"
              />
            ) : (
              <School size={25} className="text-slate-400" />
            )}
          </div>

          <div className="min-w-0">
            <h3 className="truncate font-bold text-slate-900">
              {school.name}
            </h3>
            <span className="mt-1 inline-flex items-center gap-1 rounded-full bg-green-50 px-2.5 py-1 text-[10px] font-bold text-green-700">
              <span className="h-1.5 w-1.5 rounded-full bg-green-500" />
              Registered School
            </span>
          </div>
        </div>

        <div className="mt-5 space-y-3 border-t border-slate-100 pt-4">
          <p className="flex items-center gap-2 text-sm text-slate-600">
            <Mail size={15} className="shrink-0 text-blue-600" />
            <span className="truncate">{school.email}</span>
          </p>

          <p className="flex items-center gap-2 text-sm text-slate-600">
            <Phone size={15} className="shrink-0 text-green-600" />
            {school.phone}
          </p>

          <p className="flex items-center gap-2 text-sm text-slate-600">
            <MapPin size={15} className="shrink-0 text-amber-600" />
            {school.address}
          </p>
        </div>

      <button
onClick={()=>{
navigate(`/school/${school.id}/admission`)
 
}}
type="button"
  className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-[#171717] px-4 py-3 text-sm font-bold text-white transition-all hover:bg-white  hover:text-black
  hover:border cursor-pointer
  "
>
  Apply for Admission
  <ArrowRight size={16} />
</button>
      </div>
    ))}
  </div>
) : results?.length === 0 ? (
  <div className="mt-7 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
    <div className="relative px-6 py-16 text-center sm:px-12">
      {/* Decorative elements */}
      <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-amber-50/70 blur-3xl" />
      <div className="absolute -bottom-12 -left-12 h-40 w-40 rounded-full bg-blue-50/70 blur-3xl" />

      <div className="relative mx-auto flex h-20 w-20 items-center justify-center rounded-2xl border border-amber-100 bg-gradient-to-br from-amber-50 to-orange-50 shadow-sm">
        <School size={35} className="text-amber-600" />
        <span className="absolute -right-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-[#171717] text-white">
          <Search size={13} />
        </span>
      </div>

      <div className="relative mt-7">
        <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-600">
          <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
          No results found
        </span>

        <h3 className="mt-4 text-xl font-extrabold tracking-tight text-[#171717] sm:text-2xl">
          We couldn't find a school
        </h3>

        <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-slate-500">
          Sorry, we couldn't find any schools matching your search.
          Try checking the school name or adjusting your search
          criteria to discover available schools.
        </p>
      </div>

      <div className="relative mx-auto mt-7 flex max-w-md flex-wrap items-center justify-center gap-3">
        <div className="flex items-center gap-2 rounded-lg bg-blue-50 px-3 py-2 text-xs font-medium text-blue-700">
          <Search size={14} />
          Check spelling
        </div>

        <div className="flex items-center gap-2 rounded-lg bg-green-50 px-3 py-2 text-xs font-medium text-green-700">
          <School size={14} />
          Try another school
        </div>
      </div>
    </div>

    <div className="border-t border-slate-100 bg-slate-50/80 px-6 py-4 text-center">
      <p className="text-xs text-slate-500">
        Still looking? Try searching with a different school name.
      </p>
    </div>
  </div>
) : (
  <div className="mt-7 rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-50 text-amber-600">
      <School size={29} />
    </div>

    <h3 className="mt-5 text-lg font-bold text-slate-900">
      Find a school for your child
    </h3>

    <p className="mx-auto mt-2 max-w-md text-sm leading-7 text-slate-500">
      Search for schools to explore available institutions and
      admission opportunities.
    </p>
  </div>
)}
  </MotionSection>
</div>
</section>

{/* HOW IT WORKS */}
<section className="mx-auto max-w-7xl px-6 py-20 md:px-8 md:py-24">
<MotionSection className="text-center">
  <div className="inline-flex items-center gap-2 rounded-full bg-amber-50 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.16em] text-amber-800">
    <Sparkles size={14} />
    Simple & Convenient
  </div>
  <h2 className="mt-5 text-3xl font-black tracking-tight md:text-4xl">
    How BADUKSA admissions work.
  </h2>
  <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-slate-500">
    From discovering a school to receiving an admission decision,
    everything starts here.
  </p>
</MotionSection>

<div className="mt-14 grid gap-6 md:grid-cols-3">
  {steps.map((step) => (
    <MotionSection key={step.number} className="relative rounded-xl border border-slate-100 bg-white p-7 transition hover:shadow-lg">
      <div className="flex items-center justify-between">
        <span className="text-4xl font-black text-slate-200">
          {step.number}
        </span>
        <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${step.color}`}>
          <step.icon size={23} />
        </div>
      </div>

      <h3 className="mt-7 text-lg font-black text-slate-900">
        {step.title}
      </h3>
      <p className="mt-3 text-sm leading-7 text-slate-500">
        {step.description}
      </p>
      <div className="mt-6 h-1 w-12 rounded-full bg-amber-500" />
    </MotionSection>
  ))}
</div>
</section>

{/* TRACK APPLICATION */}
<section className="mx-auto max-w-7xl px-6 pb-20 md:px-8 md:pb-24">
<MotionSection className="relative overflow-hidden rounded-2xl bg-[#171717] p-8 md:p-14">
  <div className="absolute -right-16 -top-20 h-80 w-80 rounded-full border border-blue-500/20" />
  <div className="absolute -right-5 -top-10 h-60 w-60 rounded-full border border-amber-500/20" />

  <div className="relative z-10 flex flex-col justify-between gap-9 md:flex-row md:items-center">
    <div className="max-w-2xl">
      <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-emerald-400">
        <CheckCircle2 size={16} />
        Application Updates
      </div>

      <h2 className="mt-5 text-3xl font-black leading-tight text-white md:text-4xl">
        Already applied?
        <br />
        Stay in the know.
      </h2>

      <p className="mt-4 max-w-lg text-sm leading-7 text-slate-400">
        Keep up with your child's admission journey.
        Track submitted applications and stay informed
        about updates from your chosen school.
      </p>
    </div>

    <a
      href="/track-application"
      className="inline-flex shrink-0 items-center justify-center gap-3 rounded-lg bg-amber-600 px-7 py-4 text-sm font-bold text-white shadow-lg shadow-amber-600/20 transition hover:bg-amber-700"
    >
      Track Application
      <ArrowRight size={17} />
    </a>
  </div>
</MotionSection>
</section>
</div>
);
}
