"use server";

import { getServerSupabase } from "@/lib/supabase/server";
import {
  parseContactInput,
  parseContactLinkInput,
  toContactRow,
  toContactLinkRow,
} from "@/lib/contact";

export async function updateContact(raw: unknown) {
  const input = parseContactInput(raw);
  if (!input) throw new Error("Data kontak tidak valid.");
  const supabase = getServerSupabase();
  const { error } = await supabase.from("contact").upsert(toContactRow(input));
  if (error) throw new Error(error.message);
}

export async function createContactLink(raw: unknown) {
  const input = parseContactLinkInput(raw);
  if (!input) throw new Error("Data link tidak valid.");
  const supabase = getServerSupabase();
  const { error } = await supabase.from("contact_links").insert(toContactLinkRow(input));
  if (error) throw new Error(error.message);
}

export async function updateContactLink(id: string, raw: unknown) {
  const input = parseContactLinkInput(raw);
  if (!input) throw new Error("Data link tidak valid.");
  const supabase = getServerSupabase();
  const { error } = await supabase.from("contact_links").update(toContactLinkRow(input)).eq("id", id);
  if (error) throw new Error(error.message);
}

export async function deleteContactLink(id: string) {
  const supabase = getServerSupabase();
  const { error } = await supabase.from("contact_links").delete().eq("id", id);
  if (error) throw new Error(error.message);
}
