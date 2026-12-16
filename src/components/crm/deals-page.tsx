import { useState } from "react";
import { Search, Pencil, Building2, CalendarDays } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useCrm } from "./crm-context";
import { AddButton, Choice, PageHeading, Empty } from "./shared";
import { DealForm } from "./forms";
import { stages, money, type Deal } from "@/lib/crm/data";
export function DealsPage() {
  const { deals, moveDeal } = useCrm();
  const [search, setSearch] = useState("");
  const [editing, setEditing] = useState<Deal | null | undefined>(undefined);
  return (
    <>
      <PageHeading
        eyebrow="EVERY OPPORTUNITY COUNTS"
        title="Your pipeline"
        subtitle="From first hello to a deal worth celebrating."
      >
        <AddButton id="new-deal" onClick={() => setEditing(null)}>
          New deal
        </AddButton>
      </PageHeading>
      <div className="list-toolbar">
        <div className="search-field">
          <Search />
          <Input
            placeholder="Search deals…"
            aria-label="Search deals"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <span className="text-sm text-muted-foreground">
          {deals.length} opportunities · {money(deals.reduce((s, d) => s + d.amount, 0))}
        </span>
      </div>
      <div className="pipeline-board">
        {stages.map((stage, index) => {
          const shown = deals.filter(
            (d) =>
              d.stage === stage &&
              `${d.name} ${d.company}`.toLowerCase().includes(search.toLowerCase()),
          );
          return (
            <section key={stage} className="pipeline-column">
              <header>
                <span className={`stage-dot stage-${index}`} />
                <h2>{stage}</h2>
                <span className="count-badge">{shown.length}</span>
              </header>
              <p className="column-total">{money(shown.reduce((s, d) => s + d.amount, 0))}</p>
              {shown.map((deal) => (
                <article key={deal.id} className="deal-card">
                  <div className="flex justify-between gap-2">
                    <h3>{deal.name}</h3>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="size-7 shrink-0"
                      aria-label={`Edit ${deal.name}`}
                      onClick={() => setEditing(deal)}
                    >
                      <Pencil />
                    </Button>
                  </div>
                  <p className="flex items-center gap-1.5 text-xs text-muted-foreground mt-2">
                    <Building2 className="size-3.5" />
                    {deal.company}
                  </p>
                  <strong className="block text-xl mt-5 mb-4">{money(deal.amount)}</strong>
                  <p className="flex items-center gap-1.5 text-xs text-muted-foreground mb-4">
                    <CalendarDays className="size-3.5" />
                    {deal.closeDate}
                  </p>
                  <Choice
                    value={deal.stage}
                    label={`Stage for ${deal.name}`}
                    options={stages}
                    onChange={(value) => {
                      const next = stages.find((s) => s === value);
                      if (next) moveDeal(deal.id, next);
                    }}
                  />
                </article>
              ))}
              {!shown.length && <Empty>No deals</Empty>}
            </section>
          );
        })}
      </div>
      {editing !== undefined && <DealForm record={editing} close={() => setEditing(undefined)} />}
    </>
  );
}
