import { getServerSupabase } from "@/lib/supabase/server";
import {
  toContact,
  toContactLink,
  type ContactRow,
  type ContactLinkRow,
} from "@/lib/contactInput";

export {
  parseContactInput,
  parseContactLinkInput,
  toContact,
  toContactRow,
  toContactLink,
  toContactLinkRow,
  CONTACT_ICONS,
} from "@/lib/contactInput";
export type { ContactInput, ContactRow, ContactLinkInput, ContactLinkRow } from "@/lib/contactInput";

export async function getContact() {
  const { data, error } = await getServerSupabase()
    .from("contact")
    .select("*")
    .eq("id", 1)
    .single();
  if (error) throw new Error(error.message);
  return toContact(data as ContactRow);
}

export async function listContactLinks() {
  const { data, error } = await getServerSupabase()
    .from("contact_links")
    .select("*")
    .order("sort_order", { ascending: true });
  if (error) throw new Error(error.message);
  return (data as ContactLinkRow[]).map(toContactLink);
}
