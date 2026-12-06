import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatProjectCategory(category: string): string {
  const categories: Record<string, string> = {
    web: "Web Application",
    mobile: "Mobile Application",
    fullstack: "Full Stack",
  };
  return categories[category] || category;
}
