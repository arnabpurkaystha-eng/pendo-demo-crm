import { useState, type FormEvent } from "react";
import { RotateCcw, Check, ExternalLink, Radio, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useCrm } from "./crm-context";
import { PageHeading, SectionTitle, Avatar } from "./shared";
import { visitors } from "@/lib/crm/visitors";
import { validConfig } from "@/lib/crm/pendo";
export function SettingsPage() {
  const {
    visitor,
    selectVisitor,
    storageAvailable,
    config,
    saveConfig,
    pendoStatus,
    pendoError,
    reset,
  } = useCrm();
  const [error, setError] = useState("");
  const [confirm, setConfirm] = useState(false);
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const next = { key: String(form.get("key")).trim(), host: String(form.get("host")).trim() };
    if (!validConfig(next)) {
      setError("Use a valid public application key and an HTTPS Pendo host.");
      return;
    }
    setError("");
    saveConfig(next);
  };
  return (
    <>
      <PageHeading
        eyebrow="YOUR DEMO PLAYGROUND"
        title="Demo settings"
        subtitle="Fictional people. Real interactions. A safe place to explore."
      />
      <section className="settings-section">
        <SectionTitle title="Demo visitors">
          <span className="count-badge">Rotates on refresh</span>
        </SectionTitle>
        <div className="visitor-grid">
          {visitors.map((person, index) => (
            <Button
              key={person.id}
              variant="outline"
              className={`visitor-option ${visitor?.id === person.id ? "visitor-selected" : ""}`}
              onClick={() => selectVisitor(person.id)}
              aria-pressed={visitor?.id === person.id}
            >
              <Avatar name={person.name} variant={index} />
              <span>
                <strong>{person.name}</strong>
                <small>
                  {person.account} · {person.role}
                </small>
              </span>
              {visitor?.id === person.id && <Check className="ml-auto" />}
            </Button>
          ))}
        </div>
        <div className="visitor-metadata">
          <span>
            Visitor ID <code>{visitor?.id ?? "Resolving…"}</code>
          </span>
          <span>
            Account ID <code>{visitor?.accountId ?? "Resolving…"}</code>
          </span>
        </div>
        {!storageAvailable && (
          <p className="text-destructive text-sm mt-3">
            Browser storage is unavailable. Refresh rotation cannot be retained in this tab.
          </p>
        )}
      </section>
      <section className="settings-section">
        <SectionTitle title="Pendo connection">
          <span className="connection-label">
            <span className={`status-dot ${pendoStatus === "Agent ready" ? "status-ready" : ""}`} />
            {pendoStatus}
          </span>
        </SectionTitle>
        <form onSubmit={submit} className="pendo-form" key={config?.key ?? "unconfigured"}>
          <label>
            Public web application key
            <Input
              name="key"
              placeholder="Your Pendo application key"
              required
              defaultValue={config?.key}
            />
          </label>
          <label>
            Agent host
            <Input
              name="host"
              type="url"
              defaultValue={config?.host ?? "https://cdn.pendo.io"}
              required
            />
          </label>
          <Button id="connect-pendo" type="submit">
            <Radio />
            Connect Pendo
          </Button>
        </form>
        {(error || pendoError) && (
          <p role="alert" className="text-sm text-destructive mt-3">
            {error || pendoError}
          </p>
        )}
        <div className="connection-info">
          <ShieldCheck className="size-4 shrink-0" />
          <p>
            Use only your public web key. Demo IDs and action events are sent to Pendo; contact form
            contents are not.
          </p>
        </div>
        <div className="settings-links">
          <a
            href="https://support.pendo.io/hc/en-us/articles/17606930575387-Installation-options-for-a-direct-web-implementation-of-Pendo"
            target="_blank"
            rel="noreferrer"
          >
            Pendo installation
            <ExternalLink className="size-3.5" />
          </a>
          <a href="https://app.pendo.io" target="_blank" rel="noreferrer">
            Open Pendo
            <ExternalLink className="size-3.5" />
          </a>
        </div>
        {pendoStatus === "Agent ready" && (
          <p className="text-sm text-muted-foreground mt-3">
            Agent ready. Confirm event collection, feature tags, guides, and surveys in your Pendo
            account.
          </p>
        )}
      </section>
      <section className="settings-section">
        <SectionTitle title="Sample records" />
        <div className="reset-row">
          <div>
            <h3 className="font-medium text-sm">Start fresh</h3>
            <p className="text-sm text-muted-foreground mt-1">
              Restore fictional CRM records. Events already sent to Pendo are not deleted.
            </p>
          </div>
          <Button variant="outline" onClick={() => setConfirm(true)}>
            <RotateCcw />
            Reset demo
          </Button>
        </div>
        {confirm && (
          <div className="reset-confirm">
            <span className="text-sm">Discard your changes to the sample records?</span>
            <Button variant="outline" onClick={() => setConfirm(false)}>
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={() => {
                reset();
                setConfirm(false);
              }}
            >
              Reset records
            </Button>
          </div>
        )}
      </section>
    </>
  );
}
