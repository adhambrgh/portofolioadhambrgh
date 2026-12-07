"use server";

import { updateHeading as update } from "@/app/admin/(protected)/headings/actions";

export async function updateAwardsHeading(raw: unknown) {
  await update("awards", raw);
}
