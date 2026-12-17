"use client";

import React from "react";
import { BellOff, CheckSquare, FolderOpen, Lock } from "lucide-react";

interface EmptyStateProps {
  icon: "projects" | "tasks" | "inbox";
  title: string;
  description: string;  
  actionLabel?: string;
  onAction?: () => void;
}

export function EmptyState({
  icon,
  title,
  description,
  actionLabel,
  onAction,
}: EmptyStateProps) {
  const Icon =
    icon === "projects"
      ? FolderOpen
      : icon === "tasks"
      ? CheckSquare
      : BellOff;

  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-[#ECEDF2] bg-white px-6 py-12 text-center shadow-card">
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#EEEAFF] text-[#5B4DF0]">
        <Icon className="h-5 w-5" />
      </div>
      <h3 className="text-[15px] font-semibold text-[#111827]">{title}</h3>
      <p className="mt-1.5 max-w-xs text-[13px] leading-relaxed text-[#8A8FA3]">
        {description}
      </p>
      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="mt-5 rounded-lg bg-[#5B4DF0] px-4 py-2 text-[13px] font-medium text-white transition hover:bg-[#4A3CE0]"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}
