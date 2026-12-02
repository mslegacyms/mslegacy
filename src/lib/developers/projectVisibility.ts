import type { DeveloperProject } from "../types/developerMarketplace";

/** Mirrors the production row-level policy `projects_public`: only these two states are public. */
export const PUBLIC_VISIBILITY_STATES = ["published", "public_information"] as const;

export function isPubliclyVisible(project: Pick<DeveloperProject, "publicVisibility">): boolean {
  return (PUBLIC_VISIBILITY_STATES as readonly string[]).includes(project.publicVisibility);
}

const MEDIA_CLEARED = ["permission_received", "public_marketing_use_allowed", "internal_asset"];

/** Developer media may be shown publicly only once permission is recorded. */
export function isMediaCleared(status?: string): boolean {
  return !!status && MEDIA_CLEARED.includes(status);
}

export const PROJECT_TYPE_LABEL: Record<DeveloperProject["projectType"], string> = {
  apartment: "Apartments", plotted: "Plotted development", villa: "Villas", farmland: "Farm land",
  mixed_use: "Mixed use", commercial: "Commercial", township: "Township",
};

export const PROJECT_STATUS_LABEL: Record<DeveloperProject["projectStatus"], string> = {
  ongoing: "Under construction", completed: "Completed", upcoming: "New launch",
  pre_launch_watchlist: "Pre-launch watchlist", sold_out: "Sold out", under_verification: "Status pending confirmation",
};

export function formatCrore(value?: number): string | null {
  if (!value || value <= 0) return null;
  if (value >= 10000000) return `₹${(value / 10000000).toFixed(2)} Cr`;
  return `₹${Math.round(value / 100000)} L`;
}
