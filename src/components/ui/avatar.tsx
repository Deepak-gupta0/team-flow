"use client";

import React from "react";
import { User } from "@/types/teamflow";

interface UserAvatarProps {
  user: User;
  size?: "xs" | "sm" | "md" | "lg";
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<UserAvatarProps["size"]>, string> = {
  xs: "h-5 w-5 text-[10px]",
  sm: "h-6 w-6 text-[11px]",
  md: "h-8 w-8 text-xs",
  lg: "h-11 w-11 text-sm",
};

export function UserAvatar({
  user,
  size = "md",
  className = "",
}: UserAvatarProps) {
  return (
    <span
      title={`${user.name} (${user.roleTitle})`}
      style={{
        backgroundColor: user.avatarBg,
        color: user.avatarText,
      }}
      className={`inline-flex shrink-0 items-center justify-center rounded-lg font-semibold select-none ring-2 ring-white ${SIZE_CLASSES[size]} ${className}`}
    >
      {user.initials}
    </span>
  );
}

interface AvatarStackProps {
  users: User[];
  max?: number;
  extraCount?: number;
}

export function AvatarStack({
  users,
  max = 4,
  extraCount,
}: AvatarStackProps) {
  const visible = users.slice(0, max);
  const overflow =
    extraCount !== undefined
      ? extraCount
      : Math.max(0, users.length - visible.length);

  return (
    <div className="flex items-center -space-x-1.5">
      {visible.map((user) => (
        <UserAvatar key={user.id} user={user} size="sm" className="rounded-md" />
      ))}
      {overflow > 0 && (
        <span className="inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-[#EEEAFF] px-1.5 text-[11px] font-semibold text-[#5B4DF0] ring-2 ring-white">
          +{overflow}
        </span>
      )}
    </div>
  );
}
