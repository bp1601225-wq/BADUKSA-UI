
import {
  UserPlus,
  GraduationCap,
  Users,
  BookOpen,
  ClipboardList,
  CalendarDays,
  FileText,
  Wallet,
  Library,
  Bus,
  ArrowRight,
  CheckCircle2,
  BuildingComplex,
} from "lucide-react";
import { Link } from "react-router-dom";
import MotionSection from "../../utils/MotionSections";

const modules = [
  {
    icon: UserPlus,
    title: "Admissions Management",
    text: "Manage the entire admission process, from student applications and document reviews to approval and enrolment.",
    features: ["Student applications", "Admission reviews", "Enrolment records"],
  },
  {
    icon: GraduationCap,
    title: "Student Management",
    text: "Keep complete student information organised and accessible throughout their time at school.",
    features: ["Student profiles", "Class assignments", "Academic records"],
  },
  {
    icon: Users,
    title: "Staff Management",
    text: "Maintain organised staff records and access important employment and personnel information.",
    features: ["Staff profiles", "Employment records", "Staff responsibilities"],
  },
  {
    icon: BookOpen,
    title: "Academic Management",
    text: "Organise the academic structure of your school and manage the information behind teaching and learning.",
    features: ["Classes and streams", "Subjects", "Academic organisation"],
  },
  {
    icon: ClipboardList,
    title: "Examinations and Results",
    text: "Manage examination information and keep student performance records organised.",
    features: ["Examination records", "Student results", "Performance tracking"],
  },
  {
    icon: CalendarDays,
    title: "Attendance Management",
    text: "Keep track of student and staff attendance and maintain accessible attendance records.",
    features: ["Student attendance", "Staff attendance", "Attendance history"],
  },
  {
    icon: FileText,
    title: "Reports and Records",
    text: "Access useful school information through organised reports and administrative records.",
    features: ["Student reports", "Staff reports", "School records"],
  },
  {
    icon: Wallet,
    title: "Finance Management",
    text: "Organise school financial information and keep track of important payment records.",
    features: ["Fee records", "Payment tracking", "Financial summaries"],
  },
  {
    icon: Library,
    title: "Library Management",
    text: "Keep library resources organised and manage book records and borrowing activities.",
    features: ["Book inventory", "Borrowing records", "Return tracking"],
  },
  {
    icon: Bus,
    title: "Transport Management",
    text: "Organise school transport information and keep track of vehicles and student transport arrangements.",
    features: ["Vehicle records", "Transport routes", "Student assignments"],
  },
  {
    icon: BuildingComplex,
    title: "Asset Management",
    text: "Track and manage school asset records.",
    features: ["Asset records", "Asset Assignment", "Cost incurred"],
  },
];

export default function Modules() {
  return (
    <div>
      {/* PAGE INTRO */}
    <section className="bg-white px-6 py-10 md:px-8 md:py-14">
  <div className="mx-auto max-w-7xl">
    <MotionSection className="relative isolate overflow-hidden rounded-2xl bg-gradient-to-br from-[#171717] via-[#202020] to-[#111111] px-7 py-12 sm:px-12 md:py-16">
      {/* Amber glow */}
      <div className="pointer-events-none absolute -right-20 -top-28 -z-10 h-80 w-80 rounded-full bg-amber-500/10 blur-3xl" />

      <div className="relative max-w-2xl">
        <p className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em] text-amber-500">
          <span className="h-px w-6 bg-amber-500" />
          BADUKSA Modules
        </p>

        <h1 className="mt-5 text-3xl font-bold leading-[1.2] tracking-tight text-white sm:text-4xl md:text-[42px]">
          Every part of your school,
          <span className="text-amber-500"> organised in one place.</span>
        </h1>

        <p className="mt-5 max-w-xl text-sm leading-7 text-white/60">
          Manage admissions, student records, staff, academics, and everyday
          school operations through one connected platform.
        </p>
      </div>

      <div className="absolute bottom-0 right-0 h-1 w-1/3 bg-gradient-to-l from-amber-500/70 to-transparent" />
    </MotionSection>
  </div>
</section>

      {/* MODULE LIST */}
      <section className="mx-auto max-w-7xl px-6 py-16 md:px-8 md:py-20">
        <div className="mb-9 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="text-[14px] font-bold uppercase tracking-[0.2em] text-green-700 bg-green-100 rounded-full p-2 mb-4" >
              Explore the platform
            </p>
           <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#171717] sm:text-3xl">
  Explore all {modules.length} school management modules
</h2>
          </div>

          <p className="text-sm text-slate-500 font-bold animate-pulse">
            Essential tools for everyday school operations.
          </p>
        </div>

        <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {modules.map(({ icon: Icon, title, text, features }, i) => (
            <MotionSection key={title} delay={i * 0.04}>
              <div className="h-full border-b border-slate-200 pb-7">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-200 text-green-700">
                  <Icon size={22} />
                </div>

                <h3 className="mt-4 text-base font-bold text-[#171717]">
                  {title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {text}
                </p>

                <ul className="mt-4 space-y-2">
                  {features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-center gap-2 text-xs font-medium text-slate-500"
                    >
                      <CheckCircle2
                        size={14}
                        className="shrink-0 text-green-700"
                      />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </MotionSection>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#171717]">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-5 px-6 py-12 md:flex-row md:items-center md:px-8">
          <MotionSection className="max-w-xl">
            <h2 className="text-2xl font-black text-white">
              Ready to simplify school administration?
            </h2>
            <p className="mt-2 text-sm leading-6 text-white/55">
              Talk to us about bringing your school's operations
              together with BADUKSA.
            </p>
          </MotionSection>

          <MotionSection delay={0.1}>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-lg bg-amber-600 px-6 py-3 text-sm font-bold text-black transition hover:bg-amber-500"
            >
              Contact us
              <ArrowRight size={16} />
            </Link>
          </MotionSection>
        </div>
      </section>
    </div>
  );
}
