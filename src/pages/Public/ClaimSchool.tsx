
import { useState } from "react";
import {
  School,
  ShieldCheck,
  ArrowRight,
  FileCheck,
  Mail,
  Hash,
  LockKeyhole,
} from "lucide-react";

import MotionSection from "../../utils/MotionSections";
import API, { handleAxiosError } from "../../components/configuration/API";
import { useRateLimit } from "../../utils/RateLimites";
import { Navigate, useNavigate } from "react-router-dom";

export default function ClaimSchool() {
  const [applicationNumber, setApplicationNumber] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const { countdown, handleRateLimit, formatTime } = useRateLimit();

const navigate = useNavigate()

const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();

  if (countdown > 0) return;

  try {
    setLoading(true);

    const payload = {
      registrationNumber: applicationNumber.trim(),
      SchoolEmail: email.trim().toLowerCase(),
    };

    const response = await API.post("/claim-school", payload);

    const {
      schoolType,
      name,
      phone,
      id,
      email: schoolEmail,
      registrationNumber,
    } = response.data.data;

    navigate("/registration-sucess", {
      replace: true,
      state: {
        schoolType,
        name,
        phone,
        id,
        email: schoolEmail,
        registrationNumber,
      },
    });

  } 
  
 catch (error: any) {
  const message = error.response?.data?.error;

  if (
    message ===
    "An administrator account has already been created for this school. Please proceed to login."
  ) {
    navigate("/auth", { replace: true });
    return;
  }

  handleRateLimit(error);
  handleAxiosError(error);
} finally {
    setLoading(false);
  }
};


  return (
    <div className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-7xl px-5 py-14 md:px-8 md:py-20">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">

          <MotionSection className="max-w-xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-3 py-1.5 text-xs font-bold text-blue-800">
              <ShieldCheck size={15} />
              School account setup
            </div>

            <h1 className="mt-7 text-4xl font-black leading-tight tracking-tight text-slate-950 md:text-5xl">
              Your school is registered.
              <span className="block text-blue-800">Now claim it.</span>
            </h1>

            <p className="mt-6 text-base leading-8 text-slate-600">
              Already registered your school on BADUKSA but haven't created
              an administrator account? Claim your school to get started.
            </p>

            <div className="mt-10 space-y-6">
              <div className="flex gap-4">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-800">
                  <FileCheck size={21} />
                </div>
                <div>
                  <h3 className="font-bold text-slate-950">Find your school</h3>
                  <p className="mt-1 text-sm leading-6 text-slate-500">
                    Enter the application number issued when your school was registered.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-700">
                  <Mail size={21} />
                </div>
                <div>
                  <h3 className="font-bold text-slate-950">Verify your email</h3>
                  <p className="mt-1 text-sm leading-6 text-slate-500">
                    Confirm ownership using the email address registered with your school.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-green-50 text-green-700">
                  <LockKeyhole size={21} />
                </div>
                <div>
                  <h3 className="font-bold text-slate-950">Create your account</h3>
                  <p className="mt-1 text-sm leading-6 text-slate-500">
                    Set up your administrator login and access your school's management portal.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-10 border-t border-slate-200 pt-6">
              <p className="text-sm text-slate-500">
                Haven't registered your school yet?
                <a href="/register" className="ml-1 font-bold text-blue-800 hover:text-blue-950">
                  Register your school
                </a>
              </p>
            </div>
          </MotionSection>

          <MotionSection
            delay={0.12}
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_12px_50px_-25px_rgba(15,23,42,0.2)] md:p-9"
          >
            <div className="flex items-center gap-3">
              <div className="flex size-12 items-center justify-center rounded-xl bg-slate-950 text-amber-500">
                <School size={24} />
              </div>
              <div>
                <h2 className="text-xl font-extrabold text-slate-950">
                  Claim your school
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  Enter your school registration details.
                </p>
              </div>
            </div>

            <div className="my-7 border-t border-slate-100" />

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="mb-2 block text-sm font-bold text-slate-800">
                  School application number
                </label>
                <div className="relative">
                  <Hash size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    required
                    value={applicationNumber}
                    onChange={(e) => setApplicationNumber(e.target.value)}
                    placeholder="e.g. BAD-SCH-2026-00125"
                    className="h-12 w-full rounded-lg border border-slate-200 bg-white pl-11 pr-4 text-sm font-medium text-slate-900 outline-none focus:border-blue-700 focus:ring-4 focus:ring-blue-50"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-bold text-slate-800">
                  Registered school email
                </label>
                <div className="relative">
                  <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your registered email"
                    className="h-12 w-full rounded-lg border border-slate-200 bg-white pl-11 pr-4 text-sm text-slate-900 outline-none focus:border-blue-700 focus:ring-4 focus:ring-blue-50"
                  />
                </div>
              </div>

              <div className="rounded-xl border border-amber-100 bg-amber-50/70 p-4">
                <div className="flex gap-3">
                  <ShieldCheck size={19} className="mt-0.5 shrink-0 text-amber-700" />
                  <p className="text-xs leading-6 text-slate-600">
                    For security, we will verify your school registration and email ownership before allowing you to create an administrator account.
                  </p>
                </div>
              </div>

              <button
                disabled={loading || countdown > 0}
                type="submit"
                className="flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-amber-600 px-5 text-sm font-bold text-white transition hover:bg-amber-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {loading
                  ? "Verifying, please wait..."
                  : countdown > 0
                    ? `Try again in ${formatTime()}`
                    : "Verify School Details"}

                {countdown <= 0 && <ArrowRight size={17} />}
              </button>
            </form>

            <p className="mt-6 text-center text-xs text-slate-500">
              Already have an account?{" "}
              <a href="/portal/login" className="font-bold text-blue-800 hover:text-blue-950">
                Sign in
              </a>
            </p>
          </MotionSection>
        </div>
      </div>
    </div>
  );
}
