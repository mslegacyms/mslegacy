import type { EvidenceBasis } from "@/lib/types/decisionDesk";
import type { DeveloperProject } from "@/lib/types/developerMarketplace";

/** The slim, serialisable shape the browser receives for each listing. */
export interface DeskCardData {
  id: string;
  slug: string;
  name: string;
  developerId: string;
  developerName: string;
  projectType: DeveloperProject["projectType"];
  projectStatus: DeveloperProject["projectStatus"];
  area: string;
  locality: string;
  configuration: string | null;
  priceFrom: number | null;
  priceNote: string | null;
  scale: string | null;
  reraNumber: string | null;
  reraChecked: boolean;
  image: { src: string; alt: string } | null;
  imagePendingApproval: boolean;
  isDraft: boolean;
  evidence: Record<EvidenceBasis, number> | null;
}

export const BUDGET_BANDS = [
  { value: "all", label: "Any budget", min: 0, max: Infinity },
  { value: "under-1", label: "Under ₹1 Cr", min: 0, max: 9999999 },
  { value: "1-2", label: "₹1 Cr – ₹2 Cr", min: 10000000, max: 19999999 },
  { value: "2-3", label: "₹2 Cr – ₹3 Cr", min: 20000000, max: 29999999 },
  { value: "3-plus", label: "₹3 Cr and above", min: 30000000, max: Infinity },
] as const;

export const MAX_COMPARE = 3;

export function whatsappHref(number: string, projectName: string): string {
  const text = `Hello MS LEGACY, I would like details on ${projectName}.`;
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
}
