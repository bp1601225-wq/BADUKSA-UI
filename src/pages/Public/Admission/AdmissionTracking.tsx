
import { useState } from "react";
import {
  Search,
  GraduationCap,
  FileText,
  ShieldCheck,
  Loader2,
  UserRound,
  CalendarDays,
  CircleCheck,
  Clock3,
  XCircle,
  AlertCircle,
} from "lucide-react";
import API from "../../../components/configuration/API";
API

import dayjs from "dayjs"

interface AdmissionDetails {
  applicantName: string;
  gender: string;
  dateOfBirth: string;
  status: string;
}

export default function AdmissionTracking() {
  const [reference, setReference] = useState("");
  const [application, setApplication] = useState<AdmissionDetails | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!reference.trim()) return;

    setLoading(true);
    setError("");
    setApplication(null);

    try {
      const response = await API.get("/retrieve-details", {
        params: {
          ApplicationNumber: reference.trim(),
        },
      });

      setApplication(response.data.data);
    } catch (error: any) {
      setError(
        error.response?.data?.message || "Unable to retrieve application details."
      );
    } finally {
      setLoading(false);
    }
  };


  const getStatusStyle = (status: string) => {
    switch (status?.toUpperCase()) {
      case "ACCEPTED":
        return "bg-green-50 text-green-700 border-green-200";
      case "REJECTED":
        return "bg-red-50 text-red-700 border-red-200";
      case "PENDING":
        return "bg-amber-50 text-amber-700 border-amber-200";
      default:
        return "bg-blue-50 text-blue-700 border-blue-200";
    }
  };

  return (
    <main className="min-h-screen bg-white text-[#171717]">
      <header className="border-b border-gray-100">
        <div className="mx-auto flex max-w-6xl items-center gap-3 px-5 py-4">
          <div className="flex h-9 w-9 items-center justify-center rounded-md bg-[#171717]">
            <GraduationCap size={21} className="text-amber-500" />
          </div>

          <div>
            <h2 className="text-sm font-black">BADUKSA</h2>
            <p className="text-[10px] text-gray-400">
              School Management System
            </p>
          </div>
        </div>
      </header>

      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        {/* Tracking Form */}
        <div>
          <div className="mb-6 flex h-11 w-11 items-center justify-center rounded-md bg-amber-50">
            <FileText size={21} className="text-amber-700" />
          </div>

          <p className="mb-2 text-[11px] font-bold uppercase tracking-widest text-amber-700">
            Admission services
          </p>

          <h1 className="text-3xl font-black tracking-tight">
            Track your child's admission
          </h1>

          <p className="mt-3 text-sm leading-6 text-gray-500">
            Enter your admission application reference number to check
            the progress and current status of your child's application.
          </p>

          <form onSubmit={handleSearch} className="mt-8 space-y-4">
            <div>
              <label
                htmlFor="reference"
                className="mb-2 block text-xs font-bold"
              >
                Application reference number
              </label>

              <input
                id="reference"
                type="text"
                value={reference}
                onChange={(e) => setReference(e.target.value)}
                placeholder="e.g. BAD-2026-48FFDE1C"
                className="h-12 w-full rounded-md border border-gray-200 bg-white px-4 text-sm outline-none transition placeholder:text-gray-400 focus:border-amber-600"
              />
            </div>

            <button
              type="submit"
              disabled={!reference.trim() || loading}
              className="flex h-11 w-full items-center justify-center gap-2 rounded-md bg-[#171717] px-5 text-sm font-bold text-white transition hover:bg-amber-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? (
                <>
                  <Loader2 size={17} className="animate-spin" />
                  Retrieving application...
                </>
              ) : (
                <>
                  <Search size={17} />
                  Track application
                </>
              )}
            </button>
          </form>

          <div className="mt-6 flex items-start gap-2 border-l-[3px] border-amber-600 bg-amber-50/60 p-3">
            <ShieldCheck size={17} className="mt-0.5 shrink-0 text-amber-700" />

            <p className="text-[11px] leading-5 text-gray-600">
              Your application reference number was provided after
              successfully submitting your admission application.
              Keep it private.
            </p>
          </div>
        </div>

        {/* Application Results */}
        <div className="flex min-h-[370px] flex-col  border-l-4 rounded-lg border-green-200 p-2 border-r-5 ">
          <div className="flex items-center justify-between border-b border-gray-200 bg-white px-5 py-4">
            <div>
              <h2 className="text-sm font-bold">Application details</h2>
              <p className="mt-1 text-[11px] text-gray-400">
                Your admission application information
              </p>
            </div>

            {application && (
              <span
                className={`rounded-md border px-2.5 py-1 text-[10px] font-bold ${getStatusStyle(application.status)}`}
              >
                {application.status}
              </span>
            )}
          </div>

          <div className="flex flex-1 flex-col justify-center p-5">
            {loading ? (
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <Loader2 size={30} className="animate-spin text-amber-600" />
                <p className="mt-4 text-sm font-semibold">
                  Retrieving application
                </p>
                <p className="mt-1 text-xs text-gray-400">
                  Please wait while we fetch your details.
                </p>
              </div>
            ) : error ? (
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-50">
                  <XCircle size={24} className="text-red-600" />
                </div>
                <h3 className="mt-4 text-base font-bold">
                  Application not retrieved
                </h3>
                <p className="mt-2 max-w-sm text-xs leading-5 text-red-600">
                  {error}
                </p>
                <p className="mt-3 text-[11px] text-gray-400">
                  Check your reference number and try again.
                </p>
              </div>
            ) : application ? (
              <div className="space-y-5">
                <div className="border-b border-gray-200 pb-4">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">
                    Applicant
                  </p>
                  <h3 className="mt-2 text-xl font-black">
                    {application.applicantName}
                  </h3>
                  <p className="mt-1 text-xs text-gray-500">
                    Admission application details
                  </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="bg-white p-4">
                    <div className="flex items-center gap-2 text-gray-400">
                      <UserRound size={15} />
                      <span className="text-[10px] font-bold uppercase tracking-wide">
                        Gender
                      </span>
                    </div>
                    <p className="mt-3 text-sm font-bold">
                      {application.gender}
                    </p>
                  </div>

                  <div className="  p-4">
                    <div className="flex items-center gap-2 text-gray-400">
                      <CalendarDays size={15} />
                      <span className="text-[10px] font-bold uppercase tracking-wide">
                        Date of birth
                      </span>
                    </div>
                    <p className="mt-3 text-sm font-bold">
{dayjs(application.dateOfBirth).format("DD MMMM, YYYY")}
                    </p>
                  </div>
                </div>
<div className=" bg-gradient-to-br from-white via-amber-50/40 to-green-50/50 p-4">
  <div className="flex items-center gap-2">
    {application.status?.toUpperCase() === "ACCEPTED" ? (
      <CircleCheck size={18} className="text-green-600" />
    ) : application.status?.toUpperCase() === "REJECTED" ? (
      <XCircle size={18} className="text-red-600" />
    ) : (
      <Clock3 size={18} className="text-amber-600" />
    )}

    <p className="text-xs font-bold">Admission status</p>
  </div>

  <p className="mt-3 bg-gradient-to-r from-amber-700 via-amber-600 to-green-600 bg-clip-text text-sm font-black text-transparent">
    {application.status}
  </p>

  <p className="mt-1 bg-gradient-to-r from-gray-500 to-gray-700 bg-clip-text text-[11px] leading-5 text-transparent">
    This is the current status of your admission application.
  </p>
</div>

                <div className="flex items-start gap-2 border-l-[3px] border-green-600 bg-green-50 p-3">
                  <ShieldCheck size={16} className="mt-0.5 shrink-0 text-green-700" />
                  <p className="text-[11px] leading-5 text-gray-600">
                    Your application details have been successfully retrieved.
                  </p>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full border border-gray-200 bg-white">
                  <FileText size={27} className="text-amber-600" />
                </div>

                <h3 className="text-lg font-black">
                  Track your application
                </h3>

                <p className="mt-2 max-w-sm text-xs leading-6 text-gray-500">
                  Enter your application reference number to retrieve
                  your child's admission details and current status.
                </p>

                <div className="mt-6 flex items-center gap-2 text-[11px] font-semibold text-gray-400">
                  <AlertCircle size={14} />
                  Waiting for application reference
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      <footer className="mx-auto max-w-6xl border-t border-gray-100 px-5 py-5 text-center">
        <p className="text-[11px] text-gray-400">
          © {new Date().getFullYear()} BADUKSA. All rights reserved.
        </p>
      </footer>
    </main>
  );
}
