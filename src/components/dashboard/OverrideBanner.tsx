import { useState } from "react";
import { ReleaseOverride } from "@/types/jira";
import { AlertTriangle, Shield } from "lucide-react";

interface OverrideBannerProps {
  release: string;
  override: ReleaseOverride | null;
  onOverride: (override: ReleaseOverride) => void;
  onClear: () => void;
}

export function OverrideBanner({ release, override, onOverride, onClear }: OverrideBannerProps) {
  const [showForm, setShowForm] = useState(false);
  const [decision, setDecision] = useState<"Force Go" | "Force No-Go">("Force Go");
  const [reason, setReason] = useState("");

  const handleSubmit = () => {
    if (!reason.trim()) return;
    onOverride({
      release,
      decision,
      reason: reason.trim(),
      timestamp: new Date().toISOString(),
      user: "QA Manager",
    });
    setShowForm(false);
    setReason("");
  };

  if (override) {
    const isGo = override.decision === "Force Go";
    return (
      <div className={`rounded-xl border p-4 flex items-center justify-between ${isGo ? "risk-green" : "risk-red"}`}>
        <div className="flex items-center gap-3">
          <Shield className="w-5 h-5" />
          <div>
            <span className="text-sm font-semibold">Manual Override Active: {override.decision}</span>
            <p className="text-xs opacity-80 mt-0.5">
              "{override.reason}" — {override.user}, {new Date(override.timestamp).toLocaleDateString()}
            </p>
          </div>
        </div>
        <button onClick={onClear} className="text-xs underline opacity-70 hover:opacity-100">Remove</button>
      </div>
    );
  }

  return (
    <div>
      {!showForm ? (
        <button
          onClick={() => setShowForm(true)}
          className="flex items-center gap-2 text-xs text-muted-foreground hover:text-foreground transition-colors"
        >
          <AlertTriangle className="w-3.5 h-3.5" />
          Override Release Decision
        </button>
      ) : (
        <div className="rounded-xl border border-border bg-card p-4 space-y-3">
          <p className="text-sm font-medium text-foreground">Override Release Decision</p>
          <div className="flex gap-2">
            {(["Force Go", "Force No-Go"] as const).map((d) => (
              <button
                key={d}
                onClick={() => setDecision(d)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                  decision === d
                    ? d === "Force Go"
                      ? "risk-green"
                      : "risk-red"
                    : "border-border text-muted-foreground hover:border-primary/30"
                }`}
              >
                {d}
              </button>
            ))}
          </div>
          <textarea
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            placeholder="Reason for override (required)..."
            className="w-full bg-secondary border border-border rounded-lg p-2 text-sm text-foreground placeholder:text-muted-foreground resize-none h-20"
          />
          <div className="flex gap-2">
            <button
              onClick={handleSubmit}
              disabled={!reason.trim()}
              className="px-4 py-1.5 rounded-lg bg-primary text-primary-foreground text-xs font-medium disabled:opacity-40"
            >
              Confirm Override
            </button>
            <button onClick={() => setShowForm(false)} className="px-4 py-1.5 rounded-lg text-xs text-muted-foreground hover:text-foreground">
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
