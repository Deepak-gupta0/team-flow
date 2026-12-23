"use client";

import { UserAvatar } from "@/components/ui/avatar";
import { PriorityBadge, StatusBadge } from "@/components/ui/badges";
import { useTeamFlow } from "@/context/teamflow-context";
import { useTaskDrawer } from "@/hooks/use-task-drawer";
import { Priority, TaskStatus } from "@/types/teamflow";
import { Bell, Calendar, Check, ImageIcon, Link2, Plus, X } from "lucide-react";
import { useEffect, useState } from "react";

const STATUSES: TaskStatus[] = ["To Do", "In Progress", "In Review", "Done"];
const PRIORITIES: Priority[] = ["Low", "Medium", "High"];

export default function TaskDetailDrawer() {
  const { activeTaskId, closeTask } = useTaskDrawer();
  const {
    tasks,
    users,
    currentUser,
    getUserById,
    updateTaskUi,
    toggleSubtask,
    addComment,
    showToast,
  } = useTeamFlow();

   useEffect(() => {
    const onEscapeKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeTask();
      }
    };

    window.addEventListener("keydown", onEscapeKey);

    return () => window.removeEventListener("keydown", onEscapeKey);
  }, [closeTask]);

  const [commentInput, setCommentInput] = useState("");
  const [newSubtaskTitle, setNewSubtaskTitle] = useState("");
  const [addingSubtask, setAddingSubtask] = useState(false);

  if (!activeTaskId) return null;
  const task = tasks.find((t) => t.id === activeTaskId);
  if (!task) return null;

  const assignee = getUserById(task.assigneeId);
  const completedSubtasks = task.subtasks.filter((s) => s.completed).length;
  const totalSubtasks = task.subtasks.length;
  const subtaskPct =
    totalSubtasks > 0
      ? Math.round((completedSubtasks / totalSubtasks) * 100)
      : 0;

  const handleCopyLink = () => {
    if (typeof window !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href).catch(() => {});
    }
  };

  const handleAddComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentInput.trim()) return;
    await addComment(task.id, commentInput);
    setCommentInput("");
  };

  const handleAddSubtask = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSubtaskTitle.trim()) return;
    await updateTaskUi(task.id, {
      subtasks: [
        ...task.subtasks,
        {
          id: `st-${Date.now()}`,
          completed: false,
          title: newSubtaskTitle.trim(),
        },
      ],
    });
  };

   return (
    <div className="fixed inset-0 z-40 flex justify-end bg-black/20 backdrop-blur-[1px]">
      {/* Click outside backdrop */}
      <div className="flex-1" onClick={closeTask} />

      {/* 480px Right Drawer matching 08TaskDetailDrawer.png & 16StyleGuide.png */}
      <aside className="flex h-full w-full max-w-120 flex-col border-l border-[#ECEDF2] bg-white shadow-modal">
        {/* Top bar */}
        <div className="flex items-center justify-between border-b border-[#ECEDF2] px-6 py-4">
          <span className="inline-flex items-center rounded-full bg-[#D9F2E6] px-2.5 py-0.5 text-[11px] font-semibold text-[#15803D]">
            {task.key}
          </span>
          <div className="flex items-center gap-1.5 text-[#8A8FA3]">
            <button
              type="button"
              onClick={() => showToast(`Subscribed to ${task.key} updates`)}
              title="Watch task"
              className="flex h-8 w-8 items-center justify-center rounded-lg transition hover:bg-[#F4F5F8] hover:text-[#111827]"
            >
              <Bell className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleCopyLink}
              title="Copy task link"
              className="flex h-8 w-8 items-center justify-center rounded-lg transition hover:bg-[#F4F5F8] hover:text-[#111827]"
            >
              <Link2 className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={closeTask}
              title="Close drawer"
              className="flex h-8 w-8 items-center justify-center rounded-lg transition hover:bg-[#F4F5F8] hover:text-[#111827]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Scrollable body */}
        <div className="flex-1 space-y-6 overflow-y-auto px-6 py-5">
          <div>
            <h2 className="text-[20px] leading-snug font-semibold text-[#111827]">
              {task.title}
            </h2>

            {/* 2x2 Metadata grid */}
            <div className="mt-5 grid grid-cols-2 gap-4">
              <div>
                <p className="mb-1.5 text-[11px] font-medium text-[#8A8FA3]">
                  Status
                </p>
                <select
                  value={task.status}
                  onChange={(e) =>
                    updateTaskUi(task.id, {
                      status: e.target.value as TaskStatus,
                    })
                  }
                  aria-label="Task status"
                  className="mb-1.5 block w-full rounded-lg border border-[#ECEDF2] bg-[#FAFBFD] px-2.5 py-1.5 text-[12px] font-medium text-[#111827] focus:border-[#5B4DF0] focus:outline-none"
                >
                  {STATUSES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
                <StatusBadge status={task.status} />
              </div>

              <div>
                <p className="mb-1.5 text-[11px] font-medium text-[#8A8FA3]">
                  Assignee
                </p>
                <div className="flex items-center gap-2">
                  <UserAvatar user={assignee} size="sm" />
                  <select
                    value={task.assigneeId}
                    onChange={(e) =>
                      updateTaskUi(task.id, { assigneeId: e.target.value })
                    }
                    aria-label="Task assignee"
                    className="w-full rounded-lg border border-[#ECEDF2] bg-[#FAFBFD] px-2 py-1.5 text-[12px] font-medium text-[#111827] focus:border-[#5B4DF0] focus:outline-none"
                  >
                    {users.map((u) => (
                      <option key={u.id} value={u.id}>
                        {u.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <p className="mb-1.5 text-[11px] font-medium text-[#8A8FA3]">
                  Priority
                </p>
                <div className="flex items-center gap-2">
                  <PriorityBadge priority={task.priority} />
                  <select
                    value={task.priority}
                    onChange={(e) =>
                      updateTaskUi(task.id, {
                        priority: e.target.value as Priority,
                      })
                    }
                    aria-label="Task priority"
                    className="rounded-lg border border-[#ECEDF2] bg-white px-2 py-1 text-[11px] text-[#4B5563] focus:border-[#5B4DF0] focus:outline-none"
                  >
                    {PRIORITIES.map((p) => (
                      <option key={p} value={p}>
                        {p}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <p className="mb-1.5 text-[11px] font-medium text-[#8A8FA3]">
                  Due date
                </p>
                <div className="flex items-center gap-1.5 text-[13px] font-medium text-[#111827]">
                  <Calendar className="h-3.5 w-3.5 text-[#8A8FA3]" />
                  <span>{task.dueDate}, 2026</span>
                </div>
              </div>
            </div>
          </div>

          {/* Description */}
          <div>
            <p className="mb-2 text-[12px] font-semibold text-[#111827]">
              Description
            </p>
            <textarea
              rows={3}
              value={task.description}
              onChange={(e) =>
                updateTaskUi(task.id, { description: e.target.value })
              }
              className="w-full resize-none rounded-xl border border-[#ECEDF2] bg-[#FAFBFD] p-3 text-[13px] leading-relaxed text-[#374151] focus:border-[#5B4DF0] focus:bg-white focus:outline-none"
            />
          </div>

          {/* Subtasks */}
          <div>
            <div className="mb-2 flex items-center justify-between">
              <p className="text-[12px] font-semibold text-[#111827]">
                Subtasks{" "}
                <span className="font-normal text-[#8A8FA3]">
                  {completedSubtasks} of {totalSubtasks}
                </span>
              </p>
              <button
                type="button"
                onClick={() => setAddingSubtask((v) => !v)}
                className="text-[12px] font-medium text-[#5B4DF0] hover:underline"
              >
                + Add
              </button>
            </div>

            {totalSubtasks > 0 && (
              <div className="mb-3 h-1.5 w-full overflow-hidden rounded-full bg-[#ECEDF2]">
                <div
                  style={{ width: `${subtaskPct}%` }}
                  className="h-full rounded-full bg-[#5B4DF0] transition-all"
                />
              </div>
            )}

            <div className="space-y-2">
              {task.subtasks.map((st) => (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => toggleSubtask(task.id, st.id)}
                  className="flex w-full items-center gap-2.5 rounded-lg px-1 py-1 text-left transition hover:bg-[#F4F5F8]"
                >
                  <span
                    className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border transition ${
                      st.completed
                        ? "border-[#5B4DF0] bg-[#5B4DF0] text-white"
                        : "border-[#D1D5DB] bg-white"
                    }`}
                  >
                    {st.completed && <Check className="h-2.5 w-2.5" />}
                  </span>
                  <span
                    className={`text-[13px] ${
                      st.completed
                        ? "text-[#8A8FA3] line-through"
                        : "text-[#111827]"
                    }`}
                  >
                    {st.title}
                  </span>
                </button>
              ))}
            </div>

            {addingSubtask && (
              <form onSubmit={handleAddSubtask} className="mt-2 flex gap-2">
                <input
                  type="text"
                  autoFocus
                  value={newSubtaskTitle}
                  onChange={(e) => setNewSubtaskTitle(e.target.value)}
                  placeholder="Subtask title..."
                  className="h-8 flex-1 rounded-lg border border-[#ECEDF2] px-2.5 text-[12px] focus:border-[#5B4DF0] focus:outline-none"
                />
                <button
                  type="submit"
                  className="h-8 rounded-lg bg-[#5B4DF0] px-3 text-[12px] font-medium text-white"
                >
                  Add
                </button>
              </form>
            )}
          </div>

          {/* Attachments */}
          {/* <div>
            <p className="mb-2 text-[12px] font-semibold text-[#111827]">
              Attachments
            </p>
            <div className="flex flex-wrap items-center gap-2">
              {task.attachments.map((att) => (
                <span
                  key={att.id}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#ECEDF2] bg-white px-3 py-1.5 text-[12px] font-medium text-[#111827]"
                >
                  <ImageIcon className="h-3.5 w-3.5 text-[#5B4DF0]" />
                  {att.name}
                </span>
              ))}
              <button
                type="button"
                onClick={() =>
                  updateTaskUi(task.id, {
                    attachments: [
                      ...task.attachments,
                      {
                        id: `att-${Date.now()}`,
                        name: `spec-v${task.attachments.length + 2}.png`,
                        sizeLabel: "920 KB",
                        type: "image",
                      },
                    ],
                  })
                }
                className="inline-flex items-center gap-1 rounded-xl border border-dashed border-[#D1D5DB] px-3 py-1.5 text-[12px] font-medium text-[#8A8FA3] transition hover:border-[#5B4DF0] hover:text-[#5B4DF0]"
              >
                <Plus className="h-3.5 w-3.5" />
                Add
              </button>
            </div>
          </div> */}

          {/* Comments */}
          <div>
            <p className="mb-3 text-[12px] font-semibold text-[#111827]">
              Comments{" "}
              <span className="font-normal text-[#8A8FA3]">
                {task.comments.length}
              </span>
            </p>

            <div className="space-y-3">
              {task.comments.map((cmt) => {
                const author = getUserById(cmt.authorId);
                return (
                  <div
                    key={cmt.id}
                    className="flex gap-2.5 rounded-xl border border-[#ECEDF2] bg-[#FAFBFD] p-3"
                  >
                    <UserAvatar user={author} size="sm" />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between">
                        <span className="text-[12px] font-semibold text-[#111827]">
                          {author.name}
                        </span>
                        <span className="text-[11px] text-[#8A8FA3]">
                          {cmt.createdAtLabel}
                        </span>
                      </div>
                      <p className="mt-1 text-[12px] leading-relaxed text-[#374151]">
                        {cmt.content}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <form onSubmit={handleAddComment} className="mt-3 space-y-2">
              <div className="flex items-center gap-2.5 rounded-xl border border-[#ECEDF2] bg-white px-3 py-2 focus-within:border-[#5B4DF0]">
                <UserAvatar user={currentUser} size="sm" />
                <input
                  type="text"
                  value={commentInput}
                  onChange={(e) => setCommentInput(e.target.value)}
                  placeholder="Write a comment..."
                  className="flex-1 text-[13px] text-[#111827] placeholder:text-[#8A8FA3] focus:outline-none"
                />
              </div>
              <div className="flex justify-end">
                <button
                  type="submit"
                  className="rounded-xl bg-[#5B4DF0] px-4 py-1.5 text-[12px] font-medium text-white transition hover:bg-[#4A3CE0]"
                >
                  Comment
                </button>
              </div>
            </form>
          </div>
        </div>
      </aside>
    </div>
  );
}
