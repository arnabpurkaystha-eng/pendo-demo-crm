import { type ReactNode } from "react";
import { ArrowUpRight, ChevronDown, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
export function Avatar({
  name,
  className,
  variant = 0,
}: {
  name: string;
  className?: string;
  variant?: number;
}) {
  return (
    <span className={cn("avatar", `avatar-${variant % 4}`, className)} aria-label={name}>
      <svg viewBox="0 0 40 40" aria-hidden="true">
        <circle cx="20" cy="16" r="8" className="avatar-face" />
        <path d="M5 40c0-12 6-18 15-18s15 6 15 18" className="avatar-shirt" />
        <path d="M11 15c-2-11 19-13 18 0l-4-3-4 2-6-3z" className="avatar-hair" />
        <circle cx="17" cy="17" r=".7" />
        <circle cx="23" cy="17" r=".7" />
        <path d="M18 21q2 1 4 0" fill="none" stroke="currentColor" strokeWidth=".6" />
      </svg>
    </span>
  );
}
export function Choice({
  value,
  onChange,
  options,
  label,
  className,
  labels,
}: {
  value: string;
  onChange: (value: string) => void;
  options: readonly string[];
  label: string;
  className?: string;
  labels?: Record<string, string>;
}) {
  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger aria-label={label} className={className}>
        <SelectValue placeholder={label} />
      </SelectTrigger>
      <SelectContent>
        {options.map((option) => (
          <SelectItem key={option} value={option}>
            {labels?.[option] ?? option}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
export function PageHeading({
  eyebrow,
  title,
  subtitle,
  children,
}: {
  eyebrow?: string;
  title: string;
  subtitle: string;
  children?: ReactNode;
}) {
  return (
    <div className="page-heading">
      <div>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1>{title}</h1>
        <p className="text-muted-foreground mt-2 text-sm">{subtitle}</p>
      </div>
      <div className="flex flex-wrap items-center gap-2">{children}</div>
    </div>
  );
}
export function SectionTitle({
  title,
  detail,
  children,
}: {
  title: string;
  detail?: string;
  children?: ReactNode;
}) {
  return (
    <div className="section-title">
      <div className="flex items-center gap-2">
        <h2>{title}</h2>
        {detail && <span className="count-badge">{detail}</span>}
      </div>
      {children}
    </div>
  );
}
export function Empty({ children }: { children: ReactNode }) {
  return <div className="py-12 text-center text-sm text-muted-foreground">{children}</div>;
}
export function AddButton({
  children,
  onClick,
  id,
}: {
  children: ReactNode;
  onClick: () => void;
  id: string;
}) {
  return (
    <Button id={id} onClick={onClick}>
      <Plus />
      {children}
    </Button>
  );
}
export function ViewButton({ children }: { children: ReactNode }) {
  return (
    <span className="flex items-center gap-1 text-xs font-medium text-primary">
      {children}
      <ArrowUpRight className="size-3.5" />
    </span>
  );
}
