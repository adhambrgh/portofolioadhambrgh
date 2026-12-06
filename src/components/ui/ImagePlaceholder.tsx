"use client";

import { type HTMLAttributes } from "react";
import { cn } from "@/lib/utils";
import { NametagBadge } from "./NametagBadge";

interface ImagePlaceholderProps extends HTMLAttributes<HTMLDivElement> {
  name?: string;
  role?: string;
  className?: string;
  aspectRatio?: string;
}

export function ImagePlaceholder({
  name,
  role,
  className,
  aspectRatio = "aspect-[15/59]",
  ...props
}: ImagePlaceholderProps) {
  // tanpa sticky: peran menempel dipegang LanyardRig (fixed) yang mengukur kotak ini tiap scroll
  return (
    <div className={cn("flex flex-col items-center", aspectRatio, className)} {...props}>
      <NametagBadge name={name} role={role} className="h-full w-full" />
    </div>
  );
}
