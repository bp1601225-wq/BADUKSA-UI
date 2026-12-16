import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  KeyRound,
  ShieldCheck,
  GraduationCap,
  Users,
} from "lucide-react";
import MotionSection from "../../utils/MotionSections";

function CreateParentPin() {
  const [parentAccessId, setParentAccessId] = useState("");
  const [admissionNumber, setAdmissionNumber] = useState("");
  const [phone, setPhone] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle parent verification
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="mx-auto grid min-h-screen max-w-7xl lg:grid-cols-2">

        {/* LEFT SIDE */}
        <MotionSection className="flex flex-col justify-between bg-[#171717] px-7 py-10 text-white md:px-12 lg:px-16 lg:py-14">
          <div>
            <Link to="/" className="text-xl font-black tracking-tight">
              BADUKSA<span className="text-emerald-500">.</span>
            </Link>

            <div className="mt-24 max-w-lg">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-emerald-400">
                Parent Portal
              </p>

              <h1 className="mt-5 text-4xl font-black leading-tight text-amber-300 tracking-tight md:text-5xl">
                Stay connected to your child's school journey.
              </h1>

              <p className="mt-6 max-w-md text-sm leading-7 text-gray-400">
                Access your child's academic progress, attendance,
                school fees, payment records and important school
                information from one convenient place.
              </p>
            </div>

            <div className="mt-14 space-y-6">
              {[
                {
                  icon: GraduationCap,
                  title: "Academic progress",
                  description: "Follow results, grades and report cards.",
                },
                {
                  icon: ShieldCheck,
                  title: "Secure access",
                  description: "Your account is protected with a private PIN.",
                },
                {
                  icon: Users,
                  title: "All your children",
                  description: "Access multiple children's records in one account.",
                },
              ].map((item) => {
                const Icon = item.icon;

                return (
                  <div key={item.title} className="flex items-start gap-4 ">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/10 text-emerald-400">
                      <Icon size={19} />
                    </div>

                    <div>
                      <h3 className="text-sm font-bold  text-amber-500">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs leading-5 text-amber-300">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <p className="mt-16 text-xs text-gray-500">
            © {new Date().getFullYear()} BADUKSA. All rights reserved.
          </p>
        </MotionSection>

        {/* RIGHT SIDE */}
        <div className="flex items-center justify-center px-6 py-12 md:px-12">
          <div className="w-full max-w-md">

            <MotionSection>
              <Link
                to="/auth"
                className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-emerald-700"
              >
                <ArrowLeft size={16} />
                Back to login
              </Link>

              <div className="mt-10 flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                <KeyRound size={23} />
              </div>

              <p className="mt-6 text-[11px] font-bold uppercase tracking-[0.2em] text-emerald-700">
                Account setup
              </p>

              <h2 className="mt-2 text-2xl font-black tracking-tight text-[#171717]">
                Create your Parent PIN
              </h2>

              <p className="mt-2 text-sm leading-6 text-slate-500">
                Provide your details to verify your identity and activate
                your Parent Portal access.
              </p>
            </MotionSection>

            <MotionSection delay={0.1}>
              <form onSubmit={handleSubmit} className="mt-9 space-y-5">

                <div>
                  <label className="mb-2 block text-xs font-bold text-slate-700">
                    Parent Access ID or Student Application Number
                  </label>
                  <input
                    required
                    value={parentAccessId}
                    onChange={(e) => setParentAccessId(e.target.value)}
                    placeholder="Enter your access ID or student application Number"
                    className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/10"
                  />
                </div>

             

                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-700 px-4 py-3.5 text-sm font-bold text-white transition hover:bg-emerald-800"
                >
                  Continue
                  <ArrowRight size={17} />
                </button>

                <p className="text-center text-xs leading-6 text-slate-400">
                  Your information will be verified against the records
                  registered with your child's school.
                </p>
              </form>
            </MotionSection>
          </div>
        </div>

      </div>
    </div>
  );
}

export default CreateParentPin;