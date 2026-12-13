import { CalendarDays } from "lucide-react";
import MotionSection from "../../utils/MotionSections";

export default function NewsEvents() {
  return <div className="mx-auto max-w-7xl px-6 py-20 md:px-8"><MotionSection className="max-w-3xl"><p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-700">News & Events</p><h1 className="mt-3 text-4xl font-black tracking-tight text-slate-900">What’s happening at BADUKSA.</h1><p className="mt-5 text-lg leading-8 text-slate-600">Keep up with school announcements and community events.</p></MotionSection><MotionSection delay={0.1} className="mt-12 rounded-2xl border border-dashed border-slate-300 p-10 text-center"><CalendarDays className="mx-auto text-amber-700" size={30} /><h2 className="mt-4 text-lg font-bold text-slate-900">Updates coming soon</h2><p className="mt-2 text-sm text-slate-600">School news and upcoming event details will be shared here.</p></MotionSection></div>;
}
