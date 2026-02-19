import { ReleaseMetrics, DomainMetrics, TrendDataPoint, JiraDefect } from "@/types/jira";

export const RELEASES = ["v3.2.0", "v3.1.0", "v3.0.1", "v3.0.0", "v2.9.0", "v2.8.0", "v2.7.1", "v2.7.0", "v2.6.0", "v2.5.0", "v2.4.0", "v2.3.0"];
export const PROJECTS = ["Platform", "Mobile", "Payments", "Auth", "Analytics", "Integrations", "Core API", "Admin Portal", "Data Pipeline", "Notifications"];
export const DOMAINS = ["Checkout", "User Management", "Payments", "Notifications", "Search", "Reporting"];
export const ENVIRONMENTS = ["QA", "IST", "Regression", "UAT", "Production"];
export const PRIORITIES = ["Blocker", "Critical", "Major", "Minor", "Trivial"];

function computeHealthScore(m: Omit<ReleaseMetrics, "healthScore" | "riskLevel" | "goNoGo">): number {
  const total = m.totalDefects || 1;
  const openCritPct = (m.openCriticalBlocker / total) * 100;
  const prodPct = (m.productionDefects / total) * 100;
  const uatPct = (m.uatDefects / total) * 100;
  const regPct = (m.regressionDefects / total) * 100;
  const agingPct = (m.agingOver7Days / total) * 100;
  const autoPct = (m.automationCount / (m.automationCount + m.manualCount || 1)) * 100;

  const score = 100
    - (openCritPct * 0.30)
    - (prodPct * 0.25)
    - (uatPct * 0.15)
    - (regPct * 0.10)
    - (agingPct * 0.10)
    + (autoPct * 0.10);

  return Math.max(0, Math.min(100, Math.round(score)));
}

function getRiskLevel(score: number): "green" | "yellow" | "red" {
  if (score >= 90) return "green";
  if (score >= 70) return "yellow";
  return "red";
}

function getGoNoGo(score: number): "GO" | "NO-GO" | "RISK" {
  if (score >= 90) return "GO";
  if (score >= 70) return "RISK";
  return "NO-GO";
}

function buildRelease(release: string, seed: number): ReleaseMetrics {
  const s = (n: number, max: number) => Math.round((Math.sin(seed * n + n) * 0.5 + 0.5) * max);
  const total = 40 + s(1, 80);
  const open = s(2, Math.round(total * 0.4));
  const openCB = s(3, Math.round(open * 0.3));
  const prod = s(4, Math.round(total * 0.12));
  const uat = s(5, Math.round(total * 0.2));
  const reg = s(6, Math.round(total * 0.15));
  const qa = s(7, Math.round(total * 0.35));
  const ist = total - prod - uat - reg - qa;
  const auto = s(8, Math.round(total * 0.6));
  const manual = total - auto;
  const perf = s(9, Math.round(total * 0.1));
  const aging = s(10, Math.round(open * 0.5));

  const base = {
    release,
    totalDefects: total,
    openDefects: open,
    closedDefects: total - open,
    openCriticalBlocker: openCB,
    productionDefects: prod,
    uatDefects: uat,
    regressionDefects: reg,
    qaDefects: qa,
    istDefects: Math.max(0, ist),
    automationCount: auto,
    manualCount: manual,
    performanceDefects: perf,
    nonPerformanceDefects: total - perf,
    agingOver7Days: aging,
  };

  const healthScore = computeHealthScore(base);
  return {
    ...base,
    healthScore,
    riskLevel: getRiskLevel(healthScore),
    goNoGo: getGoNoGo(healthScore),
  };
}

export const mockReleaseMetrics: ReleaseMetrics[] = RELEASES.map((r, i) => buildRelease(r, i + 1));

export const mockDomainMetrics: DomainMetrics[] = DOMAINS.map((domain, i) => {
  const total = 10 + Math.round(Math.sin(i * 3) * 5 + 15);
  const critical = Math.round(total * (0.05 + Math.sin(i * 7) * 0.05 + 0.05));
  const prod = Math.round(total * (0.02 + Math.sin(i * 5) * 0.03 + 0.03));
  const open = Math.round(total * (0.2 + Math.sin(i * 2) * 0.1 + 0.1));
  const riskLevel = prod > 3 ? "red" : critical > 2 ? "yellow" : "green";
  return { domain, totalDefects: total, criticalDefects: critical, productionDefects: prod, openDefects: open, riskLevel };
});

export const mockTrendData: TrendDataPoint[] = [
  { month: "Sep", total: 82, regression: 12, production: 5, uat: 18, automation: 35, performance: 8 },
  { month: "Oct", total: 95, regression: 15, production: 8, uat: 22, automation: 40, performance: 10 },
  { month: "Nov", total: 78, regression: 10, production: 3, uat: 15, automation: 42, performance: 6 },
  { month: "Dec", total: 110, regression: 18, production: 12, uat: 28, automation: 38, performance: 14 },
  { month: "Jan", total: 88, regression: 11, production: 4, uat: 19, automation: 48, performance: 7 },
  { month: "Feb", total: 72, regression: 8, production: 2, uat: 14, automation: 52, performance: 5 },
];
