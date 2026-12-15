
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  UserRound,
  Users,
  GraduationCap,
  CalendarDays,
  Phone,
  Mail,
  School,
  ArrowRight,
  Loader2,
  AlertCircle,
  Globe2,
  BookOpen,
  ShieldCheck,
} from "lucide-react";

import API, { handleAxiosError } from "../../components/configuration/API";

import {useForm} from "react-hook-form"
import MotionSection from "../../utils/MotionSections";
import { ErrorText, inputClass, labelClass } from "../../utils/utils";
import type { AdmissionAppication } from "../../GlobalTypes";
import { toast } from "sonner";


interface SchoolData {
  id: string;
  name: string;
  logo?: string;
  schoolType?: string;
  country?: string;
}

const ChildrenAdmission = () => {
  const { id } = useParams<{ id: string }>();

  const [school, setSchool] = useState<SchoolData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<boolean>(false);


  const navigate = useNavigate()



// REACT HOOK FORM

const {register, handleSubmit, formState:{errors, isSubmitting}} = useForm<AdmissionAppication>()

const SubmitApplication = async (data:AdmissionAppication) => {

  try {

 

const AdmissionPayload = {
  schoolId:id,
  ...data
}



// console.log(AdmissionPayload)

const response = await API.post("/apply-school-admissions", AdmissionPayload)

toast.success(response.data.message)

console.log(response.data.data)


navigate ("/admission-application-success",
  {
    state:response.data.data
  }
)

console.log(response.data.data)

 } catch (error){
    handleAxiosError(error)
  }

} 


  useEffect(() => {
    const GetSchool = async () => {
      try {
        setLoading(true);
        setError(false);

        const response = await API.get(`/school/${id}`);
        setSchool(response.data.data);
      } catch (error) {
        setError(true);
        handleAxiosError(error);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      GetSchool();
    } else {
      setLoading(false);
      setError(true);
    }
  }, [id]);


  return (
    <div className="min-h-screen bg-white px-4 py-5 md:px-7">
      <div className="mx-auto max-w-6xl">

        {/* Page heading */}
        <div className="mb-6 border-b border-slate-200 pb-4">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-700">
            <GraduationCap size={17} />
            School Admissions
          </div>

          <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-[#171717]">
            Admission Application
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Complete the application form to apply for admission.
          </p>
        </div>

        {/* Main layout */}
        <div className="grid items-start gap-8 lg:grid-cols-[300px_minmax(0,1fr)]">

          {/* LEFT: School information */}
          <aside className="lg:sticky lg:top-5">

            {loading ? (
              <div className="flex items-center gap-2 py-5 text-sm text-slate-500">
                <Loader2 size={18} className="animate-spin text-amber-600" />
                Loading school information...
              </div>
            ) : error ? (
              <div className="border-l-4 border-red-500 py-3 pl-3">
                <div className="flex items-center gap-2 text-sm font-bold text-red-700">
                  <AlertCircle size={18} />
                  School unavailable
                </div>
                <p className="mt-1 text-xs text-slate-500">
                  We could not retrieve this school's information.
                </p>
              </div>
            ) : school ? (
              <div className="border-l-4 rounded-lg border-green-600 pl-4">

                <p className="mb-4 text-xs font-bold uppercase tracking-widest text-green-700">
                  Your selected school
                </p>

                {/* Logo */}
                <div className="mb-4 flex h-20 w-20 items-center justify-center border border-slate-200 bg-white">
                  {school.logo ? (
                    <img
                      src={`${import.meta.env.VITE_API_URL}${school.logo}`}
                      alt={school.name}
                      className="h-full w-full object-contain p-2"
                    />
                  ) : (
                    <School size={34} className="text-amber-600" />
                  )}
                </div>

                <h2 className="text-xl font-extrabold leading-tight text-[#171717]">
                  {school.name}
                </h2>

                <div className="mt-4 space-y-3 border-t border-slate-200 pt-4">

                  {school.schoolType && (
                    <div className="flex items-start gap-3">
                      <BookOpen size={17} className="mt-0.5 shrink-0 text-amber-600" />
                      <div>
                        <p className="text-[11px] font-semibold uppercase text-slate-400">
                          School Type
                        </p>
                        <p className="text-sm font-semibold text-[#171717]">
                          {school.schoolType}
                        </p>
                      </div>
                    </div>
                  )}

                  {school.country && (
                    <div className="flex items-start gap-3">
                      <Globe2 size={17} className="mt-0.5 shrink-0 text-green-700" />
                      <div>
                        <p className="text-[11px] font-semibold uppercase text-slate-400">
                          Country
                        </p>
                        <p className="text-sm font-semibold text-[#171717]">
                          {school.country}
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Information notice */}
                <div className="mt-6 border-t border-slate-200 pt-4">
                  <div className="flex items-start gap-2">
                    <ShieldCheck size={18} className="mt-0.5 shrink-0 text-green-700" />
                    <div>
                      <p className="text-xs font-bold text-[#171717]">
                        Applying directly to the school
                      </p>
                      <p className="mt-1 text-xs leading-5 text-slate-500">
                        Your application will be submitted to the school you selected.
                      </p>
                    </div>
                  </div>
                </div>

              </div>
            ) : null}
          </aside>

          {/* RIGHT: Admission form */}

          <form onSubmit={handleSubmit(SubmitApplication)}>
          <MotionSection className="min-w-0">

            {/* Applicant information */}
            <div className="border-l-4 rounded-lg border-blue-600 pl-4">
              <div className="mb-4 flex items-center gap-2">
                <UserRound size={19} className="text-amber-700" />
                <h2 className="text-sm font-extrabold text-[#171717]">
                  Applicant Information
                </h2>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">

                <div className="sm:col-span-2">
                  <label className={labelClass}>Applicant Full Name</label>
                  <input
                  {...register("applicantName",{
                    required:"applicant name is required"
                  })}
                    type="text"
                    placeholder="Enter student's full name"
                    className={inputClass}
                  />
{errors && 
<ErrorText text = {errors.applicantName?.message}
/>
}
                </div>

                <div>
                  <label className={labelClass}>Date of Birth</label>
                  <div className="relative">
                    <CalendarDays
                      size={16}
                      className="absolute left-3 top-3 text-slate-400"
                    />
                    <input
                    {...register("dateOfBirth", {
                      required:"applicants date of birth is required"
                    })}
                      type="date"
                      className={`${inputClass} pl-9`}
                    />
{errors && 
<ErrorText text = {errors.dateOfBirth?.message}
/>
} 
                  </div>
                </div>

                <div>
                  <label className={labelClass}>Gender</label>
                  <select className={inputClass} 
                  {...register("gender",{
                    required:"Applicant must be either Male or a female"
                  })}
                  defaultValue="">
                    <option value="" disabled>Select gender</option>
                    <option value="MALE">Male</option>
                    <option value="FEMALE">Female</option>
                  </select>
{errors && 
<ErrorText text = {errors.gender?.message}
/>
} 
                </div>

              </div>
            </div>

            {/* Parent information */}
            <div className="mt-7 border-l-4 border-green-600 pl-4">
              <div className="mb-4 flex items-center gap-2">
                <Users size={19} className="text-green-700" />
                <h2 className="text-sm font-extrabold text-[#171717]">
                  Parent / Guardian Information
                </h2>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">

                <div className="sm:col-span-2">
                  <label className={labelClass}>
                    Parent / Guardian Full Name
                  </label>
                  <input
                  {...register("parentName", {
                    required:"Parent or Guardian full name is required"
                  })}
                    type="text"
                    placeholder="Enter parent or guardian name"
                    className={inputClass}
                  />

                  {errors && 
<ErrorText text = {errors.parentName?.message}
/>
} 
     
                </div>

                <div>
                  <label className={labelClass}>Phone Number</label>
                  <div className="relative">
                    <Phone
                      size={16}
                      className="absolute left-3 top-3 text-slate-400"
                    />
                    <input
{...register("parentPhone",{
  required:"Parents / Guardian Contact is required"
})}
              type="tel"
                      placeholder="e.g. 024 000 0000"
                      className={`${inputClass} pl-9`}
                    />
                  </div>
                  

                  {errors && 
<ErrorText text = {errors.parentPhone?.message}
/>
} 
     

                </div>

                <div>
                  <label className={labelClass}>
                    Email Address <span className="font-normal text-slate-400">(Optional)</span>
                  </label>
                  <div className="relative">
                    <Mail
                      size={16}
                      className="absolute left-3 top-3 text-slate-400"
                    />
                    <input
{...register("parentEmail",{
  required:"Parents / Guardian email is required"
})}
       


                      type="email"
                      placeholder="example@email.com"
                      className={`${inputClass} pl-9`}
                    />
                  </div>

                                    {errors && 
<ErrorText text = {errors.parentEmail?.message}
/>
} 
     

                </div>

              </div>
            </div>

            {/* Academic information */}
            <div className="mt-7 border-l-4 rounded-lg border-amber-600 pl-4">
              <div className="mb-4 flex items-center gap-2">
                <School size={19} className="text-amber-700" />
                <h2 className="text-sm font-extrabold text-[#171717]">
                  Academic Information
                </h2>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">

                <div>
                  <label className={labelClass}>
                    Previous School <span className="font-normal text-slate-400">(Optional)</span>
                  </label>
                  <input
                  {...register("previousSchool",{
  required:"Previous School is required"
})}
       
                    type="text"
                    placeholder="Enter previous school"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>Class Applying For (optional)</label>
                  <select className={inputClass} defaultValue="">
                    <option value="" disabled>Select class</option>
                  </select>
                </div>

              </div>
            </div>

            {/* Submit */}
            <div className="mt-7 flex flex-col justify-between gap-3 border-t border-slate-200 pt-4 sm:flex-row sm:items-center">

              <p className="max-w-sm text-xs leading-5 text-slate-500">
                Ensure all information provided is accurate before submitting.
              </p>

              <button
                type="submit"
                disabled={loading || error || !school}
                className="flex items-center justify-center gap-2 rounded-lg bg-[#171717] px-6 py-3 text-sm font-bold text-white transition hover:bg-amber-700 disabled:cursor-not-allowed disabled:opacity-40"
              >
                {isSubmitting ? "Submitting .... " : "Submit Application" }
                {/* <ArrowRight size={17} /> */}
              </button>

            </div>
          </MotionSection>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ChildrenAdmission;
