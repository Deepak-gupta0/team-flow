"use client";
import { useTeamFlow } from "@/context/teamflow-context";
import { useEffect, useRef } from "react";
import { UserAvatar } from "../ui/avatar";
import Link from "next/link";
import { Plus, Search } from "lucide-react";

interface WorkspaceHeaderActionsProps {
  projectId?: string;
}

export default function WorkspaceHeaderActions({
  projectId,
}: WorkspaceHeaderActionsProps) {
  const {
    currentUser,
    globalSearch,
    setGlobalSearch,
    openCreateTaskModal,
    showToast,
  } = useTeamFlow();

  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleShare = () => {
    if (typeof window !== "undefined" && navigator.clipboard) {
      try {
        navigator.clipboard.writeText(window.location.href);
      } catch (error) {}
    }
    showToast("Workspace link copied to clipboard");
  };

  return (
    <div className="flex items-center gap-2.5">
      <div className="relative hidden sm:block">
        <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[#8A8FA3]" />
        <input
          ref={searchInputRef}
          type="text"
          value={globalSearch}
          onChange={(e) => setGlobalSearch(e.target.value)}
          placeholder="Search tasks..."
          className="h-9 w-52 rounded-xl border border-[#ECEDF2] bg-[#FAFBFD] pr-10 pl-8 text-[13px] text-[#111827] placeholder:text-[#8A8FA3] focus:border-[#5B4DF0] focus:bg-white focus:outline-none"
        />
        <kbd className="pointer-events-none absolute top-1/2 right-2.5 -translate-y-1/2 rounded border border-[#ECEDF2] bg-white px-1.5 py-0.5 text-[10px] font-medium text-[#8A8FA3]">
          ⌘K
        </kbd>
      </div>

      <button
        type="button"
        onClick={handleShare}
        className="h-9 rounded-xl border border-[#ECEDF2] bg-white px-3.5 text-[13px] font-medium text-[#111827] transition hover:bg-[#F9FAFB]"
      >
        Share
      </button>

      <button
        type="button"
        onClick={() => openCreateTaskModal(projectId)}
        title="Quick create task"
        className="bg-coral-gradient flex h-9 w-9 items-center justify-center rounded-xl text-white shadow-xs transition"
      >
        <Plus className="h-4 w-4" />
      </button>

      <Link
        href="/profile"
        title="Profile & account settings"
        className="rounded-xl transition hover:opacity-90"
      >
        <UserAvatar user={currentUser} size="md" className="rounded-xl" />
      </Link>
    </div>
  );
}
