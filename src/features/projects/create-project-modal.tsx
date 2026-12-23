"use client";

import React, { useEffect, useState } from "react";
import { LayoutGrid, Megaphone, Smartphone, X } from "lucide-react";
import { useTeamFlow } from "@/context/teamflow-context";
import { Project } from "@/types/teamflow";

const PROJECT_COLORS = ["#5B4DF0", "#FF7A59", "#10B981", "#0EA5E9", "#E11D48"];

const PROJECT_ICONS: Array<{
  id: Project["icon"];
  label: string;
  Icon: React.ComponentType<{ className?: string }>;
}> = [
  { id: "grid", label: "Grid", Icon: LayoutGrid },
  { id: "smartphone", label: "Mobile", Icon: Smartphone },
  { id: "megaphone", label: "Marketing", Icon: Megaphone },
];

export function CreateProjectModal() {
  const { createProjectModalOpen, setCreateProjectModalOpen, createProject } =
    useTeamFlow();

  useEffect(() => {
    const onEscapeKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setCreateProjectModalOpen(false);
      }
    };

    window.addEventListener("keydown", onEscapeKey);
    return () => window.removeEventListener("keydown", onEscapeKey);
  }, [setCreateProjectModalOpen]);

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [color, setColor] = useState(PROJECT_COLORS[0]);
  const [icon, setIcon] = useState<Project["icon"]>("grid");
  const [emailInput, setEmailInput] = useState("");
  const [emails, setEmails] = useState<string[]>([
    "rahul@acme.com",
    "meera@acme.com",
  ]);

  if (!createProjectModalOpen) return null;

  const handleAddEmail = () => {
    const trimmed = emailInput.trim();
    if (!trimmed || emails.includes(trimmed)) return;
    setEmails((prev) => [...prev, trimmed]);
    setEmailInput("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    await createProject({
      name: name.trim(),
      description: description.trim(),
      color,
      icon,
      memberEmails: emails,
      key: "",
      userRole: {
        userId: "hello",
        role: "Member",
      },
    });
    setName("");
    setDescription("");
    setCreateProjectModalOpen(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/25 p-4 backdrop-blur-[1px]">
      <div className="w-full max-w-115 rounded-2xl border border-[#ECEDF2] bg-white p-6 shadow-modal">
        <div className="flex items-start justify-between">
          <div>
            <h2 className="text-[17px] font-semibold text-[#111827]">
              Create project
            </h2>
            <p className="mt-0.5 text-[12px] text-[#8A8FA3]">
              Set up a new workspace for your team.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setCreateProjectModalOpen(false)}
            className="flex h-7 w-7 items-center justify-center rounded-full bg-[#F4F5F8] text-[#8A8FA3] transition hover:text-[#111827]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label className="mb-1.5 block text-[12px] font-medium text-[#111827]">
              Project name
            </label>
            <input
              type="text"
              required
              autoFocus
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Website Redesign"
              className="h-10 w-full rounded-xl border border-[#5B4DF0] px-3 text-[13px] text-[#111827] placeholder:text-[#8A8FA3] focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-[12px] font-medium text-[#111827]">
              Description
            </label>
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Marketing site refresh for the Q4 launch..."
              className="h-10 w-full rounded-xl border border-[#ECEDF2] px-3 text-[13px] text-[#111827] placeholder:text-[#8A8FA3] focus:border-[#5B4DF0] focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-2 block text-[12px] font-medium text-[#111827]">
              Color &amp; icon
            </label>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                {PROJECT_COLORS.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setColor(c)}
                    style={{ backgroundColor: c }}
                    className={`h-7 w-7 rounded-full transition ${
                      color === c ? "ring-2 ring-[#5B4DF0] ring-offset-2" : ""
                    }`}
                    aria-label={`Select color ${c}`}
                  />
                ))}
              </div>
              <span className="h-5 w-px bg-[#ECEDF2]" />
              <div className="flex items-center gap-1.5">
                {PROJECT_ICONS.map(({ id, label, Icon }) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setIcon(id)}
                    aria-label={label}
                    className={`flex h-8 w-8 items-center justify-center rounded-lg border transition ${
                      icon === id
                        ? "border-[#5B4DF0] bg-[#EEEAFF] text-[#5B4DF0]"
                        : "border-[#ECEDF2] bg-white text-[#6B7280] hover:bg-[#F4F5F8]"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                  </button>
                ))}
              </div>
            </div>
          </div>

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
            {emails.length > 0 && (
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
            )}
          </div>

          <div className="flex items-center justify-end gap-2.5 pt-2">
            <button
              type="button"
              onClick={() => setCreateProjectModalOpen(false)}
              className="h-9 rounded-xl border border-[#ECEDF2] bg-white px-4 text-[13px] font-medium text-[#111827] transition hover:bg-[#F9FAFB]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="h-9 rounded-xl bg-[#5B4DF0] px-4 text-[13px] font-medium text-white transition hover:bg-[#4A3CE0]"
            >
              Create project
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
