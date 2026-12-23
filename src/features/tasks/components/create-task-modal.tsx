"use client";

import React, { useEffect, useState } from "react";
import { X } from "lucide-react";
import { useTeamFlow } from "@/context/teamflow-context";
import { Priority, TaskStatus } from "@/types/teamflow";

const STATUSES: TaskStatus[] = ["To Do", "In Progress", "In Review"];

export function CreateTaskModal() {
  const {
    createTaskModalOpen,
    closeCreateTaskModal,
    createTaskDefaultProjectId,
    createTaskDefaultStatus,
    projects,
    users,
    createTask,
  } = useTeamFlow();

  useEffect(() => {
    const onEsckey = (e: KeyboardEvent) => {
      if(e.key === "Escape"){
        e.preventDefault();
        closeCreateTaskModal();
      }
    }
    window.addEventListener("keydown" , onEsckey)
    return () => window.removeEventListener("keydown", onEsckey)
  }, [closeCreateTaskModal])


  const [title, setTitle] = useState("");
  const [assigneeId, setAssigneeId] = useState(users[1]?.id ?? users[0].id);
  const [projectId, setProjectId] = useState(
    createTaskDefaultProjectId ?? projects[0]?.id ?? ""
  );
  const [priority, setPriority] = useState<Priority>("High");
  const [dueDate, setDueDate] = useState("Nov 14, 2026");
  const [status, setStatus] = useState<TaskStatus>(createTaskDefaultStatus);

  if (!createTaskModalOpen) return null;

  const effectiveProjectId =
    projectId || createTaskDefaultProjectId || projects[0]?.id || "";
  const activeProject = projects.find((p) => p.id === effectiveProjectId);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !effectiveProjectId) return;

    await createTask({
      projectId: effectiveProjectId,
      title: title.trim(),
      assigneeId,
      priority,
      status,
      dueDate: dueDate.replace(", 2026", ""),
    });
    setTitle("");
    closeCreateTaskModal();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/25 p-4 backdrop-blur-[1px]">
      <div className="w-full max-w-115 rounded-2xl border border-[#ECEDF2] bg-white p-6 shadow-modal">
        <div className="flex items-start justify-between">
          <div>
            <h2 className="text-[17px] font-semibold text-[#111827]">
              Create task
            </h2>
            <p className="mt-0.5 text-[12px] text-[#8A8FA3]">
              Add a task to {activeProject?.name ?? "your workspace"}.
            </p>
          </div>
          <button
            type="button"
            onClick={closeCreateTaskModal}
            className="flex h-7 w-7 items-center justify-center rounded-full bg-[#F4F5F8] text-[#8A8FA3] transition hover:text-[#111827]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label className="mb-1.5 block text-[12px] font-medium text-[#111827]">
              Title
            </label>
            <input
              type="text"
              required
              autoFocus
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Design empty state for notifications"
              className="h-10 w-full rounded-xl border border-[#ECEDF2] px-3 text-[13px] text-[#111827] placeholder:text-[#8A8FA3] focus:border-[#5B4DF0] focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1.5 block text-[12px] font-medium text-[#111827]">
                Assignee
              </label>
              <select
                value={assigneeId}
                onChange={(e) => setAssigneeId(e.target.value)}
                className="h-10 w-full rounded-xl border border-[#ECEDF2] bg-white px-3 text-[13px] text-[#111827] focus:border-[#5B4DF0] focus:outline-none"
              >
                {users.map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-[12px] font-medium text-[#111827]">
                Project
              </label>
              <select
                value={effectiveProjectId}
                onChange={(e) => setProjectId(e.target.value)}
                className="h-10 w-full rounded-xl border border-[#ECEDF2] bg-white px-3 text-[13px] text-[#111827] focus:border-[#5B4DF0] focus:outline-none"
              >
                {projects
                  .filter((p) => !p.archived)
                  .map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name}
                    </option>
                  ))}
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-[12px] font-medium text-[#111827]">
                Priority
              </label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value as Priority)}
                className="h-10 w-full rounded-xl border border-[#ECEDF2] bg-white px-3 text-[13px] text-[#111827] focus:border-[#5B4DF0] focus:outline-none"
              >
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-[12px] font-medium text-[#111827]">
                Due date
              </label>
              <input
                type="text"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                placeholder="Nov 14, 2026"
                className="h-10 w-full rounded-xl border border-[#ECEDF2] px-3 text-[13px] text-[#111827] focus:border-[#5B4DF0] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-[12px] font-medium text-[#111827]">
              Status
            </label>
            <div className="flex flex-wrap gap-2">
              {STATUSES.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setStatus(s)}
                  className={`rounded-full px-3.5 py-1 text-[12px] font-medium transition ${
                    status === s
                      ? "bg-[#5B4DF0] text-white"
                      : "border border-[#ECEDF2] bg-white text-[#4B5563] hover:bg-[#F4F5F8]"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-end gap-2.5 pt-2">
            <button
              type="button"
              onClick={closeCreateTaskModal}
              className="h-9 rounded-xl border border-[#ECEDF2] bg-white px-4 text-[13px] font-medium text-[#111827] transition hover:bg-[#F9FAFB]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="h-9 rounded-xl bg-[#5B4DF0] px-4 text-[13px] font-medium text-white transition hover:bg-[#4A3CE0]"
            >
              Create task
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
