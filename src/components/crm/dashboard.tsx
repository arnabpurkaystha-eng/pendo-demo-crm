import { useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowUpRight,
  ArrowRight,
  Users,
  BriefcaseBusiness,
  DollarSign,
  CalendarDays,
  ChevronDown,
  Plus,
  Check,
  Circle,
  UserPlus,
  CheckCheck,
  Ellipsis,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCrm } from "./crm-context";
import { PageHeading, SectionTitle, Choice, ViewButton, Avatar } from "./shared";
import { DealForm, TaskForm } from "./forms";
import { stages, money } from "@/lib/crm/data";
export function Dashboard() {
  const { visitor, contacts, deals, tasks, toggleTask, activities } = useCrm();
  const [newDeal, setNewDeal] = useState(false);
  const [newTask, setNewTask] = useState(false);
  const [period, setPeriod] = useState("This month");
  const open = deals.filter((d) => d.stage !== "Won");
  const won = deals.filter((d) => d.stage === "Won");
  const total = open.reduce((sum, d) => sum + d.amount, 0);
  const metrics = [
    {
      name: "Open pipeline",
      value: money(total),
      detail: `${open.length} opportunities in progress`,
      icon: DollarSign,
      style: "metric-teal",
    },
    {
      name: "Revenue won",
      value: money(won.reduce((s, d) => s + d.amount, 0)),
      detail: `${won.length} deals closed`,
      icon: ArrowUpRight,
      style: "metric-coral",
    },
    {
      name: "Active deals",
      value: String(open.length).padStart(2, "0"),
      detail: `${new Set(open.map((d) => d.company)).size} companies in your pipeline`,
      icon: BriefcaseBusiness,
      style: "metric-violet",
    },
    {
      name: "Total contacts",
      value: String(contacts.length).padStart(2, "0"),
      detail: `${contacts.filter((c) => c.status === "Active").length} active relationships`,
      icon: Users,
      style: "metric-amber",
    },
  ];
  return (
    <>
      <PageHeading
        eyebrow="YOUR WORKSPACE, AT A GLANCE"
        title={`Good morning, ${visitor?.name.split(" ")[0] ?? "there"} ☀`}
        subtitle="A fresh look at your pipeline. Let’s make good things happen."
      >
        <span className="date-button">
          <CalendarDays />
          December 2026
        </span>
        <Button id="new-deal-dashboard" onClick={() => setNewDeal(true)}>
          <Plus />
          New deal
        </Button>
      </PageHeading>
      <div className="overview-tabs">
        <span className="overview-tab active">Overview</span>
        <span className="text-xs text-muted-foreground flex items-center gap-1.5">
          <span className="sample-dot" />
          Sample data
        </span>
      </div>
      <div className="metric-grid">
        {metrics.map((metric) => (
          <div className="metric-item" key={metric.name}>
            <div className="flex items-center justify-between">
              <span>{metric.name}</span>
              <span className={`metric-icon ${metric.style}`}>
                <metric.icon />
              </span>
            </div>
            <strong>{metric.value}</strong>
            <p>
              <span className="tiny-dot" />
              {metric.detail}
            </p>
            <svg className={`metric-spark ${metric.style}`} viewBox="0 0 90 24" aria-hidden="true">
              <path
                d="M1 21L10 18L20 20L30 11L38 14L48 7L58 10L69 4L78 7L89 1"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
              />
            </svg>
          </div>
        ))}
      </div>
      <div className="dashboard-top">
        <section className="dashboard-section">
          <SectionTitle title="Pipeline performance">
            <Choice
              value={period}
              onChange={setPeriod}
              options={["This month", "Last month"]}
              label="Chart period"
              className="w-32 h-8 text-xs"
            />
          </SectionTitle>
          <div className="chart-summary">
            <strong>{money(total)}</strong>
            <span>Current open pipeline</span>
          </div>
          <div
            className="performance-chart"
            role="img"
            aria-label={`${period} illustrative pipeline trend, sample data`}
          >
            <div className="chart-y">
              <span>$60k</span>
              <span>$45k</span>
              <span>$30k</span>
              <span>$15k</span>
              <span>$0</span>
            </div>
            <svg viewBox="0 0 640 195" preserveAspectRatio="none">
              <defs>
                <linearGradient id="chart-fill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" className="chart-fill-top" />
                  <stop offset="100%" className="chart-fill-bottom" />
                </linearGradient>
              </defs>
              {[10, 52, 94, 136, 178].map((y) => (
                <line key={y} x1="0" y1={y} x2="640" y2={y} className="chart-grid" />
              ))}
              <path
                d={
                  period === "This month"
                    ? "M0 151C28 151 32 136 58 139S94 155 122 123S167 132 194 110S230 128 261 91S299 108 328 72S372 89 400 59S446 75 470 39S521 65 550 28S609 46 640 12L640 190L0 190Z"
                    : "M0 166C90 160 100 135 180 140S250 90 320 115S430 70 490 76S590 35 640 50L640 190L0 190Z"
                }
                fill="url(#chart-fill)"
              />
              <path
                d="M0 161C44 158 54 172 91 151S146 150 191 136S251 150 295 125S365 140 409 113S468 128 520 103S597 115 640 88"
                className="chart-previous"
              />
              <path
                d={
                  period === "This month"
                    ? "M0 151C28 151 32 136 58 139S94 155 122 123S167 132 194 110S230 128 261 91S299 108 328 72S372 89 400 59S446 75 470 39S521 65 550 28S609 46 640 12"
                    : "M0 166C90 160 100 135 180 140S250 90 320 115S430 70 490 76S590 35 640 50"
                }
                className="chart-current"
              />
            </svg>
            <div className="chart-x">
              {["Dec 1", "Dec 5", "Dec 10", "Dec 15", "Dec 20", "Dec 25", "Dec 31"].map((day) => (
                <span key={day}>{period === "This month" ? day : day.replace("Dec", "Nov")}</span>
              ))}
            </div>
          </div>
          <div className="chart-legend">
            <span>
              <i className="legend-current" />
              Open pipeline
            </span>
            <span>
              <i className="legend-previous" />
              Previous period
            </span>
            <small>Illustrative trend</small>
          </div>
        </section>
        <section className="dashboard-section pipeline-summary">
          <SectionTitle title="Deals by stage">
            <Button asChild variant="ghost" size="icon" aria-label="View pipeline">
              <Link to="/deals">
                <ArrowUpRight />
              </Link>
            </Button>
          </SectionTitle>
          <div className="pipeline-total">
            <strong>{deals.length}</strong>
            <span>Total opportunities</span>
          </div>
          <div className="stage-stack">
            {stages.map((stage, index) => (
              <div
                key={stage}
                className={`stage-segment stage-${index}`}
                style={{ flexGrow: Math.max(1, deals.filter((d) => d.stage === stage).length) }}
              />
            ))}
          </div>
          <div className="stage-list">
            {stages.map((stage, index) => {
              const matches = deals.filter((d) => d.stage === stage);
              return (
                <div key={stage}>
                  <span>
                    <i className={`stage-dot stage-${index}`} />
                    {stage}
                    <small>{matches.length}</small>
                  </span>
                  <strong>{money(matches.reduce((s, d) => s + d.amount, 0))}</strong>
                </div>
              );
            })}
          </div>
          <Button asChild variant="outline" className="w-full mt-4">
            <Link to="/deals">
              View full pipeline
              <ArrowRight />
            </Link>
          </Button>
        </section>
      </div>
      <section className="deals-section">
        <SectionTitle title="Deals in focus" detail={`${open.length} open`}>
          <Button asChild variant="ghost" size="sm">
            <Link to="/deals">
              <ViewButton>View all deals</ViewButton>
            </Link>
          </Button>
        </SectionTitle>
        <div className="table-scroll">
          <table className="crm-table">
            <thead>
              <tr>
                <th>Deal / Company</th>
                <th>Contact</th>
                <th>Stage</th>
                <th>Value</th>
                <th>Close date</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {open.slice(0, 3).map((deal, index) => {
                const contact = contacts.find((c) => c.id === deal.contactId);
                return (
                  <tr key={deal.id}>
                    <td>
                      <Link to="/deals" className="company-cell">
                        <span className={`company-mark company-${index}`}>
                          {deal.company.charAt(0)}
                        </span>
                        <span>
                          <strong>{deal.name}</strong>
                          <small>{deal.company}</small>
                        </span>
                      </Link>
                    </td>
                    <td>
                      <span className="contact-cell">
                        <Avatar name={contact?.name ?? deal.company} variant={index} />
                        {contact?.name ?? "Unassigned"}
                      </span>
                    </td>
                    <td>
                      <span className={`stage-label stage-label-${stages.indexOf(deal.stage)}`}>
                        {deal.stage}
                      </span>
                    </td>
                    <td className="font-semibold">{money(deal.amount)}</td>
                    <td className="text-muted-foreground">
                      {new Date(`${deal.closeDate}T12:00:00`).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                      })}
                    </td>
                    <td>
                      <Button asChild variant="ghost" size="icon" aria-label={`Open ${deal.name}`}>
                        <Link to="/deals">
                          <ArrowUpRight />
                        </Link>
                      </Button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
      <div className="dashboard-bottom">
        <section className="dashboard-section">
          <SectionTitle title="Your next moves" detail={`${tasks.filter((t) => !t.done).length}`}>
            <Button
              variant="ghost"
              size="icon"
              aria-label="Add task"
              onClick={() => setNewTask(true)}
            >
              <Plus />
            </Button>
          </SectionTitle>
          {tasks
            .filter((t) => !t.done)
            .slice(0, 3)
            .map((task) => (
              <div key={task.id} className="task-row">
                <Button
                  size="icon"
                  variant="ghost"
                  aria-label={`Complete ${task.title}`}
                  id={`complete-${task.id}`}
                  onClick={() => toggleTask(task.id)}
                  className="task-check"
                >
                  <Circle />
                </Button>
                <div>
                  <strong>{task.title}</strong>
                  <small>{task.company}</small>
                </div>
                <span className="due-label">
                  {task.due === "2026-12-14" ? "Today" : "Upcoming"}
                </span>
              </div>
            ))}
          {tasks.every((t) => t.done) && (
            <p className="py-6 text-sm text-muted-foreground">All caught up. Nice work!</p>
          )}
          <Button asChild variant="ghost" size="sm" className="mt-2 px-0">
            <Link to="/tasks">
              <ViewButton>View all tasks</ViewButton>
            </Link>
          </Button>
        </section>
        <section className="dashboard-section">
          <SectionTitle title="Recent activity">
            <span className="text-xs text-muted-foreground">Latest updates</span>
          </SectionTitle>
          <div className="activity-list">
            {activities.slice(0, 3).map((activity) => (
              <div className="activity-row" key={activity.id}>
                <span
                  className={`activity-icon ${activity.kind === "deal" ? "metric-teal" : activity.kind === "contact" ? "metric-violet" : "metric-amber"}`}
                >
                  {activity.kind === "deal" ? (
                    <BriefcaseBusiness />
                  ) : activity.kind === "contact" ? (
                    <UserPlus />
                  ) : (
                    <CheckCheck />
                  )}
                </span>
                <div>
                  <strong>{activity.text}</strong>
                  <small>{activity.time}</small>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
      {newDeal && <DealForm record={null} close={() => setNewDeal(false)} />}
      {newTask && <TaskForm close={() => setNewTask(false)} />}
    </>
  );
}
