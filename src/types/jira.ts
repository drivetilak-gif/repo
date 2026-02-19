export interface JiraDefect {
  key: string;
  summary: string;
  status: string;
  priority: "Blocker" | "Critical" | "Major" | "Minor" | "Trivial";
  assignee: string;
  reporter: string;
  labels: string[];
  created: string;
  updated: string;
  resolved: string | null;
  fixVersions: string[];
  project: string;
  components: string[];
  primaryDomain: string;
  bugIdentifiedDuring: "QA" | "IST" | "Regression" | "UAT" | "Production";
  rootCause: string;
  systemAffected: string;
  testType: "Manual" | "Automation";
  agingDays: number;
}

export interface ReleaseMetrics {
  release: string;
  totalDefects: number;
  openDefects: number;
  closedDefects: number;
  openCriticalBlocker: number;
  productionDefects: number;
  uatDefects: number;
  regressionDefects: number;
  qaDefects: number;
  istDefects: number;
  automationCount: number;
  manualCount: number;
  performanceDefects: number;
  nonPerformanceDefects: number;
  agingOver7Days: number;
  healthScore: number;
  riskLevel: "green" | "yellow" | "red";
  goNoGo: "GO" | "NO-GO" | "RISK";
}

export interface DomainMetrics {
  domain: string;
  totalDefects: number;
  criticalDefects: number;
  productionDefects: number;
  openDefects: number;
  riskLevel: "green" | "yellow" | "red";
}

export interface TrendDataPoint {
  month: string;
  total: number;
  regression: number;
  production: number;
  uat: number;
  automation: number;
  performance: number;
}

export interface ReleaseOverride {
  release: string;
  decision: "Force Go" | "Force No-Go";
  reason: string;
  timestamp: string;
  user: string;
}

export interface FilterState {
  releases: string[];
  projects: string[];
  domains: string[];
  environments: string[];
  priorities: string[];
  dateRange: { from: string; to: string } | null;
}
