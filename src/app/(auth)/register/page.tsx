"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AlertCircle, Zap } from "lucide-react";
// import { registerClient } from "@/services/auth-service";
// import { useTeamFlow } from "@/context/teamflow-context";
import { Eye, EyeOff } from "lucide-react";

const page = () => {
  //state variables
  const [fullName, setFullName] = useState("Deep Shah");
  const [email, setEmail] = useState("deep@acme.com");
  const [password, setPassword] = useState("teamflow2026");
  const [confirmPassword, setConfirmPassword] = useState("teamflow2026");
  const [agreed, setAgreed] = useState(false);

  //state variable for show password.
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [showConfirmPassword, setShowConfirmPassword] =
    useState<boolean>(false);

  //email validator
  const emailInvalid =
    email.length > 0 && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const strength = useMemo(() => {
    if (!password.trim() || !fullName.trim()) return 0;
    let score = 1;
    if (password.length > 18) score++;
    if (/[A-Z]/.test(password) || /[0-9]/.test(password)) score++;
    if (password.length >= 12) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;
    return score;
  }, [password]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if(emailInvalid || password.length < 8 || !agreed) return;
    // await registerClient({fullName, email, password});


  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F4F5F8] p-4">
      <div className="grid w-full max-w-240 overflow-hidden rounded-3xl border border-[#ECEDF2] bg-white shadow-modal md:grid-cols-[340px_1fr]">
        {/* Left Dark Indigo Panel */}
        <div
          style={{
            background:
              "linear-gradient(165deg, #16144C 0%, #3E33B5 65%, #5B4DF0 100%)",
          }}
          className="flex flex-col justify-between p-8 text-white"
        >
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-white/15">
                <Zap className="h-4 w-4 fill-current" />
              </span>
              <span className="text-[15px] font-semibold">TeamFlow</span>
            </div>

            <h2 className="mt-12 text-[22px] leading-snug font-bold">
              Ship projects faster, with less chaos.
            </h2>

            <ul className="mt-6 space-y-3 text-[13px] text-white/85">
              <li className="flex items-center gap-2.5">
                <span className="h-2 w-2 rounded-full bg-white/40" />
                Boards, lists &amp; timelines in one place
              </li>
              <li className="flex items-center gap-2.5">
                <span className="h-2 w-2 rounded-full bg-white/40" />
                Free for teams up to 10
              </li>
              <li className="flex items-center gap-2.5">
                <span className="h-2 w-2 rounded-full bg-white/40" />
                Set up in under 2 minutes
              </li>
            </ul>
          </div>

          <p className="mt-10 text-[11px] text-white/60">
            Trusted by 12,000+ teams
          </p>
        </div>

        {/* Right Form */}
        <div className="p-8 sm:p-10">
          <h1 className="text-[22px] font-bold tracking-tight text-[#111827]">
            Create your account
          </h1>
          <p className="mt-1 text-[13px] text-[#8A8FA3]">
            Start your 14-day free trial, no card required.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-[12px] font-medium text-[#111827]">
                  Full name
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="h-10 w-full rounded-xl border border-[#ECEDF2] px-3 text-[13px] text-[#111827] focus:border-[#5B4DF0] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-[12px] font-medium text-[#111827]">
                  Email
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={`h-10 w-full rounded-xl border px-3 text-[13px] text-[#111827] focus:outline-none ${
                    emailInvalid
                      ? "border-[#E11D48]"
                      : "border-[#ECEDF2] focus:border-[#5B4DF0]"
                  }`}
                />
                {emailInvalid && (
                  <p className="mt-1 flex items-center gap-1 text-[11px] text-[#E11D48]">
                    <AlertCircle className="h-3 w-3" />
                    Enter a valid email address
                  </p>
                )}
              </div>

              <div className="relative">
                <label className="mb-1.5 block text-[12px] font-medium text-[#111827]">
                  Password
                </label>
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Min. 8 characters"
                  className="h-10 w-full rounded-xl border border-[#ECEDF2] px-3 text-[13px] text-[#111827] focus:border-[#5B4DF0] focus:outline-none"
                />
                <button
                  className="absolute right-2 bottom-3 -translate-y-1/2 text-[#8A8FA3] hover:text-[#111827] cursor-pointer"
                  onClick={() => setShowPassword((prev) => !prev)}
                >
                  {showConfirmPassword ? (
                    <EyeOff size={15} />
                  ) : (
                    <Eye size={15} />
                  )}
                </button>
              </div>

              <div className="relative">
                <label className="mb-1.5 block text-[12px] font-medium text-[#111827]">
                  Confirm password
                </label>
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Repeat password"
                  className="h-10 w-full rounded-xl border border-[#ECEDF2] px-3 text-[13px] text-[#111827] focus:border-[#5B4DF0] focus:outline-none"
                />
                <button
                  className="absolute right-2 bottom-3 -translate-y-1/2 text-[#8A8FA3] hover:text-[#111827] cursor-pointer"
                  onClick={() => setShowConfirmPassword((prev) => !prev)}
                >
                  {showConfirmPassword ? (
                    <EyeOff size={15} />
                  ) : (
                    <Eye size={15} />
                  )}
                </button>
              </div>
            </div>

            {/* Password strength bar */}
            <div>
              <div className="grid grid-cols-5 gap-1.5">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <div
                    key={idx}
                    className={`h-1 rounded-full ${
                      idx < strength ? "bg-[#10B981]" : "bg-[#ECEDF2]"
                    }`}
                  />
                ))}
              </div>
              <p className="mt-1.5 text-[11px] text-[#8A8FA3]">
                Password strength:{" "}
                <strong className="font-medium text-[#111827]">
                  {strength >= 3 ? "Good" : strength >= 2 ? "Fair" : "Weak"}
                </strong>
              </p>
            </div>

            <label className="flex cursor-pointer items-center gap-2 text-[12px] text-[#4B5563]">
              <input
                type="checkbox"
                checked={agreed}
                onChange={(e) => setAgreed(e.target.checked)}
                className="h-3.5 w-3.5 rounded accent-[#5B4DF0]"
              />
              I agree to the Terms of Service and Privacy Policy
            </label>

            <button
              type="submit"
              className="h-10 w-full rounded-xl bg-[#5B4DF0] text-[13px] font-medium text-white transition hover:bg-[#4A3CE0]"
            >
              Create account
            </button>
          </form>

          <p className="mt-6 text-center text-[12px] text-[#8A8FA3]">
            Already have an account?{" "}
            <Link
              href="/login"
              className="font-medium text-[#5B4DF0] hover:underline"
            >
              Log in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default page;
