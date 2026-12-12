"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, Zap } from "lucide-react";
import { loginClient } from "@/services/auth-service";
import { useTeamFlow } from "@/context/teamflow-context";

/**
 * Login page matching `01Login.png`.
 */
export default function LoginPage() {
  const router = useRouter();
  const { showToast } = useTeamFlow();

  const [email, setEmail] = useState("deep@acme.com");
  const [password, setPassword] = useState("supersecret123");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await loginClient({ email, password, rememberMe });
    showToast("Signed in to TeamFlow");
    router.push("/");
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F4F5F8] p-4">
      <div className="grid w-full max-w-[920px] overflow-hidden rounded-[24px] border border-[#ECEDF2] bg-white shadow-modal md:grid-cols-2">
        {/* Left Form */}
        <div className="p-8 sm:p-10">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#5B4DF0] text-white">
              <Zap className="h-4 w-4 fill-current" />
            </span>
            <span className="text-[15px] font-semibold text-[#111827]">
              TeamFlow
            </span>
          </div>

          <h1 className="mt-8 text-[24px] font-bold tracking-tight text-[#111827]">
            Welcome back
          </h1>
          <p className="mt-1 text-[13px] text-[#8A8FA3]">
            Log in to pick up where you left off.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label className="mb-1.5 block text-[12px] font-medium text-[#111827]">
                Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-10 w-full rounded-xl border border-[#5B4DF0] px-3 text-[13px] text-[#111827] focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-[12px] font-medium text-[#111827]">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="h-10 w-full rounded-xl border border-[#ECEDF2] pr-10 pl-3 text-[13px] text-[#111827] focus:border-[#5B4DF0] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute top-1/2 right-3 -translate-y-1/2 text-[#8A8FA3] hover:text-[#111827]"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between text-[12px]">
              <label className="flex cursor-pointer items-center gap-2 text-[#4B5563]">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="h-3.5 w-3.5 rounded accent-[#5B4DF0]"
                />
                Remember me
              </label>
              <button
                type="button"
                onClick={() =>
                  showToast("Password reset link sent to your email")
                }
                className="font-medium text-[#5B4DF0] hover:underline"
              >
                Forgot password?
              </button>
            </div>

            <button
              type="submit"
              className="h-10 w-full rounded-xl bg-[#5B4DF0] text-[13px] font-medium text-white transition hover:bg-[#4A3CE0]"
            >
              Log in
            </button>

            <button
              type="button"
              onClick={() => router.push("/")}
              className="flex h-10 w-full items-center justify-center gap-2 rounded-xl border border-[#ECEDF2] bg-white text-[13px] font-medium text-[#111827] transition hover:bg-[#FAFBFD]"
            >
              Continue with Google
            </button>
          </form>

          <p className="mt-6 text-center text-[12px] text-[#8A8FA3]">
            Don&apos;t have an account?{" "}
            <Link
              href="/register"
              className="font-medium text-[#5B4DF0] hover:underline"
            >
              Sign up
            </Link>
          </p>
        </div>

        {/* Right Testimonial Gradient Panel */}
        <div
          style={{
            background:
              "linear-gradient(155deg, #5B4DF0 0%, #6D5DF6 55%, #C874B2 100%)",
          }}
          className="relative hidden flex-col justify-end p-8 text-white md:flex"
        >
          <div className="rounded-2xl bg-white/15 p-6 backdrop-blur-sm">
            <p className="text-[15px] leading-relaxed font-medium">
              &ldquo;TeamFlow cut our standups in half. The board is so calm my
              team actually uses it.&rdquo;
            </p>
            <p className="mt-4 text-[12px] text-white/80">
              Priya Nair — Product Lead, Acme
            </p>
          </div>
          <div className="mt-4 flex items-center gap-1.5">
            <span className="h-1.5 w-6 rounded-full bg-white" />
            <span className="h-1.5 w-4 rounded-full bg-white/40" />
            <span className="h-1.5 w-4 rounded-full bg-white/40" />
          </div>
        </div>
      </div>
    </div>
  );
}
