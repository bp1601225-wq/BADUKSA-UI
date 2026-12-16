import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  GraduationCap,
  School,
  Users,
  BookOpen,
  ShieldCheck,
} from "lucide-react";
import { Button } from "@mui/material";
import { toast } from "sonner";
import { useAuthStore } from "../../components/ZustandShare/AuthZuts";
import { LeftLoginDecoration } from "./LeftLoginDeco";
import { LoginForm } from "./ActualForm";
import MotionSection from "../../utils/MotionSections";

interface LoginLocationState {
  email?: string;
  accountCreated?: boolean;
}

type RoleAccess = "SCHOOL_ADMIN" | "PARENT" | "STAFF";

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const state = location.state as LoginLocationState | null;

  const [email, setEmail] = useState(state?.email || "");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const [roleAccess, setRoleAccess] =
    useState<RoleAccess>("SCHOOL_ADMIN");

  const [accessId, setAccessId] = useState("");
  const [pin, setPin] = useState("");

  const { Login } = useAuthStore();

  const roles = [
    {
      role: "SCHOOL_ADMIN" as const,
      label: "School Admin",
      description: "Manage your school",
      icon: School,
    },
    {
      role: "PARENT" as const,
      label: "Parent",
      description: "View child's records",
      icon: Users,
    },
    {
      role: "STAFF" as const,
      label: "Teacher / Staff",
      description: "Access your workspace",
      icon: BookOpen,
    },
  ];

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    if (roleAccess === "PARENT") {
      toast.info("Parent authentication is not yet available.");
      return;
    }

    try {
      setLoading(true);

      await Login(email, password);

      navigate("/dashboard", { replace: true });
    } catch (error) {
      // Authentication errors handled by your Zustand store.
    } finally {
      setLoading(false);
    }
  };

  return (
    <MotionSection>
      <main className="flex min-h-screen bg-white">

        {/* LEFT PANEL */}
        <LeftLoginDecoration />

        {/* RIGHT PANEL */}
        <section className="flex w-full items-center justify-center px-6 py-12 sm:px-12 lg:w-[48%] xl:px-16">

          <div className="w-full max-w-[440px]">

            {/* MOBILE BRAND */}
            <div className="mb-12 flex items-center gap-3 lg:hidden">
              <div className="flex h-10 w-10 items-center justify-center bg-[#171717]">
                <GraduationCap size={23} className="text-amber-500" />
              </div>

              <span className="text-xl font-black tracking-[0.15em] text-[#171717]">
                BADUKSA
              </span>
            </div>

            {/* HEADING */}
            <div className="mb-8">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50/70 px-3 py-1.5">
                <ShieldCheck size={14} className="text-blue-700" />
                <span className="text-[10px] font-extrabold uppercase tracking-[0.15em] text-blue-800">
                  Secure Account Access
                </span>
              </div>

              <h2 className="text-3xl font-black tracking-tight text-[#171717] sm:text-[38px]">
                Welcome back.
              </h2>

              <p className="mt-3 text-sm leading-6 text-gray-500">
                Select your account type to continue to BADUKSA.
              </p>
            </div>

            {/* ACCOUNT TYPE */}
            <div className="mb-10 flex gap-2">
              {roles.map(({ role, label, icon: Icon }) => {
                const active = roleAccess === role;

                return (
                  <Button
                    key={role}
                    type="button"
                    onClick={() => {
                      setRoleAccess(role);
                      setPassword("");
                      setPin("");
                    }}
                    variant={active ? "contained" : "outlined"}
                    disableElevation
                    startIcon={<Icon size={16} />}
                    sx={{
                      flex: 1,
                      minWidth: 0,
                      py: 1,
                      px: 1,
                      textTransform: "none",
                      fontSize: "12px",
                      fontWeight: 700,
                      whiteSpace: "nowrap",
                      borderColor: active ? "#059669" : "#e5e7eb",
                      backgroundColor: active ? "#059669" : "#fff",
                      color: active ? "#fff" : "#6b7280",
                      "&:hover": {
                        borderColor: "#059669",
                        backgroundColor: active ? "#047857" : "#ecfdf5",
                      },
                    }}
                  >
                    {label}
                  </Button>
                );
              })}
            </div>

            {/* ACTIVE ACCOUNT */}
            <div className="mb-7 flex items-center gap-3 border-b border-gray-100 pb-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-700">

                {roleAccess === "SCHOOL_ADMIN" ? (
                  <School size={19} />
                ) : roleAccess === "STAFF" ? (
                  <BookOpen size={19} />
                ) : (
                  <Users size={19} />
                )}

              </div>

              <div>
                <h3 className="text-sm font-extrabold text-[#171717]">
                  {roleAccess === "SCHOOL_ADMIN"
                    ? "School Administration"
                    : roleAccess === "STAFF"
                    ? "Teacher / Staff Access"
                    : "Parent Portal"}
                </h3>

                <p className="mt-1 text-xs text-gray-500">
                  {roleAccess === "SCHOOL_ADMIN"
                    ? "Sign in to manage your school."
                    : roleAccess === "STAFF"
                    ? "Access your teaching workspace."
                    : "Access your child's school records."}
                </p>
              </div>
            </div>

            {/* ACCOUNT CREATED */}
            {state?.accountCreated && roleAccess === "SCHOOL_ADMIN" && (
              <div className="mb-6 border-l-[3px] border-green-600 bg-green-50 px-4 py-3">
                <p className="text-sm font-semibold text-green-800">
                  Account created successfully.
                </p>

                <p className="mt-1 text-xs text-green-700">
                  You can now sign in using your credentials.
                </p>
              </div>
            )}

            {/* LOGIN FORM */}
            <LoginForm
              handleSubmit={handleSubmit}
              roleAccess={roleAccess}
              setRoleAccess={setRoleAccess}
              accessId={accessId}
              setAccessId={setAccessId}
              pin={pin}
              setPin={setPin}
              email={email}
              setEmail={setEmail}
              password={password}
              setPassword={setPassword}
              showPassword={showPassword}
              setShowPassword={setShowPassword}
              loading={loading}
            />

            {/* FOOTER */}
            <div className="mt-12 border-t border-gray-100 pt-6">
              <div className="flex items-start gap-3">
                <ShieldCheck
                  size={17}
                  className="mt-0.5 shrink-0 text-emerald-600"
                />

                <p className="text-xs leading-6 text-gray-400">
                  Your school's digital workspace, securely accessible
                  from anywhere.
                </p>
              </div>
            </div>

          </div>
        </section>
      </main>
    </MotionSection>
  );
};

export default Login;