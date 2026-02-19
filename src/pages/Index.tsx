import { useState } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { MobileNav } from "@/components/layout/MobileNav";
import { KPICard } from "@/components/dashboard/KPICard";
import { HealthScoreGauge } from "@/components/dashboard/HealthScoreGauge";
import { FilterBar } from "@/components/dashboard/FilterBar";
import { ChartCard } from "@/components/dashboard/ChartCard";
import { OverrideBanner } from "@/components/dashboard/OverrideBanner";
import { mockReleaseMetrics } from "@/data/mockData";
import { FilterState, ReleaseOverride, ReleaseMetrics } from "@/types/jira";
import {
  Bug, AlertTriangle, ShieldAlert, Gauge, Zap, Monitor, TestTube, BarChart3
} from "lucide-react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
  LineChart, Line
} from "recharts";

const defaultFilters: FilterState = {
  releases: [],
  projects: [],
  domains: [],
  environments: [],
  priorities: [],
  dateRange: null,
};

const chartTooltipStyle = {
  contentStyle: {
    backgroundColor: "hsl(var(--card))",
    border: "1px solid hsl(var(--border))",
    borderRadius: "8px",
    fontSize: "12px",
    color: "hsl(var(--foreground))",
  },
};

export default function Index() {
  const [filters, setFilters] = useState<FilterState>(defaultFilters);
  const [overrides, setOverrides] = useState<Record<string, ReleaseOverride>>({});

  const selected = filters.releases.length > 0
    ? mockReleaseMetrics.filter((r) => filters.releases.includes(r.release))
    : [mockReleaseMetrics[0]];

  const primary = selected[0];

  const envData = selected.map((r) => ({
    release: r.release,
    QA: r.qaDefects,
    IST: r.istDefects,
    Regression: r.regressionDefects,
    UAT: r.uatDefects,
    Production: r.productionDefects,
  }));

  const autoData = selected.map((r) => ({
    release: r.release,
    Automation: r.automationCount,
    Manual: r.manualCount,
  }));

  const perfData = selected.map((r) => ({
    release: r.release,
    Performance: r.performanceDefects,
    "Non-Performance": r.nonPerformanceDefects,
  }));

  const prodTrend = mockReleaseMetrics.map((r) => ({
    release: r.release,
    "Production Defects": r.productionDefects,
  })).reverse();

  const uatTrend = mockReleaseMetrics.map((r) => ({
    release: r.release,
    "UAT Defects": r.uatDefects,
  })).reverse();

  const autoPercent = primary
    ? Math.round((primary.automationCount / (primary.automationCount + primary.manualCount)) * 100)
    : 0;

  const perfPercent = primary
    ? Math.round((primary.performanceDefects / primary.totalDefects) * 100)
    : 0;

  return (
    <>
      <MobileNav />
      <AppLayout>
        <div className="space-y-6">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-xl font-bold text-foreground tracking-tight">Executive Dashboard</h1>
              <p className="text-xs text-muted-foreground mt-0.5">Release intelligence at a glance</p>
            </div>
            <FilterBar filters={filters} onChange={setFilters} />
          </div>

          {/* Override Banner */}
          {selected.length === 1 && (
            <OverrideBanner
              release={primary.release}
              override={overrides[primary.release] || null}
              onOverride={(o) => setOverrides({ ...overrides, [o.release]: o })}
              onClear={() => {
                const next = { ...overrides };
                delete next[primary.release];
                setOverrides(next);
              }}
            />
          )}

          {/* Health Score + Go/No-Go */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            <div className="lg:col-span-3">
              <div className={`rounded-xl border p-6 bg-card flex flex-col items-center justify-center ${
                primary.riskLevel === "green" ? "border-risk-green/30 glow-green" :
                primary.riskLevel === "yellow" ? "border-risk-yellow/30 glow-yellow" :
                "border-risk-red/30 glow-red"
              }`}>
                <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground mb-3">
                  Release Health — {primary.release}
                </p>
                <HealthScoreGauge score={primary.healthScore} />
                <div className={`mt-3 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider ${
                  primary.riskLevel === "green" ? "risk-green" :
                  primary.riskLevel === "yellow" ? "risk-yellow" : "risk-red"
                }`}>
                  {overrides[primary.release]?.decision || primary.goNoGo}
                </div>
              </div>
            </div>

            {/* KPI Grid */}
            <div className="lg:col-span-9 grid grid-cols-2 sm:grid-cols-4 gap-3">
              <KPICard label="Total Defects" value={primary.totalDefects} icon={Bug} variant="primary" />
              <KPICard label="Open Defects" value={primary.openDefects} icon={AlertTriangle}
                variant={primary.openDefects > 20 ? "red" : primary.openDefects > 10 ? "yellow" : "green"} />
              <KPICard label="Open Critical+Blocker" value={primary.openCriticalBlocker} icon={ShieldAlert}
                variant={primary.openCriticalBlocker > 5 ? "red" : primary.openCriticalBlocker > 2 ? "yellow" : "green"} />
              <KPICard label="Production Defects" value={primary.productionDefects} icon={Monitor}
                variant={primary.productionDefects > 5 ? "red" : primary.productionDefects > 2 ? "yellow" : "green"} />
              <KPICard label="UAT Defects" value={primary.uatDefects} icon={TestTube}
                variant={primary.uatDefects > 15 ? "red" : primary.uatDefects > 8 ? "yellow" : "green"} />
              <KPICard label="Regression Defects" value={primary.regressionDefects} icon={Zap}
                variant={primary.regressionDefects > 10 ? "red" : primary.regressionDefects > 5 ? "yellow" : "green"} />
              <KPICard label="Automation %" value={`${autoPercent}%`} icon={Gauge}
                variant={autoPercent >= 60 ? "green" : autoPercent >= 40 ? "yellow" : "red"} />
              <KPICard label="Performance %" value={`${perfPercent}%`} icon={BarChart3}
                variant={perfPercent <= 5 ? "green" : perfPercent <= 10 ? "yellow" : "red"} />
            </div>
          </div>

          {/* Charts Row 1 */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <ChartCard title="Environment Breakdown" description="Defects by identification stage">
              <ResponsiveContainer width="100%" height={280}>
                <BarChart data={envData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="release" tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }} />
                  <YAxis tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }} />
                  <Tooltip {...chartTooltipStyle} />
                  <Legend wrapperStyle={{ fontSize: 11 }} />
                  <Bar dataKey="QA" fill="hsl(var(--chart-1))" radius={[2, 2, 0, 0]} />
                  <Bar dataKey="IST" fill="hsl(var(--chart-6))" radius={[2, 2, 0, 0]} />
                  <Bar dataKey="Regression" fill="hsl(var(--chart-3))" radius={[2, 2, 0, 0]} />
                  <Bar dataKey="UAT" fill="hsl(var(--chart-4))" radius={[2, 2, 0, 0]} />
                  <Bar dataKey="Production" fill="hsl(var(--chart-5))" radius={[2, 2, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </ChartCard>

            <ChartCard title="Manual vs Automation" description="Test type distribution per release">
              <ResponsiveContainer width="100%" height={280}>
                <BarChart data={autoData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="release" tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }} />
                  <YAxis tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }} />
                  <Tooltip {...chartTooltipStyle} />
                  <Legend wrapperStyle={{ fontSize: 11 }} />
                  <Bar dataKey="Automation" stackId="a" fill="hsl(var(--chart-2))" radius={[0, 0, 0, 0]} />
                  <Bar dataKey="Manual" stackId="a" fill="hsl(var(--chart-3))" radius={[2, 2, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </ChartCard>
          </div>

          {/* Charts Row 2 */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <ChartCard title="Performance vs Non-Performance">
              <ResponsiveContainer width="100%" height={240}>
                <BarChart data={perfData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="release" tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }} />
                  <YAxis tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }} />
                  <Tooltip {...chartTooltipStyle} />
                  <Legend wrapperStyle={{ fontSize: 11 }} />
                  <Bar dataKey="Performance" stackId="a" fill="hsl(var(--chart-5))" />
                  <Bar dataKey="Non-Performance" stackId="a" fill="hsl(var(--chart-1))" radius={[2, 2, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </ChartCard>

            <ChartCard title="Production Leakage Trend" description="Defects reaching production">
              <ResponsiveContainer width="100%" height={240}>
                <LineChart data={prodTrend}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="release" tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }} />
                  <YAxis tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }} />
                  <Tooltip {...chartTooltipStyle} />
                  <Line type="monotone" dataKey="Production Defects" stroke="hsl(var(--chart-5))" strokeWidth={2} dot={{ fill: "hsl(var(--chart-5))" }} />
                </LineChart>
              </ResponsiveContainer>
            </ChartCard>

            <ChartCard title="UAT Defect Trend" description="Defects found in UAT">
              <ResponsiveContainer width="100%" height={240}>
                <LineChart data={uatTrend}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="release" tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }} />
                  <YAxis tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }} />
                  <Tooltip {...chartTooltipStyle} />
                  <Line type="monotone" dataKey="UAT Defects" stroke="hsl(var(--chart-4))" strokeWidth={2} dot={{ fill: "hsl(var(--chart-4))" }} />
                </LineChart>
              </ResponsiveContainer>
            </ChartCard>
          </div>
        </div>
      </AppLayout>
    </>
  );
}
