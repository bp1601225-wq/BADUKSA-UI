import {
Building2,
CheckCircle2,
GraduationCap,
ShieldCheck,
Sparkles,
TrendingUpDownIcon,
Upload,
X,
} from "lucide-react";

import MotionSection from "../../utils/MotionSections";
import countries from "world-countries";
import { CustomSelect, inputClass, labelClass } from "../../utils/utils";
import { useDropzone } from "react-dropzone";
import { useEffect, useState } from "react";
import { Button } from "@mui/material";
import { useForm, Controller } from "react-hook-form";
import type { SchoolRegistration } from "../../GlobalTypes";
import API, { handleAxiosError } from "../../components/configuration/API";
import { toast } from "sonner";
import { Link, useNavigate } from "react-router-dom";

type SchoolFormValues = Omit<SchoolRegistration, "logo">;

export default function RegisterSchool() {
const [logo, setLogo] = useState<File | null>(null);
const [logoPreview, setLogoPreview] = useState<string | null>(null);

const navigate = useNavigate()

const {
control,
register,
handleSubmit,
formState: { errors, isSubmitting },
} = useForm<SchoolFormValues>({
defaultValues: {
name: "",
email: "",
phone: "",
schoolType: undefined,
country: "GH",
region: "",
city: "",
address: "",
},
});

// School types
const schoolTypes = [
{ value: "BASIC", label: "Basic School" },
{ value: "SECONDARY", label: "Secondary School" },
{ value: "TERTIARY", label: "Tertiary Institution" },
];

// Country options
const countryOptions = countries
.map((country) => ({
value: country.cca2,
label: country.name.common,
}))
.sort((a, b) => a.label.localeCompare(b.label));

// Logo upload
const { open, getRootProps, getInputProps, isDragActive } = useDropzone({
accept: {
"image/png": [".png"],
"image/jpeg": [".jpg", ".jpeg"],
"image/svg+xml": [".svg"],
"image/webp": [".webp"],
},
maxFiles: 1,
maxSize: 2 * 1024 * 1024,
noClick: true,
noKeyboard: true,
onDrop: (files) => {
if (files.length) {
setLogo(files[0]);
}
},
});

// Generate and clean up logo preview URL
useEffect(() => {
if (!logo) {
setLogoPreview(null);
return;
}

const previewUrl = URL.createObjectURL(logo);
setLogoPreview(previewUrl);

return () => URL.revokeObjectURL(previewUrl);
}, [logo]);

// Form submission
const submitRegistration = async (data: SchoolFormValues) => {
try {
const formData = new FormData();

formData.append("name", data.name);
formData.append("email", data.email);
formData.append("phone", data.phone);
formData.append("schoolType", data.schoolType ?? "");
formData.append("country", data.country);
formData.append("region", data.region);
formData.append("city", data.city);
formData.append("address", data.address);

if (logo) {
formData.append("logo", logo);
}
console.log("School Registration Payload:");


const response = await API.post("/schools-register", formData )

console.log(response.data)

toast.success(response.data.message)

const {school:{schoolType, email, name, phone, registrationNumber, id}} = response.data.data

navigate("/registration-sucess", {
  state:{
    schoolType,
    name,
    phone,
    id,
    email,
  registrationNumber,

  }
})

} catch (error) {

handleAxiosError(error)
}
};

return (
<div className="min-h-screen bg-white">
{/* Introduction */}
<section className="relative overflow-hidden border-b border-white/10 bg-[#171717]">
<div className="pointer-events-none absolute -right-24 -top-32 h-80 w-80 rounded-full bg-amber-500/[0.12] blur-3xl" />
<div className="pointer-events-none absolute bottom-0 right-1/4 h-32 w-32 rounded-full bg-amber-400/[0.08] blur-2xl" />

<div className="relative mx-auto max-w-7xl px-6 py-12 md:px-8 md:py-16">
  <MotionSection className="max-w-3xl">
    <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1.5 text-amber-400">
      <Building2 size={15} />

      <span className="text-[11px] font-bold uppercase tracking-[0.16em]">
        BADUKSA School Registration
      </span>
    </div>

    <h1 className="mt-6 max-w-2xl text-4xl font-black leading-[1.12] tracking-tight text-white md:text-5xl">
      Bring your school
      <span className="text-amber-500"> on board.</span>
    </h1>

    <p className="mt-5 max-w-2xl text-sm leading-7 text-slate-300 md:text-base">
      Give your institution a smarter way to manage its daily
      operations. Register with BADUKSA to bring student records,
      academic activities and school administration together in one
      place.
    </p>

    <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-3">
      <div className="flex items-center gap-2.5">
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-amber-500/10 text-amber-400">
          <CheckCircle2 size={16} />
        </span>

        <span className="text-xs font-semibold text-slate-300">
          Simple registration
        </span>
      </div>

      <div className="flex items-center gap-2.5">
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-amber-500/10 text-amber-400">
          <ShieldCheck size={16} />
        </span>

        <span className="text-xs font-semibold text-slate-300">
          Reviewed and approved
        </span>
      </div>

      <div className="flex items-center gap-2.5">
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-amber-500/10 text-amber-400">
          <GraduationCap size={16} />
        </span>

        <span className="text-xs font-semibold text-slate-300">
          Built for schools
        </span>
      </div>
    </div>
  </MotionSection>
</div>
</section>


{/* Claim your school */}



{/* Registration */}
<section className="mx-auto max-w-7xl px-6 py-10 md:px-8 md:py-12">
<div className="grid items-start gap-10 lg:grid-cols-[0.75fr_1.25fr]">
  {/* Information */}
  <MotionSection className="lg:sticky lg:top-8">
    <p className="flex items-center  gap-3 text-xs  uppercase tracking-[0.18em] text-green-700 font-bold border-l-4 p-2 rounded-lg">
      Get Started

      <Sparkles />
      <TrendingUpDownIcon />
    </p>

    <h2 className="mt-2 text-2xl font-black leading-tight text-[#171717]">
      Let's get your school registered.
    </h2>

    <p className="mt-3 text-sm leading-6 text-slate-600">
      Provide your school's basic information and location details.
      Once submitted, your registration will be reviewed by the
      BADUKSA team.
    </p>

    <div className="mt-6 border-t border-slate-200 pt-5">
      <h3 className="text-sm font-bold text-[#171717]">
        What happens next?
      </h3>

      <div className="mt-4 space-y-3 text-sm text-slate-600">
        <p className="flex gap-3">
          <span className="font-bold text-amber-700">01.</span>
          Submit your school details.
        </p>

        <p className="flex gap-3">
          <span className="font-bold text-amber-700">02.</span>
          We review your registration.
        </p>

        <p className="flex gap-3">
          <span className="font-bold text-amber-700">03.</span>
          Receive your registration decision.
        </p>
      </div>
    </div>

    <p className="mt-5 text-sm text-slate-500">
      Already have a registered school?{" "}
      <a
        href="/login"
        className="font-bold text-amber-700 hover:text-amber-800"
      >
        Sign in
      </a>
    </p>
  </MotionSection>

  {/* Form */}
  <MotionSection delay={0.1}>
    <form onSubmit={handleSubmit(submitRegistration)}>
      <div className="border border-slate-200 p-5 md:p-7">
        <div className="border-b border-slate-100 pb-4">
          <h2 className="text-lg font-black text-[#171717]">
            School Information
          </h2>

          <p className="mt-1 text-xs text-slate-500">
            Enter the details of your institution below.
          </p>
        </div>

        {/* School Information */}
        <div className="mt-5">
          <div className="grid gap-4 sm:grid-cols-2">
            {/* School Name */}
            <div className="sm:col-span-2">
              <label className={labelClass}>School Name *</label>

              <input
                {...register("name", {
                  required: "School name is required",
                })}
                placeholder="Enter school name"
                className={inputClass}
              />

              {errors.name && (
                <p className="mt-1 text-xs text-red-500">
                  {errors.name.message}
                </p>
              )}
            </div>

            {/* Email */}
            <div>
              <label className={labelClass}>School Email</label>

              <input
                {...register("email")}
                type="email"
                placeholder="school@example.com"
                className={inputClass}
              />
            </div>

            {/* Phone */}
            <div>
              <label className={labelClass}>Phone Number</label>

              <input
                {...register("phone")}
                type="tel"
                placeholder="Enter phone number"
                className={inputClass}
              />
            </div>

            {/* School Type */}
            <div className="sm:col-span-2">
              <label className={labelClass}>School Type</label>

              <Controller
                name="schoolType"
                control={control}
                render={({ field }) => (
                  <CustomSelect
                    options={schoolTypes}
                    placeholder="Select school type"
                    isSearchable
                    isClearable
                    value={
                      schoolTypes.find(
                        (option) => option.value === field.value
                      ) ?? null
                    }
                    onChange={(option) =>
                      field.onChange(option?.value ?? undefined)
                    }
                  />
                )}
              />
            </div>
          </div>
        </div>

        {/* School Logo */}
        <div className="mt-7 border-t border-slate-100 pt-5">
          <h2 className="text-base font-bold text-[#171717]">
            Upload School Logo
          </h2>

          <p className="mt-1 text-xs text-slate-500">
            Add your institution's logo to personalise your school
            profile.
          </p>

          <div className="mt-4 flex flex-col gap-4 rounded-lg border border-dashed border-slate-300 p-5 sm:flex-row sm:items-center">
            {/* Logo Preview */}
            {logoPreview && (
              <div className="relative flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-slate-200 bg-white p-2">
                <img
                  src={logoPreview}
                  alt="School logo preview"
                  className="h-full w-full object-contain"
                />

                <button
                  type="button"
                  onClick={() => setLogo(null)}
                  className="absolute right-1 top-1 flex h-6 w-6 items-center justify-center rounded-full bg-[#171717] text-white transition hover:bg-red-600"
                  aria-label="Remove logo"
                >
                  <X size={13} />
                </button>
              </div>
            )}

            {/* Upload Area */}
            <div className="flex-1">
              <div
                {...getRootProps()}
                className="rounded-lg"
              >
                <input {...getInputProps()} />

                <p className="text-sm font-bold text-[#171717]">
                  {isDragActive
                    ? "Drop your logo here"
                    : "Choose your school logo"}
                </p>

                <p className="mt-1 text-xs leading-5 text-slate-500">
                  Upload a PNG, JPG, SVG or WEBP image. For best
                  results, use a square logo with a transparent
                  background.
                </p>

                <div className="mt-3">
                  <button
                    type="button"
                    onClick={open}
                    className="inline-flex items-center gap-2 rounded-md bg-[#171717] px-4 py-2.5 text-xs font-bold text-amber-500 transition hover:bg-black"
                  >
                    <Upload size={15} />
                    {logo ? "Change Logo" : "Choose Logo"}
                  </button>

                  <span className="ml-3 text-xs text-slate-400">
                    Maximum size: 2MB
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Location Details */}
        <div className="mt-7 border-t border-slate-100 pt-5">
          <h2 className="text-base font-bold text-[#171717]">
            Location Details
          </h2>

          <p className="mt-1 text-xs text-slate-500">
            Where is your school located?
          </p>
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {/* Country */}
          <div>
            <label className={labelClass}>Country</label>

            <Controller
              name="country"
              control={control}
              render={({ field }) => (
                <CustomSelect
                  options={countryOptions}
                  placeholder="Select country"
                  isSearchable
                  isClearable
                  value={
                    countryOptions.find(
                      (option) => option.value === field.value
                    ) ?? null
                  }
                  onChange={(option) =>
                    field.onChange(option?.value ?? "")
                  }
                />
              )}
            />
          </div>

          {/* Region */}
          <div>
            <label className={labelClass}>Region</label>

            <input
              {...register("region")}
              placeholder="Enter region"
              className={inputClass}
            />
          </div>

          {/* City */}
          <div>
            <label className={labelClass}>City / Town</label>

            <input
              {...register("city")}
              placeholder="Enter city or town"
              className={inputClass}
            />
          </div>

          {/* Address */}
          <div>
            <label className={labelClass}>Physical Address</label>

            <input
              {...register("address")}
              placeholder="Enter school address"
              className={inputClass}
            />
          </div>
        </div>

        {/* Submit */}
        <div className="mt-7 border-t border-slate-100 pt-5">
          <Button
            type="submit"
            variant="contained"
            disabled={isSubmitting}
            sx={{
              backgroundColor: "#d97706",
              color: "#171717",
              textTransform: "none",
              fontSize: "13px",
              fontWeight: 700,
              padding: "10px 18px",
              boxShadow: "none",
              "&:hover": {
                backgroundColor: "#b45309",
                boxShadow: "none",
              },
              "&:disabled": {
                backgroundColor: "#fcd9a5",
                color: "#78716c",
              },
            }}
          >
            {isSubmitting ? "Performing ..." : "Register School"}
          </Button>


<div className="flex justify-between">
      <p className="mt-3 text-xs text-slate-400">
            Your registration will be reviewed before approval.
          </p>


          <Link to = "/claim-school" className="mt-3 text-xs text-green-700 leading-relaxed font-semibold animate-pulse">Already registred but no Adminstrator Account, Click here</Link>
</div>
    
        </div>
      </div>
    </form>
  </MotionSection>
</div>
</section>
</div>
);
}