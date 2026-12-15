
import { useEffect, useState } from "react";
import { replace, useLocation, useNavigate } from "react-router-dom";
import {
  CheckCircle2,
  Mail,
  LockKeyhole,
  ArrowRight,
  ShieldCheck,
  Building2,
  Phone,
  GraduationCap,
  Sparkles,
  ChevronRight,
  Eye,
  EyeOff,
  Hash,
} from "lucide-react";
import { Button } from "@mui/material";
import API, { handleAxiosError } from "../../components/configuration/API";
import { toast } from "sonner";
import MotionSection from "../../utils/MotionSections";

interface RegistrationState {
  schoolType: string;
  name: string;
  phone: string;
  id: string;
  email?: string;
  registrationNumber:string

}

const SchoolRegistrationSuccess = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const school = location.state as RegistrationState | null;

  const [email, setEmail] = useState(school?.email ?? "");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

useEffect(() => {
  if (!school?.id) {
    navigate("/", { replace: true });
  }
}, [school, navigate]);

if (!school?.id) {
  return null;
}
 

const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();

  if (!school) {
    navigate("/", {
      replace:true
    }
    )
  }

  try {
    const response = await API.post("/school-admin-account", {
      name: school?.name,
      schoolId: school?.id,
      email,
      password,
    });

    toast.success(response.data.message || "Administrator account created successfully.");

    console.log(response.data);

  } catch (error: any) {
    console.error("Account creation failed:", error);

toast.error(error.response.data.error)

  }
};



  return (
    <main className="min-h-screen  px-5 py-12 md:py-16">
      <div className="mx-auto w-full max-w-5xl">

        {/* Brand */}
        <div className="mb-10 flex items-center justify-center">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#171717] text-amber-500">
              <GraduationCap size={21} />
            </div>
            <span className="text-lg font-black tracking-tight text-[#171717]">
              BADUKSA
            </span>
          </div>
        </div>

        {/* Success Banner */}
        <section className="relative overflow-hidden rounded-2xl bg-[#171717] px-6 py-9 text-white shadow-xl shadow-black/10 md:px-10 md:py-11">
          <div className="pointer-events-none absolute -right-20 -top-28 h-80 w-80 rounded-full bg-amber-600/20 blur-[90px]" />
          <div className="pointer-events-none absolute -bottom-32 left-1/3 h-64 w-64 rounded-full bg-amber-500/10 blur-[80px]" />

          <div className="relative z-10 flex flex-col items-start gap-6 sm:flex-row sm:items-center">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-green-400/20 bg-green-400/10 text-green-400">
              <CheckCircle2 size={34} strokeWidth={1.8} />
            </div>

            <div>
              <div className="mb-3 flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-green-400" />
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-green-400">
                  Registration successful
                </p>
              </div>

              <h1 className="text-2xl font-black tracking-tight sm:text-3xl md:text-4xl">
                Welcome aboard, {school.name}.
              </h1>

              <p className="mt-3 max-w-xl text-sm leading-6 text-gray-400">
                Your school has been registered with BADUKSA. You're one step
                closer to managing your school's operations from one place.
              </p>
            </div>
          </div>

          <div className="relative z-10 mt-8 flex items-center gap-2 border-t border-white/10 pt-5 text-xs text-gray-400">
            <Sparkles size={15} className="text-amber-500" />
            <span>Let's get your school workspace ready.</span>
          </div>
        </section>

        {/* Main Content */}
        <div className="mt-8 grid gap-7 lg:grid-cols-[0.85fr_1.15fr]">

          {/* School Details */}
    <MotionSection delay={0.1} className="h-fit">
  <section className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow duration-300 hover:shadow-md md:p-7">

    <div className="absolute left-0 top-0 h-1 w-full bg-gradient-to-r from-blue-600 via-amber-500 to-green-500" />

    <div className="mb-6">
      <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-amber-700">
        Your registration
      </p>

      <h2 className="mt-2 text-xl font-black tracking-tight text-[#171717]">
        School overview
      </h2>

      <p className="mt-1 text-sm text-slate-500">
        Here are the details submitted during registration.
      </p>
    </div>

    <div className="rounded-xl border border-slate-100 bg-slate-50 p-4">
      <div className="flex items-center gap-3">
        <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-[#171717] text-amber-500">
          <Building2 size={22} />
        </div>

        <div className="min-w-0">
          <p className="truncate text-base font-bold text-[#171717]">
            {school.name}
          </p>
          <p className="mt-0.5 text-xs text-slate-500">
            Registered school
          </p>
        </div>
      </div>
    </div>

    <div className="mt-6 divide-y divide-slate-100">

      <div className="flex items-center justify-between gap-4 py-4">
        <div className="flex items-center gap-3">
          <GraduationCap size={18} className="text-blue-700" />
          <span className="text-sm text-slate-500">School type</span>
        </div>
        <span className="text-right text-sm font-semibold text-slate-900">
          {school.schoolType}
        </span>
      </div>

      <div className="flex items-center justify-between gap-4 py-4">
        <div className="flex items-center gap-3">
          <Phone size={17} className="text-blue-700" />
          <span className="text-sm text-slate-500">Phone number</span>
        </div>
        <span className="text-right text-sm font-semibold text-slate-900">
          {school.phone}
        </span>
      </div>

      <div className="flex items-center justify-between gap-4 py-4">
        <div className="flex items-center gap-3">
          <Hash size={17} className="text-blue-700" />
          <span className="text-sm text-slate-500">Registration number</span>
        </div>
        <span className="max-w-[170px] break-all text-right text-xs font-bold text-slate-900">
          {school.registrationNumber}
        </span>
      </div>

      <div className="flex items-center justify-between gap-4 py-4">
        <div className="flex items-center gap-3">
          <Mail size={17} className="text-blue-700" />
          <span className="text-sm text-slate-500">School email</span>
        </div>
        <span className="max-w-[180px] break-all text-right text-xs font-semibold text-slate-900">
          {school.email}
        </span>
      </div>

      {/* <div className="flex items-center justify-between gap-4 py-4">
        <div className="flex items-center gap-3">
          <ShieldCheck size={17} className="text-blue-700" />
          <span className="text-sm text-slate-500">Registration ID</span>
        </div>
        <span className="max-w-[150px] break-all text-right text-xs text-slate-500">
          {school.id}
        </span>
      </div> */}

    </div>

    <div className="mt-5 rounded-xl border border-green-100 bg-green-50/60 p-4">
      <div className="flex items-start gap-3">
        <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-green-100 text-green-700">
          <ShieldCheck size={18} />
        </div>

        <div>
          <p className="text-sm font-bold text-green-900">
            Registration received
          </p>
          <p className="mt-1 text-xs leading-5 text-slate-600">
            Your school registration is in our system. These details will be
            used to set up your administrator account.
          </p>
        </div>
      </div>
    </div>

  </section>
</MotionSection>

          {/* Administrator Form */}
          <section className=" border border-gray-200/80 bg-white p-6  md:p-8">
            <div className="mb-7">
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-amber-50 text-amber-700">
                <LockKeyhole size={21} />
              </div>

              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-amber-700">
                Almost there
              </p>

              <h2 className="mt-2 text-2xl font-black tracking-tight text-[#171717]">
                Create your admin account
              </h2>

              <p className="mt-2 text-sm leading-6 text-gray-500">
                Set up your login credentials to access and manage your
                school's BADUKSA workspace.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">

              {/* Email */}
              <div>
                <label className="mb-2 block text-xs font-bold text-gray-700">
                  Administrator email address
                </label>

                <div className="relative">
                  <Mail
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  />

                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="admin@school.com"
                    required
                    className="w-full rounded-xl border border-gray-200 bg-[#fafafa] py-3.5 pl-11 pr-4 text-sm text-[#171717] outline-none transition placeholder:text-gray-400 focus:border-amber-600 focus:bg-white focus:ring-4 focus:ring-amber-600/10"
                  />
                </div>
              </div>

              {/* Password */}
          <div>
  <label className="mb-2 block text-xs font-bold text-gray-700">
    Create password
  </label>

  <div className="relative">
    <LockKeyhole
      size={18}
      className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
    />

    <input
      type={showPassword ? "text" : "password"}
      value={password}
      onChange={(e) => setPassword(e.target.value)}
      placeholder="Enter a strong password"
      required
      minLength={8}
      className="w-full rounded-xl border border-gray-200 bg-[#fafafa] py-3.5 pl-11 pr-12 text-sm text-[#171717] outline-none transition placeholder:text-gray-400 focus:border-amber-600 focus:bg-white focus:ring-4 focus:ring-amber-600/10"
    />

    <button
      type="button"
      onClick={() => setShowPassword(!showPassword)}
      className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 transition hover:text-amber-700"
      aria-label={showPassword ? "Hide password" : "Show password"}
    >
      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
    </button>
  </div>

  <p className="mt-2 text-xs text-gray-400">
    Your password must contain at least 8 characters.
  </p>
</div>
              <Button
                type="submit"
                fullWidth
                variant="contained"
                endIcon={<ArrowRight size={17} />}
                sx={{
                  background: "linear-gradient(110deg, #171717 0%, #29231b 100%)",
                  color: "#fff",
                  padding: "14px",
                  textTransform: "none",
                  fontWeight: 700,
                  fontSize: "14px",
                  borderRadius: "10px",
                  boxShadow: "none",
                  "&:hover": {
                    background: "linear-gradient(110deg, #29231b 0%, #171717 100%)",
                    boxShadow: "none",
                  },
                }}
              >
                Create administrator account
              </Button>
            </form>

            <div className="mt-6 flex gap-3 rounded-xl border border-amber-100 bg-amber-50/50 p-4">
              <ShieldCheck size={19} className="mt-0.5 shrink-0 text-amber-700" />
              <p className="text-xs leading-5 text-gray-600">
                Your credentials will secure access to your school's
                administrative workspace. Keep your password private.
              </p>
            </div>
          </section>
        </div>

        {/* Footer */}
        <footer className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-gray-200 pt-6 text-xs text-gray-400 sm:flex-row">
          <p>© {new Date().getFullYear()} BADUKSA. All rights reserved.</p>

          <p className="flex items-center gap-1">
            Powered by BADUKSA <ChevronRight size={13} />
          </p>
        </footer>
      </div>
    </main>
  );
};

export default SchoolRegistrationSuccess;
