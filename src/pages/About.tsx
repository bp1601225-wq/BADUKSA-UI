import MotionSection from "../utils/MotionSections";

function About() {
  return <div className="mx-auto max-w-7xl px-6 py-20 md:px-8"><MotionSection className="max-w-3xl"><p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-700">About BADUKSA</p><h1 className="mt-3 text-4xl font-black tracking-tight text-slate-900">A community where learning and character grow together.</h1><p className="mt-6 text-lg leading-8 text-slate-600">BADUKSA School is dedicated to helping learners gain the knowledge, confidence, and values they need to shape a bright future.</p></MotionSection><div className="mt-14 grid gap-6 md:grid-cols-2"><MotionSection className="rounded-2xl bg-[#171717] p-8 text-white"><h2 className="text-xl font-bold text-amber-500">Our mission</h2><p className="mt-4 leading-7 text-slate-300">To provide quality education that develops capable, thoughtful, and responsible learners.</p></MotionSection><MotionSection delay={0.1} className="rounded-2xl border border-slate-200 p-8"><h2 className="text-xl font-bold text-slate-900">Our values</h2><p className="mt-4 leading-7 text-slate-600">Respect, integrity, curiosity, and a commitment to doing our best guide how we learn and work together.</p></MotionSection></div></div>;
}

export default About;
