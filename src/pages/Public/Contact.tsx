
import { Mail, MapPin, Phone, ArrowUpRight } from "lucide-react";
import MotionSection from "../../utils/MotionSections";

export default function Contact() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-20 md:px-8">
      <MotionSection className="max-w-2xl">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-700">
          Contact us
        </p>

        <h1 className="mt-4 text-4xl font-black tracking-tight text-slate-950 md:text-5xl">
          We're here to <span className="text-blue-800">help.</span>
        </h1>

        <p className="mt-5 text-base leading-8 text-slate-600 md:text-lg">
          Have a question about BADUKSA? Need help with admissions or school
          management? Get in touch with us. We'd be happy to help.
        </p>
      </MotionSection>

      <div className="mt-14 grid gap-5 md:grid-cols-3">
        <MotionSection className="rounded-2xl border border-slate-200 bg-white p-7 transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg">
          <div className="flex size-12 items-center justify-center rounded-xl bg-blue-50 text-blue-800">
            <MapPin size={23} />
          </div>
          <h2 className="mt-6 text-lg font-bold text-slate-950">
            Our location
          </h2>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            Accra, Ghana
          </p>
          <p className="mt-5 text-xs font-semibold text-blue-800">
            Ghana-based school platform
          </p>
        </MotionSection>

        <MotionSection
          delay={0.08}
          className="rounded-2xl border border-slate-200 bg-white p-7 transition hover:-translate-y-1 hover:border-amber-200 hover:shadow-lg"
        >
          <div className="flex size-12 items-center justify-center rounded-xl bg-amber-50 text-amber-700">
            <Mail size={23} />
          </div>
          <h2 className="mt-6 text-lg font-bold text-slate-950">
            Email us
          </h2>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            Send us your questions or enquiries.
          </p>
          <a
            href="mailto:info@baduksa.edu"
            className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-amber-700 hover:text-amber-800"
          >
            info@baduksa.edu
            <ArrowUpRight size={16} />
          </a>
        </MotionSection>

        <MotionSection
          delay={0.16}
          className="rounded-2xl border border-slate-200 bg-white p-7 transition hover:-translate-y-1 hover:border-green-200 hover:shadow-lg"
        >
          <div className="flex size-12 items-center justify-center rounded-xl bg-green-50 text-green-700">
            <Phone size={23} />
          </div>
          <h2 className="mt-6 text-lg font-bold text-slate-950">
            Call us
          </h2>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            Need direct assistance? Contact us by email for our current
            telephone number.
          </p>
          <p className="mt-5 text-xs font-semibold text-green-700">
            We're happy to assist
          </p>
        </MotionSection>
      </div>

      <MotionSection className="mt-12 flex flex-col justify-between gap-5 rounded-2xl bg-slate-950 p-8 md:flex-row md:items-center md:p-10">
        <div>
          <p className="text-sm font-semibold text-amber-500">
            Need assistance?
          </p>
          <h2 className="mt-2 text-2xl font-bold text-white">
            Let's help you get started.
          </h2>
          <p className="mt-2 text-sm leading-6 text-slate-400">
            Reach out to our team and we'll be glad to hear from you.
          </p>
        </div>

        <a
          href="mailto:info@baduksa.edu"
          className="inline-flex w-fit items-center gap-2 rounded-lg bg-amber-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-amber-700"
        >
          Send us an email
          <ArrowUpRight size={17} />
        </a>
      </MotionSection>
    </div>
  );
}
