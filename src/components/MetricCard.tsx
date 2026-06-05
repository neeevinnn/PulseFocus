import type { LucideIcon } from "lucide-react";

interface MetricCardProps {
  label: string;
  value: string;
  delta: string;
  icon: LucideIcon;
}

export function MetricCard({ label, value, delta, icon: Icon }: MetricCardProps) {
  return (
    <article className="metric-card">
      <div className="metric-icon">
        <Icon size={18} aria-hidden="true" />
      </div>
      <span>{label}</span>
      <strong>{value}</strong>
      <p>{delta}</p>
    </article>
  );
}
