import { AppLayout } from "@/components/layout/AppLayout";
import { MobileNav } from "@/components/layout/MobileNav";
import { ChartCard } from "@/components/dashboard/ChartCard";
import { mockReleaseMetrics } from "@/data/mockData";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
} from "recharts";

const tt = {
  contentStyle: {
    backgroundColor: "hsl(var(--card))",
    border: "1px solid hsl(var(--border))",
    borderRadius: "8px",
    fontSize: "12px",
    color: "hsl(var(--foreground))",
  },
};

export default function ReleaseComparison() {
  const data = mockReleaseMetrics.map((r) => ({
    release: r.release,
    "Total Defects": r.totalDefects,
    "Open Critical": r.openCriticalBlocker,
    "Production": r.productionDefects,
    "Automation %": Math.round((r.automationCount / (r.automationCount + r.manualCount)) * 100),
    "Health Score": r.healthScore,
  }));

  const radarData = mockReleaseMetrics.slice(0, 3).map((r) => ({
    release: r.release,
    Quality: r.healthScore,
    Automation: Math.round((r.automationCount / (r.automationCount + r.manualCount)) * 100),
    "Low Prod": 100 - Math.round((r.productionDefects / r.totalDefects) * 100),
    Stability: 100 - Math.round((r.regressionDefects / r.totalDefects) * 100),
    Resolution: Math.round((r.closedDefects / r.totalDefects) * 100),
  }));

  // Transform radar data for recharts
  const radarMetrics = ["Quality", "Automation", "Low Prod", "Stability", "Resolution"];
  const radarForChart = radarMetrics.map((metric) => {
    const point: Record<string, string | number> = { metric };
    radarData.forEach((r) => { point[r.release] = r[metric as keyof typeof r]; });
    return point;
  });

  return (
    <>
      <MobileNav />
      <AppLayout>
        <div className="space-y-6">
          <div>
            <h1 className="text-xl font-bold text-foreground tracking-tight">Release Comparison</h1>
            <p className="text-xs text-muted-foreground mt-0.5">Side-by-side analysis across releases</p>
          </div>

          {/* Summary Table */}
          <div className="rounded-xl border border-border bg-card overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left p-3 text-xs font-medium uppercase tracking-wider text-muted-foreground">Release</th>
                  <th className="text-right p-3 text-xs font-medium uppercase tracking-wider text-muted-foreground">Health</th>
                  <th className="text-right p-3 text-xs font-medium uppercase tracking-wider text-muted-foreground">Total</th>
                  <th className="text-right p-3 text-xs font-medium uppercase tracking-wider text-muted-foreground">Open</th>
                  <th className="text-right p-3 text-xs font-medium uppercase tracking-wider text-muted-foreground">Critical</th>
                  <th className="text-right p-3 text-xs font-medium uppercase tracking-wider text-muted-foreground">Prod</th>
                  <th className="text-right p-3 text-xs font-medium uppercase tracking-wider text-muted-foreground">Auto %</th>
                  <th className="text-center p-3 text-xs font-medium uppercase tracking-wider text-muted-foreground">Status</th>
                </tr>
              </thead>
              <tbody>
                {mockReleaseMetrics.map((r) => (
                  <tr key={r.release} className="border-b border-border/50 hover:bg-secondary/30 transition-colors">
                    <td className="p-3 font-data font-semibold text-foreground">{r.release}</td>
                    <td className="p-3 text-right font-data font-bold">
                      <span className={r.riskLevel === "green" ? "text-risk-green" : r.riskLevel === "yellow" ? "text-risk-yellow" : "text-risk-red"}>
                        {r.healthScore}
                      </span>
                    </td>
                    <td className="p-3 text-right font-data text-foreground">{r.totalDefects}</td>
                    <td className="p-3 text-right font-data text-foreground">{r.openDefects}</td>
                    <td className="p-3 text-right font-data text-foreground">{r.openCriticalBlocker}</td>
                    <td className="p-3 text-right font-data text-foreground">{r.productionDefects}</td>
                    <td className="p-3 text-right font-data text-foreground">
                      {Math.round((r.automationCount / (r.automationCount + r.manualCount)) * 100)}%
                    </td>
                    <td className="p-3 text-center">
                      <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                        r.riskLevel === "green" ? "risk-green" : r.riskLevel === "yellow" ? "risk-yellow" : "risk-red"
                      }`}>
                        {r.goNoGo}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <ChartCard title="Total Defects per Release">
              <ResponsiveContainer width="100%" height={280}>
                <BarChart data={data}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="release" tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }} />
                  <YAxis tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }} />
                  <Tooltip {...tt} />
                  <Bar dataKey="Total Defects" fill="hsl(var(--chart-1))" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </ChartCard>

            <ChartCard title="Health Score per Release">
              <ResponsiveContainer width="100%" height={280}>
                <BarChart data={data}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="release" tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }} />
                  <YAxis domain={[0, 100]} tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }} />
                  <Tooltip {...tt} />
                  <Bar dataKey="Health Score" fill="hsl(var(--chart-2))" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </ChartCard>

            <ChartCard title="Open Critical + Production" description="Critical risk indicators">
              <ResponsiveContainer width="100%" height={280}>
                <BarChart data={data}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="release" tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }} />
                  <YAxis tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }} />
                  <Tooltip {...tt} />
                  <Bar dataKey="Open Critical" fill="hsl(var(--chart-5))" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="Production" fill="hsl(var(--chart-3))" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </ChartCard>

            <ChartCard title="Release Quality Radar" description="Top 3 releases compared">
              <ResponsiveContainer width="100%" height={280}>
                <RadarChart data={radarForChart}>
                  <PolarGrid stroke="hsl(var(--border))" />
                  <PolarAngleAxis dataKey="metric" tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 10 }} />
                  <PolarRadiusAxis domain={[0, 100]} tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 9 }} />
                  {radarData.map((r, i) => (
                    <Radar key={r.release} name={r.release} dataKey={r.release}
                      stroke={`hsl(var(--chart-${i + 1}))`} fill={`hsl(var(--chart-${i + 1}))`} fillOpacity={0.15} />
                  ))}
                  <Tooltip {...tt} />
                </RadarChart>
              </ResponsiveContainer>
            </ChartCard>
          </div>
        </div>
      </AppLayout>
    </>
  );
}
