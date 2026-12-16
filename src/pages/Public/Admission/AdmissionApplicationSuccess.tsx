
import {
  ArrowLeft,
  UserRound,
  Users,
  GraduationCap,
  School,
  Phone,
  Mail,
  CalendarDays,
  MapPin,
  Clock3,
  Hash,
  CheckCircle2,
  FileText,
  Section,
} from "lucide-react";

import {
  useNavigate,
  useLocation,
  Navigate,
} from "react-router-dom";
import MotionSection from "../../../utils/MotionSections";
import { Detail, InfoSection } from "../../../utils/utils";

interface AdmissionApplication {
  id: string;
  applicantName: string;
  dateOfBirth: string;
  gender: string;
  parentName: string;
  parentEmail: string;
  parentPhone: string;
  previousSchool: string;
  schoolEmail: string;
  SchoolPhone: string;
  schoolId: string;
  schoolName: string;
  appliedClassId: string | null;
  applicationSource: string;
  status: string;
  createdAt: string;
  updatedAt: string;
  parentAccessId: string;
  applicationNumber: string


}

export default function AdmissionApplicationDetails() {
  const navigate = useNavigate();
  const location = useLocation();

  // Application is passed directly through location.state
  const application: AdmissionApplication | undefined = location.state;

  console.log(`Application is`, application)

  // Prevent access when no application data was passed
  if (!application) {
    return <Navigate to="/admission/apply" replace />;
  }

  const formatDate = (date: string) =>
    new Date(date).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });

  const formatDateTime = (date: string) =>
    new Date(date).toLocaleString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });

  const statusStyles: Record<string, string> = {
    PENDING: "bg-amber-50 text-amber-700",
    APPROVED: "bg-green-50 text-green-700",
    REJECTED: "bg-red-50 text-red-700",
    REVIEWED: "bg-blue-50 text-blue-700",
  };


  return (
    <main className="min-h-screen bg-white text-[#171717]">
      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6">

        {/* Header */}
        <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
          <div>
            <button
              onClick={() => navigate(-1)}
              className="mb-4 flex items-center gap-2 text-xs font-semibold text-gray-500 transition hover:text-amber-700"
            >
              <ArrowLeft size={15} />
              Back to applications
            </button>

            <div className="flex flex-wrap items-center gap-3">
              <h1 className="text-2xl font-black tracking-tight">
                Application details
              </h1>

              <span
                className={`rounded-md px-2.5 py-1 text-[10px] font-bold tracking-wide ${
                  statusStyles[application.status] ||
                  "bg-gray-100 text-gray-600"
                }`}
              >
                {application.status}
              </span>
            </div>

            <p className="mt-1 text-xs text-gray-500">
              Review the information submitted for this admission application.
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-md bg-[#171717] px-3 py-2 text-xs font-semibold text-white">
            <FileText size={15} className="text-amber-500" />
            Admission record
          </div>
        </div>

        {/* Application summary */}
        <div className="mb-7 grid gap-4 border-l-[3px] border-amber-600 bg-[#fafafa] px-4 py-4 sm:grid-cols-3">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
              Applicant
            </p>
            <p className="mt-1 text-base font-bold">
              {application.applicantName}
            </p>
          </div>

               <div className="">
            <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
              ParentAccess ID
            </p>
            <p className="text-indigo-600 text-sm font-bold">
              {application.parentAccessId}
            </p>
          </div>

          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
             Student Application ID
            </p>
            <p className="mt-1 break-all text-sm font-semibold text-violet-700 font-bold">
              {application.applicationNumber}
            </p>
          </div>

          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
              Date submitted
            </p>
            <p className="mt-1 text-sm font-semibold">
              {formatDate(application.createdAt)}
            </p>
          </div>
        </div>

        {/* Details */}
        <div className="grid gap-8 lg:grid-cols-[1fr_300px]">

          {/* Main information */}
          <div className="space-y-8">

            <InfoSection title="Applicant information" icon={UserRound}>
              <Detail
                label="Applicant name"
                value={application.applicantName}
                icon={UserRound}
              />

              <Detail
                label="Date of birth"
                value={formatDate(application.dateOfBirth)}
                icon={CalendarDays}
              />

              <Detail
                label="Gender"
                value={application.gender}
                icon={Users}
              />

              <Detail
                label="Previous school"
                value={application.previousSchool}
                icon={School}
              />
            </InfoSection>

            <InfoSection title="Parent / Guardian information" icon={Users}>
              <Detail
                label="Parent / Guardian name"
                value={application.parentName}
                icon={UserRound}
              />

              <Detail
                label="Phone number"
                value={application.parentPhone}
                icon={Phone}
              />

              <Detail
                label="Email address"
                value={application.parentEmail}
                icon={Mail}
              />
            </InfoSection>

            <InfoSection title="School information" icon={GraduationCap}>
              <Detail
                label="School name"
                value={application.schoolName}
                icon={School}
              />

              <Detail
                label="School phone"
                value={application.SchoolPhone}
                icon={Phone}
              />

              <Detail
                label="School email"
                value={application.schoolEmail}
                icon={Mail}
              />

              {/* <Detail
                label="School ID"
                value={application.schoolId}
                icon={Hash}
              /> */}
            </InfoSection>

          </div>

          {/* Sidebar */}
          <aside className="space-y-6">

            {/* Application status */}
            <section className="border-l-[3px] border-green-600 bg-[#fafafa] p-4">
              <div className="flex items-center gap-2">
                <CheckCircle2 size={17} className="text-green-600" />
                <h3 className="text-sm font-bold">Application received</h3>
              </div>

              <p className="mt-2 text-xs leading-5 text-gray-500">
                This application has been successfully submitted and is
                available in the school's admission records.
              </p>

              <div className="mt-4 border-t border-gray-200 pt-3">
                <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                  Current status
                </p>

                <p className="mt-1 text-sm font-bold">
                  {application.status}
                </p>
              </div>
            </section>

            {/* Admission information */}
            
            <MotionSection>

              <h3 className="mb-3 text-sm font-bold">
                Admission information
              </h3>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <GraduationCap size={17} className="mt-0.5 text-blue-600" />
                  <div>
                    <p className="text-[11px] text-gray-400">
                      Applied class
                    </p>

                    <p className="text-sm font-semibold">
                      {application.appliedClassId || "Not assigned"}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin size={17} className="mt-0.5 text-amber-700" />
                  <div>
                    <p className="text-[11px] text-gray-400">
                      Application source
                    </p>

                    <p className="text-sm font-semibold">
                      {application.applicationSource}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock3 size={17} className="mt-0.5 text-gray-400" />
                  <div>
                    <p className="text-[11px] text-gray-400">
                      Last updated
                    </p>

                    <p className="text-sm font-semibold">
                      {formatDateTime(application.updatedAt)}
                    </p>
                  </div>
                </div>
              </div>
            </MotionSection>


          </aside>
        </div>
      </div>
    </main>
  );
}
