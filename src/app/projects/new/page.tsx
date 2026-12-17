"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Check,
  Globe,
  Lock,
  Rocket,
  X,
  Zap,
  Crown,
  UserRound,
  Info,
} from "lucide-react";
import { useTeamFlow } from "@/context/teamflow-context";
import {
  ProjectCategory,
  ProjectRole,
  ProjectVisibility,
} from "@/types/teamflow";
import { ToastViewport } from "@/components/ui/toast";

const ICON_COLORS = ["#5B4DF0", "#FF7A59", "#10B981", "#F59E0B", "#0EA5E9"];
const CATEGORIES: ProjectCategory[] = [
  "Software & Eng",
  "Design System",
  "Marketing Q4",
  "Operations",
  "Others",
];
/**
 * Full-page Create Project Wizard matching `createProject.png`.
 */

export default function NewProjectWizardPage() {
  const router = useRouter();
  const [errors, setErrors] = useState<string>("");
  const [teamLeads, setTeamLeads] = useState<string[]>([
    "GuptaJi@gmail.com",
    "Hello@gmail.com",
  ]);
  const [userRole, setUserRole] = useState<ProjectRole>("Lead");

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        router.back();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [router]);
  useEffect(() => {
    setErrors("");
    if (teamLeads.length > 1 && userRole === "Lead") {
      setErrors(
        "Max 2 leads are allowed. You are also included as a team lead.",
      );
      return;
    }
    if (teamLeads.length > 2) {
      setErrors("Max 2 leads are allowed.");
      return;
    }
  }, [teamLeads, userRole]);

  const { users, currentUser, createProject, showToast } = useTeamFlow();

  const [name, setName] = useState("Mobile App v2");
  const [projectKey, setProjectKey] = useState("MAV2");
  const [description, setDescription] = useState(
    "Overhaul the native mobile customer journey, onboarding flow, and unified design token system.",
  );
  const [color, setColor] = useState(ICON_COLORS[0]);
  const [leadId, setLeadId] = useState(currentUser.id);
  const [category, setCategory] = useState<ProjectCategory>("Software & Eng");
  const [startDate, setStartDate] = useState("2026-11-01");
  const [dueDate, setDueDate] = useState("2026-12-20");
  const [visibility, setVisibility] = useState<ProjectVisibility>("private");

  const [emailInput, setEmailInput] = useState<string>("");
  const [emails, setEmails] = useState<string[]>([
    "priyanshu@gmail.com",
    "chandan@gmail.com",
  ]);
  const [teamLeadEmailInput, setTeamLeadEmailInput] = useState<string>("");

  const handleRoleChange = useCallback((newRole: ProjectRole) => {
    setUserRole(newRole);
    console.log(userRole);
  }, []);

  const handleAddEmail = useCallback(() => {
    const trimmed = emailInput.trim();
    if (!trimmed || emails.includes(trimmed)) return;
    setEmails((prev) => [...prev, trimmed]);
    setEmailInput("");
  }, [emails, emailInput]);

  const handleAddTeamLeads = useCallback(() => {
    if(errors) return;
    const trimmed = teamLeadEmailInput.trim();
    if (!trimmed || teamLeads.includes(trimmed)) return;
    setTeamLeads((prev) => [...prev, trimmed]);
    setTeamLeadEmailInput("");
  }, [teamLeadEmailInput, teamLeads]);

  const handleNameChange = (val: string) => {
    setName(val);
    const derived = val
      .split(/\s+/)
      .map((w) => w[0])
      .join("")
      .slice(0, 4)
      .toUpperCase();
    if (derived) setProjectKey(derived);
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    const created = await createProject({
      name: name.trim(),
      key: projectKey.trim() || "PRJ",
      description: description.trim(),
      userRole: { userId: currentUser.email, role: userRole },
      color,
      icon: "rocket", //need to be for specified
      memberEmails: emails,
      teamLeadEmails: teamLeads,
      category,
      startDate,
      dueDate,
      visibility,
    });
    console.log(created);
    // router.push(`/projects/${created.id}`);
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#F4F5F8]">
      {/* Minimal Wizard Topbar */}
      <header className="flex items-center justify-between border-b border-[#ECEDF2] bg-white px-6 py-3.5">
        <div className="flex items-center gap-3 text-[13px]">
          <Link
            href="/"
            className="flex items-center gap-2 font-semibold text-[#111827]"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#5B4DF0] text-white">
              <Zap className="h-3.5 w-3.5 fill-current" />
            </span>
            TeamFlow
          </Link>
          <span className="text-[#D1D5DB]">/</span>
          <span className="rounded-lg bg-[#F4F5F8] px-2.5 py-1 text-[12px] font-medium text-[#4B5563]">
            Acme Inc Workspace
          </span>
        </div>

        <div className="flex items-center gap-3 text-[12px] text-[#8A8FA3]">
          <span className="hidden sm:inline">
            Press{" "}
            <kbd className="rounded border border-[#ECEDF2] bg-[#FAFBFD] px-1.5 py-0.5 text-[11px] font-medium text-[#4B5563]">
              ESC
            </kbd>{" "}
            to exit
          </span>
          <Link
            href="/projects"
            className="flex h-8 w-8 items-center justify-center rounded-lg text-[#6B7280] transition hover:bg-[#F4F5F8] hover:text-[#111827]"
          >
            <X className="h-4 w-4" />
          </Link>
        </div>
      </header>

      <main className="mx-auto w-full max-w-190 flex-1 px-4 py-8">
        <div className="mb-6">
          <p className="text-[11px] font-semibold tracking-wider text-[#5B4DF0] uppercase">
            Project Management • Step 1 of 1
          </p>
          <h1 className="mt-1 text-[26px] font-bold tracking-tight text-[#111827]">
            Create a new project
          </h1>
          <p className="mt-1 text-[13px] text-[#6B7280]">
            Configure your project details, access controls, and timeline. You
            can modify these settings at any time.
          </p>
        </div>

        <form
          onSubmit={handleCreate}
          className="space-y-7 rounded-2xl border border-[#ECEDF2] bg-white p-6 shadow-card sm:p-7"
        >
          {/* General Information */}
          <section className="space-y-4">
            <div className="border-b border-[#ECEDF2] pb-3">
              <h2 className="text-[15px] font-semibold text-[#111827]">
                General Information
              </h2>
              <p className="text-[12px] text-[#8A8FA3]">
                Essential identifiers used across tasks, board views, and
                mentions.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-[150px_1fr]">
              <div>
                <p className="mb-1.5 text-[11px] font-semibold text-[#8A8FA3] uppercase">
                  Project Icon{" "}
                  <span className="font-normal lowercase">(optional)</span>
                </p>
                <div className="flex flex-col items-center rounded-2xl border border-dashed border-[#D6D9E6] bg-[#FAFBFD] p-4">
                  <span
                    style={{ backgroundColor: color }}
                    className="flex h-12 w-12 items-center justify-center rounded-2xl text-white shadow-xs"
                  >
                    <Rocket className="h-6 w-6" />
                  </span>
                  <div className="mt-3 flex items-center gap-1.5">
                    {ICON_COLORS.map((c) => (
                      <button
                        key={c}
                        type="button"
                        onClick={() => setColor(c)}
                        style={{ backgroundColor: c }}
                        className={`h-3.5 w-3.5 rounded-full transition ${
                          color === c
                            ? "ring-2 ring-[#5B4DF0] ring-offset-1"
                            : ""
                        }`}
                      />
                    ))}
                  </div>
                  <span className="mt-2 text-[10px] text-[#8A8FA3]">
                    Click to customize
                  </span>
                </div>
              </div>

              <div className="space-y-4">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-[1fr_170px]">
                  <div>
                    <label className="mb-1.5 block text-[12px] font-medium text-[#111827]">
                      Project Name <span className="text-[#E11D48]">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => handleNameChange(e.target.value)}
                      className="h-10 w-full rounded-xl border border-[#ECEDF2] px-3 text-[13px] text-[#111827] focus:border-[#5B4DF0] focus:outline-none"
                    />
                    <p className="mt-1 text-[11px] text-[#8A8FA3]">
                      Name of your project, workspace, or initiative.
                    </p>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-[12px] font-medium text-[#111827]">
                      Project Key <span className="text-[#E11D48]">*</span>
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        required
                        maxLength={6}
                        value={projectKey}
                        onChange={(e) =>
                          setProjectKey(e.target.value.toUpperCase())
                        }
                        className="h-10 w-full rounded-xl border border-[#ECEDF2] pr-9 pl-3 text-[13px] font-semibold text-[#111827] focus:border-[#5B4DF0] focus:outline-none"
                      />
                      <span className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded bg-[#F4F5F8] px-1.5 py-0.5 text-[10px] font-semibold text-[#8A8FA3]">
                        ID
                      </span>
                    </div>
                    <p className="mt-1 text-[11px] text-[#8A8FA3]">
                      Prefix:{" "}
                      <strong className="text-[#111827]">
                        {projectKey || "PRJ"}-101
                      </strong>
                    </p>
                  </div>
                </div>

                <div>
                  <div className="mb-1.5 flex items-center justify-between">
                    <label className="text-[12px] font-medium text-[#111827]">
                      Description{" "}
                      <span className="text-[#8A8FA3]">(optional)</span>
                    </label>
                    <span className="text-[11px] text-[#8A8FA3]">
                      Max 500 characters
                    </span>
                  </div>
                  <textarea
                    rows={3}
                    maxLength={500}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="w-full rounded-xl border border-[#ECEDF2] p-3 text-[13px] text-[#111827] focus:border-[#5B4DF0] focus:outline-none"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* Your role -> Member or Lead */}
          <section className="rounded-xl border border-indigo-200 bg-indigo-50/50 p-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="rounded-full bg-indigo-100 p-2 text-indigo-600">
                <UserRound size={20} />
              </div>

              <div>
                <h3 className="font-semibold text-[15px] text-gray-900">
                  Project Roles (For You)
                </h3>
                <p className="text-xs text-gray-500">
                  Choose your role for this project.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {/* Member */}
              <button
                type="button"
                onClick={() => handleRoleChange("Member")}
                aria-pressed={userRole === "Member"}
                className={`relative flex items-center gap-3 rounded-xl border p-3 text-left transition ${
                  userRole === "Member"
                    ? "border-indigo-500 bg-white ring-1 ring-indigo-500"
                    : "border-gray-200 bg-white hover:border-indigo-300"
                }`}
              >
                <div className="rounded-full bg-indigo-100 p-2 text-indigo-600">
                  <UserRound size={20} />
                </div>

                <div>
                  <p className="font-semibold text-[15px] text-gray-900">
                    Member
                  </p>
                  <p className="text-xs text-gray-500">
                    Work on assigned tasks.
                  </p>
                </div>

                {userRole === "Member" && (
                  <Check
                    className="absolute right-2 top-2 text-indigo-600"
                    size={18}
                  />
                )}
              </button>

              {/* Team Lead */}
              <button
                type="button"
                onClick={() => handleRoleChange("Lead")}
                aria-pressed={userRole === "Lead"}
                className={`relative flex items-center gap-3 rounded-xl border p-3 text-left transition ${
                  userRole === "Lead"
                    ? "border-indigo-500 bg-white ring-1 ring-indigo-500"
                    : "border-gray-200 bg-white hover:border-indigo-300"
                }`}
              >
                <div className="rounded-full bg-amber-100 p-2 text-amber-600">
                  <Crown size={20} />
                </div>

                <div>
                  <p className="font-semibold text-[15px] text-gray-900">
                    Team Lead
                  </p>
                  <p className="text-xs text-gray-500">
                    Manage team and tasks.
                  </p>
                </div>

                {userRole === "Lead" && (
                  <Check
                    className="absolute right-2 top-2 text-indigo-600"
                    size={18}
                  />
                )}
              </button>
            </div>

            <div className="flex items-center gap-2 rounded-lg bg-indigo-100/70 p-3 text-sm text-indigo-800">
              <Info size={17} className="shrink-0" />
              This role selection applies only to you.
            </div>
          </section>

          {/* Ownership & Classification */}
          <section className="space-y-4">
            <div className="border-b border-[#ECEDF2] pb-3">
              <h2 className="text-[15px] font-semibold text-[#111827]">
                Ownership &amp; Classification
              </h2>
              <p className="text-[12px] text-[#8A8FA3]">
                Designate the lead user and organize your project under matching
                tags.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="flex flex-col gap-3">
                <div>
                  <label className="mb-1.5 block text-[12px] font-medium text-[#111827]">
                    Add members by email
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="email"
                      value={emailInput}
                      onChange={(e) => setEmailInput(e.target.value)}
                      placeholder="teammate@acme.com"
                      className="h-9 flex-1 rounded-xl border border-[#ECEDF2] px-3 text-[13px] text-[#111827] placeholder:text-[#8A8FA3] focus:border-[#5B4DF0] focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={handleAddEmail}
                      className="h-9 rounded-xl border border-[#ECEDF2] bg-white px-3.5 text-[12px] font-medium text-[#111827] transition hover:bg-[#F9FAFB]"
                    >
                      Add
                    </button>
                  </div>
                  {emails.length > 0 ? (
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {emails.map((email) => (
                        <span
                          key={email}
                          className="inline-flex items-center gap-1.5 rounded-full bg-[#F4F5F8] px-2.5 py-1 text-[11px] font-medium text-[#4B5563]"
                        >
                          {email}
                          <button
                            type="button"
                            onClick={() =>
                              setEmails((prev) =>
                                prev.filter((item) => item !== email),
                              )
                            }
                            className="text-[#8A8FA3] hover:text-[#111827]"
                          >
                            ×
                          </button>
                        </span>
                      ))}
                    </div>
                  ) : (
                    <div className="py-4.75"></div>
                  )}
                </div>

                <div>
                  <label className="mb-1.5 block text-[12px] font-medium text-[#111827]">
                    Add Team Leads by email (max 2 lead allowed)
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="email"
                      value={teamLeadEmailInput}
                      onChange={(e) => setTeamLeadEmailInput(e.target.value)}
                      placeholder="teammate@acme.com"
                      className="h-9 flex-1 rounded-xl border border-[#ECEDF2] px-3 text-[13px] text-[#111827] placeholder:text-[#8A8FA3] focus:border-[#5B4DF0] focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={handleAddTeamLeads}
                      className="h-9 rounded-xl border border-[#ECEDF2] bg-white px-3.5 text-[12px] font-medium text-[#111827] transition hover:bg-[#F9FAFB]"
                    >
                      Add
                    </button>
                  </div>
                  {teamLeads.length > 0 && (
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      <div className="text-red-600 text-xs">{errors}</div>

                      {teamLeads.map((email) => (
                        <span
                          key={email}
                          className="inline-flex items-center gap-1.5 rounded-full bg-[#F4F5F8] px-2.5 py-1 text-[11px] font-medium text-[#4B5563]"
                        >
                          {email}
                          <button
                            type="button"
                            onClick={() => {
                              setErrors("");
                              setTeamLeads((prev) =>
                                prev.filter((item) => item !== email),
                              );
                            }}
                            className="text-[#8A8FA3] hover:text-[#111827]"
                          >
                            ×
                          </button>
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-[12px] font-medium text-[#111827]">
                  Project Category{" "}
                  <span className="text-[#8A8FA3]">(optional)</span>
                </label>
                <div className="flex flex-wrap gap-2">
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setCategory(cat)}
                      className={`rounded-lg border px-3 py-1.5 text-[12px] font-medium transition ${
                        category === cat
                          ? "border-[#5B4DF0] bg-[#EEEAFF] text-[#5B4DF0]"
                          : "border-[#ECEDF2] bg-white text-[#4B5563] hover:bg-[#F4F5F8]"
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Timeline & Schedule */}
          <section className="space-y-4">
            <div className="border-b border-[#ECEDF2] pb-3">
              <h2 className="text-[15px] font-semibold text-[#111827]">
                Timeline &amp; Schedule
              </h2>
              <p className="text-[12px] text-[#8A8FA3]">
                Optional time range to power Gantt charts and weekly delivery
                metrics.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-[12px] font-medium text-[#111827]">
                  Start Date <span className="text-[#8A8FA3]">(optional)</span>
                </label>
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="h-10 w-full rounded-xl border border-[#ECEDF2] px-3 text-[13px] text-[#111827] focus:border-[#5B4DF0] focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-[12px] font-medium text-[#111827]">
                  Expected Completion Date{" "}
                  <span className="text-[#8A8FA3]">(optional)</span>
                </label>
                <input
                  type="date"
                  value={dueDate}
                  onChange={(e) => setDueDate(e.target.value)}
                  className="h-10 w-full rounded-xl border border-[#ECEDF2] px-3 text-[13px] text-[#111827] focus:border-[#5B4DF0] focus:outline-none"
                />
              </div>
            </div>
          </section>

          {/* Project Visibility */}
          <section className="space-y-3">
            <div>
              <h2 className="text-[15px] font-semibold text-[#111827]">
                Project Visibility <span className="text-[#E11D48]">*</span>
              </h2>
              <p className="text-[12px] text-[#8A8FA3]">
                Determine who can discover tasks and collaborate on this
                project.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => setVisibility("private")}
                className={`flex items-start gap-3 rounded-2xl border p-4 text-left transition ${
                  visibility === "private"
                    ? "border-[#5B4DF0] bg-[#FAF9FF]"
                    : "border-[#ECEDF2] bg-white hover:bg-[#FAFBFD]"
                }`}
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#EEEAFF] text-[#5B4DF0]">
                  <Lock className="h-4 w-4" />
                </span>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <span className="text-[13px] font-semibold text-[#111827]">
                      Private Project
                    </span>
                    {visibility === "private" && (
                      <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#5B4DF0] text-white">
                        <Check className="h-2.5 w-2.5" />
                      </span>
                    )}
                  </div>
                  <span className="mt-1 inline-block rounded-full bg-[#D9F2E6] px-2 py-0.5 text-[10px] font-medium text-[#15803D]">
                    Recommended
                  </span>
                  <p className="mt-1.5 text-[12px] leading-relaxed text-[#6B7280]">
                    Only explicitly invited team members &amp; assigned leads
                    can access boards and tasks.
                  </p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setVisibility("public")}
                className={`flex items-start gap-3 rounded-2xl border p-4 text-left transition ${
                  visibility === "public"
                    ? "border-[#5B4DF0] bg-[#FAF9FF]"
                    : "border-[#ECEDF2] bg-white hover:bg-[#FAFBFD]"
                }`}
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#F4F5F8] text-[#4B5563]">
                  <Globe className="h-4 w-4" />
                </span>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <span className="text-[13px] font-semibold text-[#111827]">
                      Public to Workspace
                    </span>
                    {visibility === "public" && (
                      <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#5B4DF0] text-white">
                        <Check className="h-2.5 w-2.5" />
                      </span>
                    )}
                  </div>
                  <span className="mt-1 inline-block rounded-full bg-[#F4F5F8] px-2 py-0.5 text-[10px] font-medium text-[#6B7280]">
                    Open Access
                  </span>
                  <p className="mt-1.5 text-[12px] leading-relaxed text-[#6B7280]">
                    Anyone in Acme Inc workspace can discover, view roadmaps,
                    and contribute.
                  </p>
                </div>
              </button>
            </div>
          </section>

          {/* Footer actions */}
          <div className="flex flex-wrap items-center justify-end gap-3 border-t border-[#ECEDF2] pt-5">
            <div className="flex items-center gap-2.5">
              <button
                type="submit"
                className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-[#5B4DF0] px-5 text-[13px] font-medium text-white transition hover:bg-[#4A3CE0]"
              >
                Create Project
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </form>
      </main>

      <ToastViewport />
    </div>
  );
}
