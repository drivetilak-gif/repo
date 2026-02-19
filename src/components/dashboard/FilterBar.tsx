import { useState } from "react";
import { RELEASES, PROJECTS, DOMAINS, ENVIRONMENTS, PRIORITIES } from "@/data/mockData";
import { FilterState } from "@/types/jira";
import { Filter, X, Menu } from "lucide-react";

interface FilterBarProps {
  filters: FilterState;
  onChange: (filters: FilterState) => void;
}

function MultiSelect({
  label,
  options,
  selected,
  onToggle,
}: {
  label: string;
  options: string[];
  selected: string[];
  onToggle: (val: string) => void;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 px-3 py-1.5 text-xs font-medium rounded-lg bg-secondary text-secondary-foreground border border-border hover:border-primary/30 transition-colors"
      >
        {label}
        {selected.length > 0 && (
          <span className="px-1.5 py-0.5 rounded-md bg-primary/20 text-primary text-[10px] font-bold">
            {selected.length}
          </span>
        )}
      </button>
      {open && (
        <>
          <div className="fixed inset-0 z-10" onClick={() => setOpen(false)} />
          <div className="absolute top-full mt-1 left-0 z-20 bg-card border border-border rounded-lg shadow-xl p-2 min-w-[180px] max-h-[240px] overflow-y-auto scrollbar-thin">
            {options.map((opt) => (
              <label
                key={opt}
                className="flex items-center gap-2 px-2 py-1.5 rounded-md hover:bg-secondary cursor-pointer text-xs"
              >
                <input
                  type="checkbox"
                  checked={selected.includes(opt)}
                  onChange={() => onToggle(opt)}
                  className="rounded border-border"
                />
                <span className="text-foreground">{opt}</span>
              </label>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export function FilterBar({ filters, onChange }: FilterBarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const toggle = (key: keyof Pick<FilterState, "releases" | "projects" | "domains" | "environments" | "priorities">, val: string) => {
    const current = filters[key];
    const next = current.includes(val) ? current.filter((v) => v !== val) : [...current, val];
    onChange({ ...filters, [key]: next });
  };

  const hasFilters = filters.releases.length + filters.projects.length + filters.domains.length + filters.environments.length + filters.priorities.length > 0;

  const clearAll = () => onChange({ releases: [], projects: [], domains: [], environments: [], priorities: [], dateRange: null });

  const filterContent = (
    <>
      <MultiSelect label="Release" options={RELEASES} selected={filters.releases} onToggle={(v) => toggle("releases", v)} />
      <MultiSelect label="Project" options={PROJECTS} selected={filters.projects} onToggle={(v) => toggle("projects", v)} />
      <MultiSelect label="Domain" options={DOMAINS} selected={filters.domains} onToggle={(v) => toggle("domains", v)} />
      <MultiSelect label="Environment" options={ENVIRONMENTS} selected={filters.environments} onToggle={(v) => toggle("environments", v)} />
      <MultiSelect label="Priority" options={PRIORITIES} selected={filters.priorities} onToggle={(v) => toggle("priorities", v)} />
      {hasFilters && (
        <button onClick={clearAll} className="flex items-center gap-1 px-2 py-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors">
          <X className="w-3 h-3" /> Clear
        </button>
      )}
    </>
  );

  return (
    <div className="flex items-center gap-2 flex-wrap">
      <div className="flex items-center gap-1.5 text-muted-foreground mr-1">
        <Filter className="w-4 h-4" />
        <span className="text-xs font-medium uppercase tracking-wider hidden sm:inline">Filters</span>
      </div>

      {/* Desktop */}
      <div className="hidden md:flex items-center gap-2 flex-wrap">{filterContent}</div>

      {/* Mobile toggle */}
      <button className="md:hidden p-1.5 rounded-lg bg-secondary" onClick={() => setMobileOpen(!mobileOpen)}>
        <Menu className="w-4 h-4 text-muted-foreground" />
      </button>
      {mobileOpen && (
        <div className="md:hidden flex items-center gap-2 flex-wrap w-full mt-2">{filterContent}</div>
      )}
    </div>
  );
}
