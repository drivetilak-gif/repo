import { NavLink, useLocation } from "react-router-dom";
import { LayoutDashboard, GitCompare, Shield, TrendingUp, Activity } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";

const navItems = [
  { to: "/", icon: LayoutDashboard, label: "Executive Dashboard" },
  { to: "/comparison", icon: GitCompare, label: "Release Comparison" },
  { to: "/domain-risk", icon: Shield, label: "Domain Risk" },
  { to: "/trends", icon: TrendingUp, label: "Trend Analysis" },
];

export function Sidebar() {
  const location = useLocation();

  return (
    <aside className="hidden lg:flex w-64 flex-col bg-sidebar border-r border-sidebar-border">
      {/* Logo */}
      <div className="p-6 border-b border-sidebar-border">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-primary/20 flex items-center justify-center">
            <Activity className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h1 className="text-sm font-semibold text-foreground tracking-tight">QA Release Intel</h1>
            <p className="text-[10px] text-muted-foreground uppercase tracking-widest">Command Center</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1">
        {navItems.map((item) => {
          const isActive = location.pathname === item.to;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                isActive
                  ? "bg-sidebar-accent text-sidebar-accent-foreground"
                  : "text-sidebar-foreground hover:bg-sidebar-accent/50 hover:text-sidebar-accent-foreground"
              }`}
            >
              <item.icon className={`w-4 h-4 ${isActive ? "text-primary" : ""}`} />
              {item.label}
            </NavLink>
          );
        })}
      </nav>

      {/* Theme Toggle + Status */}
      <div className="p-4 border-t border-sidebar-border space-y-3">
        <ThemeToggle />
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <div className="w-2 h-2 rounded-full bg-risk-green animate-pulse" />
          <span>Last sync: 5 min ago</span>
        </div>
      </div>
    </aside>
  );
}
