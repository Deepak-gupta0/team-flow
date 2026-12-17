import React from "react";
import {
  LayoutGrid,
  Megaphone,
  Palette,
  Rocket,
  Server,
  Smartphone,
} from "lucide-react";
import { Project } from "@/types/teamflow";

interface ProjectIconBadgeProps {
  icon: Project["icon"];
  color: string;
  size?: "sm" | "md" | "lg";
}

export function ProjectIconBadge({
  icon,
  color,
  size = "md",
}: ProjectIconBadgeProps) {
  const Icon =
    icon === "smartphone"
      ? Smartphone
      : icon === "megaphone"
      ? Megaphone
      : icon === "palette"
      ? Palette
      : icon === "server"
      ? Server
      : icon === "rocket"
      ? Rocket
      : LayoutGrid;

  const sizeClass =
    size === "sm"
      ? "h-8 w-8 rounded-lg"
      : size === "lg"
      ? "h-12 w-12 rounded-2xl"
      : "h-9 w-9 rounded-xl";

  const iconClass =
    size === "sm" ? "h-4 w-4" : size === "lg" ? "h-6 w-6" : "h-4 w-4";

  return (
    <span
      style={{ backgroundColor: color }}
      className={`inline-flex shrink-0 items-center justify-center text-white shadow-xs ${sizeClass}`}
    >
      <Icon className={iconClass} />
    </span>
  );
}
