import { getContact, listContactLinks } from "@/lib/contact";
import { ContactManager } from "@/components/admin/ContactManager";

export default async function AdminContactPage() {
  let contact: Awaited<ReturnType<typeof getContact>>;
  let links: Awaited<ReturnType<typeof listContactLinks>> = [];
  try {
    [contact, links] = await Promise.all([getContact(), listContactLinks()]);
  } catch (err) {
    return (
      <div className="text-destructive">
        Gagal memuat: {err instanceof Error ? err.message : "kesalahan tak dikenal"}
      </div>
    );
  }

  return <ContactManager contact={contact} links={links} />;
}
