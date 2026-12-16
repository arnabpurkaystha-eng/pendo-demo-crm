import { useState } from "react";
import { Search, Pencil, Mail, Building2, ArrowUpRight } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useCrm } from "./crm-context";
import { AddButton, Avatar, Choice, Empty, PageHeading, SectionTitle } from "./shared";
import { ContactForm } from "./forms";
import type { Contact } from "@/lib/crm/data";
export function ContactsPage() {
  const { contacts } = useCrm();
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All contacts");
  const [editing, setEditing] = useState<Contact | null | undefined>(undefined);
  const [detail, setDetail] = useState<Contact | null>(null);
  const shown = contacts.filter(
    (c) =>
      `${c.name} ${c.company} ${c.email}`.toLowerCase().includes(search.toLowerCase()) &&
      (status === "All contacts" || c.status === status),
  );
  return (
    <>
      <PageHeading
        eyebrow="PEOPLE FIRST"
        title="Contacts"
        subtitle="Good relationships start with knowing your people."
      >
        <AddButton id="new-contact" onClick={() => setEditing(null)}>
          New contact
        </AddButton>
      </PageHeading>
      <div className="list-toolbar">
        <div className="search-field">
          <Search />
          <Input
            placeholder="Search contacts…"
            aria-label="Search contacts"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <Choice
          label="Filter contact status"
          value={status}
          onChange={setStatus}
          options={["All contacts", "Active", "Lead"]}
          className="w-40"
        />
      </div>
      <SectionTitle title="All relationships" detail={String(shown.length)} />
      <div className="table-scroll">
        <table className="crm-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Company</th>
              <th>Email</th>
              <th>Status</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {shown.map((contact, index) => (
              <tr key={contact.id}>
                <td>
                  <Button
                    variant="ghost"
                    className="contact-name p-0 h-auto justify-start"
                    onClick={() => setDetail(contact)}
                  >
                    <Avatar name={contact.name} variant={index} />
                    <span>
                      <strong>{contact.name}</strong>
                      <small>{contact.title}</small>
                    </span>
                  </Button>
                </td>
                <td>{contact.company}</td>
                <td className="text-muted-foreground">{contact.email}</td>
                <td>
                  <span
                    className={`stage-label ${contact.status === "Active" ? "stage-label-4" : "stage-label-0"}`}
                  >
                    {contact.status}
                  </span>
                </td>
                <td>
                  <Button
                    variant="ghost"
                    size="icon"
                    aria-label={`Edit ${contact.name}`}
                    onClick={() => setEditing(contact)}
                  >
                    <Pencil />
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {!shown.length && <Empty>No contacts match your search.</Empty>}
      </div>
      {detail && (
        <div className="detail-band">
          <div className="flex items-center gap-4">
            <Avatar name={detail.name} className="size-14" />
            <div>
              <h2 className="font-semibold text-lg">{detail.name}</h2>
              <p className="text-muted-foreground text-sm">
                {detail.title} · {detail.company}
              </p>
              <p className="text-sm mt-2">{detail.email}</p>
            </div>
          </div>
          <Button variant="outline" onClick={() => setDetail(null)}>
            Close details
          </Button>
        </div>
      )}
      {editing !== undefined && (
        <ContactForm record={editing} close={() => setEditing(undefined)} />
      )}
    </>
  );
}
