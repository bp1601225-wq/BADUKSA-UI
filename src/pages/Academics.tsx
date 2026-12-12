import { BookOpen, FlaskConical, Languages } from "lucide-react";
import MotionSection from "../utils/MotionSections";

const areas = [
  { icon: BookOpen, title: "Core learning", text: "Build strong foundations in literacy, numeracy, and the subjects that open doors to further study." },
  { icon: FlaskConical, title: "Discovery and problem solving", text: "Ask questions, test ideas, and connect classroom learning with the world around us." },
  { icon: Languages, title: "Communication", text: "Develop the confidence to express ideas, listen well, and learn with others." },
];

export default function Academics() {
  return <div className="mx-auto max-w-7xl px-6 py-20 md:px-8"><MotionSection className="max-w-3xl"><p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-700">Academics</p><h1 className="mt-3 text-4xl font-black tracking-tight text-slate-900">Curiosity is the beginning of great learning.</h1><p className="mt-5 text-lg leading-8 text-slate-600">Our academic approach combines clear foundations with active discovery, helping learners grow at every stage.</p></MotionSection><div className="mt-12 grid gap-5 md:grid-cols-3">{areas.map(({ icon: Icon, title, text }, i) => <MotionSection key={title} delay={i * 0.08} className="rounded-2xl border border-slate-200 p-7"><Icon className="text-amber-700" size={25} /><h2 className="mt-5 text-lg font-bold text-slate-900">{title}</h2><p className="mt-3 text-sm leading-6 text-slate-600">{text}</p></MotionSection>)}</div></div>;
}
