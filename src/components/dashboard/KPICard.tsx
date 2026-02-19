import { ReactNode } from "react";
import { LucideIcon } from "lucide-react";

interface KPICardProps {
  label: string;
  value: string | number;
  icon?: LucideIcon;
  trend?: { value: number; positive: boolean };
  variant?: "default" | "green" | "yellow" | "red" | "primary";
  large?: boolean;
  children?: ReactNode;
}

export function KPICard({ label, value, icon: Icon, trend, variant = "default", large = false, children }: KPICardProps) {
  const variantClasses = {
    default: "bg-card border-border",
    green: "bg-card border-risk-green/30 glow-green",
    yellow: "bg-card border-risk-yellow/30 glow-yellow",
    red: "bg-card border-risk-red/30 glow-red",
    primary: "bg-card border-primary/30 glow-primary",
  };

  const valueClasses = {
    default: "text-foreground",
    green: "text-risk-green",
    yellow: "text-risk-yellow",
    red: "text-risk-red",
    primary: "text-primary",
  };

  return (
    <div className={`rounded-xl border p-4 ${large ? "p-6" : ""} ${variantClasses[variant]} transition-all hover:border-primary/20`}>
      <div className="flex items-start justify-between">
        <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">{label}</p>
        {Icon && <Icon className="w-4 h-4 text-muted-foreground" />}
      </div>
      <div className="mt-2 flex items-end gap-2">
        <span className={`font-data ${large ? "text-4xl" : "text-2xl"} font-bold ${valueClasses[variant]}`}>
          {value}
        </span>
        {trend && (
          <span className={`text-xs font-medium mb-1 ${trend.positive ? "text-risk-green" : "text-risk-red"}`}>
            {trend.positive ? "↑" : "↓"} {Math.abs(trend.value)}%
          </span>
        )}
      </div>
      {children}
    </div>
  );
}
