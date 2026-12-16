import { useState } from "react";
import { Circle, CheckCircle2, CalendarDays } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCrm } from "./crm-context";
import { AddButton, Choice, Empty, PageHeading, SectionTitle } from "./shared";
import { TaskForm } from "./forms";
export function TasksPage() {
  const { tasks, toggleTask } = useCrm();
  const [filter, setFilter] = useState("Open tasks");
  const [adding, setAdding] = useState(false);
  const shown = tasks.filter(
    (t) => filter === "All tasks" || (filter === "Completed" ? t.done : !t.done),
  );
  return (
    <>
      <PageHeading
        eyebrow="ONE GOOD STEP AT A TIME"
        title="Tasks & follow-ups"
        subtitle="The little things that move your relationships forward."
      >
        <AddButton id="new-task" onClick={() => setAdding(true)}>
          New task
        </AddButton>
      </PageHeading>
      <div className="list-toolbar">
        <Choice
          value={filter}
          onChange={setFilter}
          options={["Open tasks", "Completed", "All tasks"]}
          label="Filter tasks"
          className="w-44"
        />
        <span className="text-sm text-muted-foreground">
          {tasks.filter((t) => t.done).length} of {tasks.length} completed
        </span>
      </div>
      <SectionTitle title={filter} detail={String(shown.length)} />
      <div>
        {shown.map((task) => (
          <div className="task-row task-row-large" key={task.id}>
            <Button
              variant="ghost"
              size="icon"
              className={task.done ? "text-primary" : "text-muted-foreground"}
              aria-label={`${task.done ? "Reopen" : "Complete"} ${task.title}`}
              onClick={() => toggleTask(task.id)}
            >
              {task.done ? <CheckCircle2 /> : <Circle />}
            </Button>
            <div>
              <strong className={task.done ? "line-through text-muted-foreground" : ""}>
                {task.title}
              </strong>
              <small>{task.company}</small>
            </div>
            <span className="flex items-center gap-2 text-xs text-muted-foreground">
              <CalendarDays className="size-3.5" />
              {task.due}
            </span>
          </div>
        ))}
      </div>
      {!shown.length && <Empty>No tasks here. A little breathing room.</Empty>}
      {adding && <TaskForm close={() => setAdding(false)} />}
    </>
  );
}
