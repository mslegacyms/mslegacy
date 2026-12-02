// Property Decision Desk — evidence model.
// Every fact shown on a listing carries where it came from, so buyers can tell
// developer marketing material apart from anything MS LEGACY has checked itself.

/**
 * developer_document — printed in a brochure, fact sheet, plan or flyer issued by the developer.
 * sales_note         — an unsigned sales-desk note or forwarded message; lower reliability.
 * mslegacy_checked   — independently checked by MS LEGACY against a primary source.
 * pending            — no evidence on file yet.
 */
export type EvidenceBasis = "developer_document" | "sales_note" | "mslegacy_checked" | "pending";

export interface DeskFact {
  label: string;
  value?: string;
  basis: EvidenceBasis;
  /** File (and page) the value was read from. Internal reference, shown in draft preview only. */
  source?: string;
  note?: string;
}

export type CheckState = "done" | "not_done" | "issue";

export interface DeskCheck {
  label: string;
  state: CheckState;
  detail: string;
}

export interface DeskDocumentStatus {
  label: string;
  /** on_file = a copy is held; stated_only = a claim appears in developer material; not_received = nothing held. */
  status: "on_file" | "stated_only" | "not_received";
  detail: string;
}

export interface DeskCostLine {
  label: string;
  value: string;
  basis: EvidenceBasis;
}

export interface DeskCommuteNote {
  place: string;
  time: string;
  category: "transit" | "work" | "school" | "health" | "retail";
}

export interface DeskPlan {
  title: string;
  src: string;
  width: number;
  height: number;
}

export interface DeskGalleryImage {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Caption required by the developer's own disclaimer, e.g. "Artist's impression". */
  credit: string;
}

export interface ProjectDossier {
  slug: string;
  summary: string;
  keyFacts: DeskFact[];
  checks: DeskCheck[];
  documents: DeskDocumentStatus[];
  costLines: DeskCostLine[];
  costNotes: string[];
  paymentPlan?: { title: string; basis: EvidenceBasis; rows: { stage: string; share: string }[]; note?: string };
  commute: DeskCommuteNote[];
  commuteNote?: string;
  gallery: DeskGalleryImage[];
  plans: DeskPlan[];
  /** Open questions the owner must resolve before this listing can be approved. */
  openQuestions: string[];
  brochure: { available: boolean; note: string };
  amenitiesBasis: EvidenceBasis;
  reviewedOn: string;
}

export const BASIS_LABEL: Record<EvidenceBasis, string> = {
  developer_document: "Developer-provided",
  sales_note: "Sales-desk note",
  mslegacy_checked: "Checked by MS LEGACY",
  pending: "Information pending confirmation",
};

export function countByBasis(facts: DeskFact[]): Record<EvidenceBasis, number> {
  const counts: Record<EvidenceBasis, number> = { developer_document: 0, sales_note: 0, mslegacy_checked: 0, pending: 0 };
  for (const fact of facts) counts[fact.basis] += 1;
  return counts;
}
