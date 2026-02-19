import { AppLayout } from "@/components/layout/AppLayout";
import { MobileNav } from "@/components/layout/MobileNav";
import { ChartCard } from "@/components/dashboard/ChartCard";
import { mockDomainMetrics } from "@/data/mockData";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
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

export default function DomainRisk() {
  const data = mockDomainMetrics;

  return (
    <>
      <MobileNav />
      <AppLayout>
        <div className="space-y-6">
          <div>
            <h1 className="text-xl font-bold text-foreground tracking-tight">Domain Risk Analysis</h1>
            <p className="text-xs text-muted-foreground mt-0.5">Risk distribution across product domains</p>
          </div>

          {/* Heatmap Table */}
          <div className="rounded-xl border border-border bg-card overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left p-3 text-xs font-medium uppercase tracking-wider text-muted-foreground">Domain</th>
                  <th className="text-right p-3 text-xs font-medium uppercase tracking-wider text-muted-foreground">Total</th>
                  <th className="text-right p-3 text-xs font-medium uppercase tracking-wider text-muted-foreground">Critical</th>
                  <th className="text-right p-3 text-xs font-medium uppercase tracking-wider text-muted-foreground">Production</th>
                  <th className="text-right p-3 text-xs font-medium uppercase tracking-wider text-muted-foreground">Open</th>
                  <th className="text-center p-3 text-xs font-medium uppercase tracking-wider text-muted-foreground">Risk</th>
                </tr>
              </thead>
              <tbody>
                {data.map((d) => (
                  <tr key={d.domain} className="border-b border-border/50 hover:bg-secondary/30 transition-colors">
                    <td className="p-3 font-medium text-foreground">{d.domain}</td>
                    <td className="p-3 text-right font-data text-foreground">{d.totalDefects}</td>
                    <td className="p-3 text-right font-data">
                      <span className={d.criticalDefects > 2 ? "text-risk-red" : d.criticalDefects > 0 ? "text-risk-yellow" : "text-risk-green"}>
                        {d.criticalDefects}
                      </span>
                    </td>
                    <td className="p-3 text-right font-data">
                      <span className={d.productionDefects > 3 ? "text-risk-red" : d.productionDefects > 1 ? "text-risk-yellow" : "text-risk-green"}>
                        {d.productionDefects}
                      </span>
                    </td>
                    <td className="p-3 text-right font-data text-foreground">{d.openDefects}</td>
                    <td className="p-3 text-center">
                      <span className={`inline-block w-3 h-3 rounded-full ${
                        d.riskLevel === "green" ? "bg-risk-green" : d.riskLevel === "yellow" ? "bg-risk-yellow" : "bg-risk-red"
                      }`} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Domain Heatmap Visual */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {data.map((d) => (
              <div
                key={d.domain}
                className={`rounded-xl border p-4 text-center transition-all hover:scale-[1.02] ${
                  d.riskLevel === "red" ? "border-risk-red/30 glow-red" :
                  d.riskLevel === "yellow" ? "border-risk-yellow/30 glow-yellow" :
                  "border-risk-green/30 glow-green"
                } bg-card`}
              >
                <p className="text-xs text-muted-foreground font-medium">{d.domain}</p>
                <p className={`font-data text-2xl font-bold mt-1 ${
                  d.riskLevel === "red" ? "text-risk-red" : d.riskLevel === "yellow" ? "text-risk-yellow" : "text-risk-green"
                }`}>
                  {d.totalDefects}
                </p>
                <p className="text-[10px] text-muted-foreground mt-1">{d.criticalDefects} critical</p>
              </div>
            ))}
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <ChartCard title="Defects by Domain">
              <ResponsiveContainer width="100%" height={280}>
                <BarChart data={data} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis type="number" tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }} />
                  <YAxis dataKey="domain" type="category" width={100} tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }} />
                  <Tooltip {...tt} />
                  <Bar dataKey="totalDefects" name="Total" fill="hsl(var(--chart-1))" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </ChartCard>

            <ChartCard title="Critical & Production by Domain" description="High-impact defect concentration">
              <ResponsiveContainer width="100%" height={280}>
                <BarChart data={data} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis type="number" tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }} />
                  <YAxis dataKey="domain" type="category" width={100} tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }} />
                  <Tooltip {...tt} />
                  <Bar dataKey="criticalDefects" name="Critical" fill="hsl(var(--chart-5))" radius={[0, 4, 4, 0]} />
                  <Bar dataKey="productionDefects" name="Production" fill="hsl(var(--chart-3))" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </ChartCard>
          </div>
        </div>
      </AppLayout>
    </>
  );
}
