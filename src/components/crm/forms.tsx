import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { useCrm } from "./crm-context";
import { Choice } from "./shared";
import { stages, type Contact, type Deal, type Stage } from "@/lib/crm/data";
export function ContactForm({ record, close }: { record: Contact | null; close: () => void }) {
  const { saveContact } = useCrm();
  const [status, setStatus] = useState(record?.status ?? "Lead");
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    saveContact(
      {
        name: String(data.get("name")).trim(),
        email: String(data.get("email")).trim(),
        company: String(data.get("company")).trim(),
        title: String(data.get("title")).trim(),
        status,
      },
      record?.id,
    );
    close();
  };
  return (
    <Dialog
      open
      onOpenChange={(open) => {
        if (!open) close();
      }}
    >
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{record ? "Edit contact" : "New contact"}</DialogTitle>
          <DialogDescription>Fictional contact details only.</DialogDescription>
        </DialogHeader>
        <form onSubmit={submit} className="form-grid">
          <label>
            Full name
            <Input name="name" required pattern=".*\S.*" defaultValue={record?.name} />
          </label>
          <label>
            Email
            <Input name="email" type="email" required defaultValue={record?.email} />
          </label>
          <label>
            Company
            <Input name="company" required pattern=".*\S.*" defaultValue={record?.company} />
          </label>
          <label>
            Job title
            <Input name="title" defaultValue={record?.title} />
          </label>
          <label>
            Status
            <Choice
              label="Contact status"
              value={status}
              onChange={(value) => setStatus(value === "Active" ? "Active" : "Lead")}
              options={["Active", "Lead"]}
            />
          </label>
          <div className="flex justify-end gap-2 mt-3">
            <Button type="button" variant="outline" onClick={close}>
              Cancel
            </Button>
            <Button id="save-contact" type="submit">
              {record ? "Save contact" : "Create contact"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
export function DealForm({ record, close }: { record: Deal | null; close: () => void }) {
  const { contacts, saveDeal } = useCrm();
  const [contactId, setContactId] = useState(record?.contactId ?? contacts[0]?.id ?? "");
  const [stage, setStage] = useState<Stage>(record?.stage ?? "Lead");
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const contact = contacts.find((c) => c.id === contactId);
    if (!contact) return;
    const data = new FormData(event.currentTarget);
    saveDeal(
      {
        name: String(data.get("name")).trim(),
        company: contact.company,
        contactId,
        amount: Number(data.get("amount")),
        closeDate: String(data.get("date")),
        stage,
      },
      record?.id,
    );
    close();
  };
  return (
    <Dialog
      open
      onOpenChange={(open) => {
        if (!open) close();
      }}
    >
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{record ? "Edit deal" : "New deal"}</DialogTitle>
          <DialogDescription>A new opportunity for your pipeline.</DialogDescription>
        </DialogHeader>
        <form onSubmit={submit} className="form-grid">
          <label>
            Deal name
            <Input name="name" required pattern=".*\S.*" defaultValue={record?.name} />
          </label>
          <label>
            Contact
            <Choice
              label="Deal contact"
              value={contactId}
              onChange={setContactId}
              options={contacts.map((c) => c.id)}
              labels={Object.fromEntries(contacts.map((c) => [c.id, `${c.name} · ${c.company}`]))}
            />
          </label>
          <p className="text-xs text-muted-foreground">
            {contacts.find((c) => c.id === contactId)?.name} ·{" "}
            {contacts.find((c) => c.id === contactId)?.company}
          </p>
          <label>
            Amount ($)
            <Input
              name="amount"
              type="number"
              min="0"
              step="1"
              required
              defaultValue={record?.amount}
            />
          </label>
          <label>
            Close date
            <Input
              name="date"
              type="date"
              required
              defaultValue={record?.closeDate ?? "2026-12-21"}
            />
          </label>
          <label>
            Stage
            <Choice
              label="Deal stage"
              value={stage}
              onChange={(value) => {
                const found = stages.find((s) => s === value);
                if (found) setStage(found);
              }}
              options={stages}
            />
          </label>
          <div className="flex justify-end gap-2 mt-3">
            <Button type="button" variant="outline" onClick={close}>
              Cancel
            </Button>
            <Button id="save-deal" type="submit" disabled={!contactId}>
              {record ? "Save deal" : "Create deal"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
export function TaskForm({ close }: { close: () => void }) {
  const { addTask } = useCrm();
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    addTask({
      title: String(data.get("title")).trim(),
      company: String(data.get("company")).trim(),
      due: String(data.get("due")),
    });
    close();
  };
  return (
    <Dialog
      open
      onOpenChange={(open) => {
        if (!open) close();
      }}
    >
      <DialogContent>
        <DialogHeader>
          <DialogTitle>New task</DialogTitle>
          <DialogDescription>Keep your next follow-up on track.</DialogDescription>
        </DialogHeader>
        <form onSubmit={submit} className="form-grid">
          <label>
            Task title
            <Input name="title" required pattern=".*\S.*" />
          </label>
          <label>
            Company
            <Input name="company" required pattern=".*\S.*" />
          </label>
          <label>
            Due date
            <Input name="due" type="date" defaultValue="2026-12-14" required />
          </label>
          <div className="flex justify-end gap-2 mt-3">
            <Button type="button" variant="outline" onClick={close}>
              Cancel
            </Button>
            <Button id="save-task" type="submit">
              Create task
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
