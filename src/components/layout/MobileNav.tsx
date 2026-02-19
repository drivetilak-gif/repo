import { NavLink } from "react-router-dom";
import { LayoutDashboard, GitCompare, Shield, TrendingUp, Activity, Menu, X } from "lucide-react";
import { useState } from "react";
import { ThemeToggle } from "@/components/ThemeToggle";

const navItems = [
  { to: "/", icon: LayoutDashboard, label: "Dashboard" },
  { to: "/comparison", icon: GitCompare, label: "Comparison" },
  { to: "/domain-risk", icon: Shield, label: "Domain Risk" },
  { to: "/trends", icon: TrendingUp, label: "Trends" },
];

export function MobileNav() {
  const [open, setOpen] = useState(false);

  return (
    <div className="lg:hidden">
      <div className="flex items-center justify-between p-4 border-b border-border bg-card">
        <div className="flex items-center gap-2">
          <Activity className="w-5 h-5 text-primary" />
          <span className="text-sm font-semibold text-foreground">QA Release Intel</span>
        </div>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <button onClick={() => setOpen(!open)} className="p-1.5 rounded-lg bg-secondary">
            {open ? <X className="w-5 h-5 text-foreground" /> : <Menu className="w-5 h-5 text-foreground" />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="p-3 border-b border-border bg-card space-y-1">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive ? "bg-secondary text-accent-foreground" : "text-muted-foreground hover:bg-secondary/50"
                }`
              }
            >
              <item.icon className="w-4 h-4" />
              {item.label}
            </NavLink>
          ))}
        </nav>
      )}
    </div>
  );
}
