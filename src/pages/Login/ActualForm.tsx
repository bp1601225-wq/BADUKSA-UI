import {
  Users,
  KeyRound,
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  ArrowRight,
} from "lucide-react";

import { Button } from "@mui/material";
import { Link } from "react-router-dom";

export function LoginForm({
  handleSubmit,
  roleAccess,
  accessId,
  setAccessId,
  pin,
  setPin,
  email,
  setEmail,
  password,
  setPassword,
  showPassword,
  setShowPassword,
  loading,
}: any) {
  return (
    <>
      <form onSubmit={handleSubmit} className="space-y-6">
        {roleAccess === "PARENT" ? (
          <>
            {/* PARENT ACCESS ID */}
            <div>
              <label className="mb-3 block text-xs font-bold uppercase tracking-wider text-gray-600">
                Parent Access ID
              </label>

              <div className="relative">
                <Users
                  size={17}
                  className="absolute left-0 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type="text"
                  value={accessId}
                  onChange={(e: any) => setAccessId(e.target.value)}
                  placeholder="Enter your parent access ID"
                  required
                  className="h-12 w-full border-b border-gray-300 bg-transparent pl-8 text-sm outline-none transition focus:border-emerald-600"
                />
              </div>
            </div>

            {/* PIN */}
            <div>
              <label className="mb-3 block text-xs font-bold uppercase tracking-wider text-gray-600">
                Security PIN
              </label>

              <div className="relative">
                <KeyRound
                  size={17}
                  className="absolute left-0 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type="password"
                  inputMode="numeric"
                  value={pin}
                  onChange={(e: any) =>
                    setPin(e.target.value.replace(/\D/g, "").slice(0, 6))
                  }
                  placeholder="Enter your PIN"
                  required
                  className="h-12 w-full border-b border-gray-300 bg-transparent pl-8 text-sm outline-none transition focus:border-emerald-600"
                />
              </div>

<div className="mt-5 flex items-center justify-between text-sm">
  <span className="font-medium text-slate-600">
    Don't have a PIN?{" "}
    <Link
      to="/pin-registration"
      className="font-bold text-emerald-700 transition hover:text-emerald-800"
    >
      Create one
    </Link>
  </span>

  <Link
      to="/pin-registration"
    className="font-bold text-emerald-700 transition hover:text-emerald-800"
  >
    Forgot PIN?
  </Link>
</div>
            </div>

            <p className="text-xs leading-6 text-gray-500">
              Your school provides your Parent Access ID and PIN.
              Contact your school if you need assistance.
            </p>
          </>
        ) : (
          <>
            {/* EMAIL */}
            <div>
              <label className="mb-3 block text-xs font-bold uppercase tracking-wider text-gray-600">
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
                  onChange={(e: any) => setEmail(e.target.value)}
                  placeholder={
                    roleAccess === "STAFF"
                      ? "teacher@school.com"
                      : "admin@school.com"
                  }
                  required
                  autoComplete="username"
                  className="h-12 w-full border-b border-gray-300 bg-transparent pl-8 text-sm outline-none transition focus:border-blue-600 placeholder:text-gray-300"
                />
              </div>
            </div>

            {/* PASSWORD */}
            <div>
              <label className="mb-3 block text-xs font-bold uppercase tracking-wider text-gray-600">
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
                  onChange={(e: any) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  required
                  autoComplete="current-password"
                  className="h-12 w-full border-b border-gray-300 bg-transparent pl-8 pr-10 text-sm outline-none transition focus:border-blue-600 placeholder:text-gray-300"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-0 top-1/2 -translate-y-1/2 text-gray-400 hover:text-blue-700"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? (
                    <EyeOff size={18} />
                  ) : (
                    <Eye size={18} />
                  )}
                </button>
              </div>
            </div>
          </>
        )}

        {/* SUBMIT */}
        <Button
          type="submit"
          fullWidth
          disabled={loading}
          endIcon={!loading && <ArrowRight size={18} />}
          sx={{
            mt: "20px !important",
            height: "54px",
            borderRadius: "5px",
            backgroundColor:
              roleAccess === "PARENT" ? "#047857" : "#171717",
            color: "#fff",
            fontSize: "12px",
            fontWeight: 800,
            textTransform: "uppercase",
            letterSpacing: "0.12em",
            boxShadow: "none",
            "&:hover": {
              backgroundColor:
                roleAccess === "PARENT" ? "#065f46" : "#1d4ed8",
              boxShadow: "none",
            },
            "&.Mui-disabled": {
              backgroundColor: "#777",
              color: "#fff",
            },
          }}
        >
          {loading
            ? "Signing in..."
            : roleAccess === "PARENT"
              ? "Access Parent Portal"
              : "Sign in to BADUKSA"}
        </Button>
      </form>
    </>
  );
}