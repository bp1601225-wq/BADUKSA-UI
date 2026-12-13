
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  GraduationCap,
} from "lucide-react";
import { Button } from "@mui/material";
import { toast } from "sonner";
import { authClient } from "../../Authentication/auth-client";
import { handleAxiosError } from "../../components/configuration/API";

interface LoginLocationState {
  email?: string;
  accountCreated?: boolean;
}

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();


  const state = location.state as LoginLocationState | null;

  const [email, setEmail] = useState(state?.email || "");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);






  // Client submit
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();

  try {
    setLoading(true);

    const { error } = await authClient.signIn.email({
      email: email.trim().toLowerCase(),
      password,
    });

    if (error) {
      toast.error(error.status);
      return;
    }

    handleAxiosError(error)

    toast.success("Login successful.");
    navigate("/dashboard", { replace: true });

  } catch (error: any) {
    console.error("Login Error:", error);

    toast.error(
      error.message || "Unable to log in. Please try again."
    );
  } finally {
    setLoading(false);
  }
};

  return (
    <main className="min-h-screen bg-white flex">

      {/* LEFT PANEL */}
      <section className="hidden lg:flex lg:w-[52%] relative bg-[#171717] text-white overflow-hidden flex-col justify-between p-12 xl:p-16">

        {/* Background decoration */}
        <div className="absolute -top-40 -left-40 w-[500px] h-[500px] rounded-full border border-white/[0.06]" />
        <div className="absolute -top-24 -left-24 w-[350px] h-[350px] rounded-full border border-white/[0.06]" />

        <div className="absolute right-0 bottom-0 w-96 h-96 bg-amber-600/10 blur-[120px] rounded-full" />

        {/* Brand */}
        <div className="relative z-10 flex items-center gap-3">
          <div className="w-11 h-11 bg-amber-600 flex items-center justify-center">
            <GraduationCap size={25} className="text-white" />
          </div>

          <div>
            <h1 className="text-xl font-black tracking-[0.16em]">
              BADUKSA
            </h1>
            <p className="text-[9px] uppercase tracking-[0.3em] text-gray-400">
              School Management
            </p>
          </div>
        </div>

        {/* Main content */}
        <div className="relative z-10 max-w-xl py-16">

          <div className="flex items-center gap-3 mb-7">
            <span className="w-9 h-[2px] bg-amber-500" />
            <span className="text-xs font-bold tracking-[0.24em] uppercase text-amber-500">
              Education. Organised.
            </span>
          </div>

          <h2 className="text-5xl font-black leading-[1.12] tracking-tight">
            A better way
            to manage
            <br />
            <span className="text-amber-500">your school.</span>
          </h2>

          <p className="mt-7 text-gray-400 text-base leading-8 max-w-md">
            Bring your school's administration, academics,
            students and everyday operations together in
            one organised platform.
          </p>

          {/* Image */}
          <div className="mt-12 relative h-48 xl:h-56 overflow-hidden border border-white/10">
            <img
              src="https://images.unsplash.com/photo-1562774053-701939374585?w=1200&q=85"
              alt="Modern educational institution"
              className="w-full h-full object-cover opacity-60"
            />

            <div className="absolute inset-0 bg-gradient-to-r from-[#171717]/70 via-transparent to-transparent" />

            <div className="absolute bottom-5 left-6">
              <p className="text-xs uppercase tracking-[0.2em] text-amber-400 font-bold">
                Built for schools
              </p>
              <p className="text-white text-lg font-semibold mt-1">
                Simplify the way you work.
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="relative z-10 flex items-center justify-between text-xs text-gray-500">
          <span>© {new Date().getFullYear()} BADUKSA</span>
          <span>Empowering better school management.</span>
        </div>
      </section>

      {/* RIGHT PANEL */}
      <section className="w-full lg:w-[48%] flex items-center justify-center px-6 py-12 sm:px-12 xl:px-20">

        <div className="w-full max-w-[410px]">

          {/* Mobile brand */}
          <div className="lg:hidden mb-16">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#171717] flex items-center justify-center">
                <GraduationCap className="text-amber-500" size={23} />
              </div>
              <span className="text-xl font-black tracking-[0.15em] text-[#171717]">
                BADUKSA
              </span>
            </div>
          </div>

          {/* Heading */}
          <div className="mb-10">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-amber-700 mb-4">
              Account Access
            </p>

            <h2 className="text-3xl sm:text-[38px] font-black text-[#171717] tracking-tight">
              Welcome back.
            </h2>

            <p className="text-sm text-gray-500 mt-3 leading-6">
              Sign in to access your school management workspace.
            </p>
          </div>

          {/* Account created notice */}
          {state?.accountCreated && (
            <div className="mb-7 border-l-[3px] border-green-600 bg-green-50 px-4 py-3">
              <p className="text-sm font-semibold text-green-800">
                Account created successfully.
              </p>
              <p className="text-xs text-green-700 mt-1">
                You can now sign in using your credentials.
              </p>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">

            {/* Email */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-600 mb-3">
                Email address
              </label>

              <div className="relative">
                <Mail
                  size={17}
                  className="absolute left-0 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@school.com"
                  required
                  autoComplete="email"
                  className="w-full h-12 pl-8 pr-3 border-b border-gray-300 bg-transparent text-sm text-[#171717] outline-none transition focus:border-amber-600 placeholder:text-gray-300"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-600 mb-3">
                Password
              </label>

              <div className="relative">
                <LockKeyhole
                  size={17}
                  className="absolute left-0 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  required
                  autoComplete="current-password"
                  className="w-full h-12 pl-8 pr-10 border-b border-gray-300 bg-transparent text-sm text-[#171717] outline-none transition focus:border-amber-600 placeholder:text-gray-300"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-0 top-1/2 -translate-y-1/2 text-gray-400 hover:text-amber-700 transition"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {/* Submit */}
            <Button
              type="submit"
              fullWidth
              disabled={loading}
              endIcon={!loading && <ArrowRight size={18} />}
              sx={{
                mt: "18px !important",
                height: "54px",
                borderRadius: "2px",
                backgroundColor: "#171717",
                color: "#fff",
                fontSize: "13px",
                textTransform: "uppercase",
                letterSpacing: "0.12em",
                boxShadow: "none",
                "&:hover": {
                  backgroundColor: "#b45309",
                  boxShadow: "none",
                },
                "&.Mui-disabled": {
                  backgroundColor: "#777",
                  color: "#fff",
                },
              }}
            >
              {loading ? "Signing in..." : "Sign in to BADUKSA"}
            </Button>
          </form>

          {/* Bottom note */}
          <div className="mt-12 pt-6 border-t border-gray-100">
            <p className="text-xs text-gray-400 leading-6">
              Your school's digital workspace, securely accessible
              from anywhere.
            </p>
          </div>

        </div>
      </section>
    </main>
  );
};

export default Login;
