"use client";

import React from "react";
import { CheckCircle2 } from "lucide-react";
import { useTeamFlow } from "@/context/teamflow-context";

export function ToastViewport() {
  const { toast } = useTeamFlow();
  if (!toast) return null;

  return (
    <div className="pointer-events-none fixed bottom-6 left-1/2 z-50 -translate-x-1/2">
      <div className="flex items-center gap-2.5 rounded-xl bg-[#111827] px-4 py-2.5 text-[13px] font-medium text-white shadow-modal">
        <CheckCircle2 className="h-4 w-4 text-[#34D399]" />
        <span>{toast.message}</span>
      </div>
    </div>
  );
}
