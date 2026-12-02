import React from "react";
import { BASIS_LABEL, type DeskFact, type EvidenceBasis, countByBasis } from "@/lib/types/decisionDesk";

const CHIP: Record<EvidenceBasis, string> = {
  developer_document: "bg-[#efe6d2] text-[#4d3b17] border-[#cdb98c]",
  sales_note: "bg-white text-[#4d3b17] border-[#8b6e3a] border-dashed",
  mslegacy_checked: "bg-[#10291f] text-white border-[#10291f]",
  pending: "bg-white text-[#4f5b54] border-[#b9b3a4]",
};
const MARK: Record<EvidenceBasis, string> = { developer_document: "D", sales_note: "S", mslegacy_checked: "✓", pending: "?" };

/** Text label plus a letter mark, so the meaning never rests on colour alone. */
export function EvidenceChip({ basis, compact = false }: { basis: EvidenceBasis; compact?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-xs font-semibold whitespace-nowrap ${CHIP[basis]}`}>
      <span aria-hidden="true" className="font-bold">{MARK[basis]}</span>
      {compact && basis !== "pending" ? BASIS_LABEL[basis].split(" ")[0] : BASIS_LABEL[basis]}
    </span>
  );
}

const SEGMENT: Record<EvidenceBasis, string> = {
  mslegacy_checked: "bg-[#10291f]",
  developer_document: "bg-[#8b6e3a]",
  sales_note: "bg-[repeating-linear-gradient(135deg,#8b6e3a_0_4px,#e9dfc8_4px_8px)]",
  pending: "bg-[#d9d4c7]",
};
const ORDER: EvidenceBasis[] = ["mslegacy_checked", "developer_document", "sales_note", "pending"];

/** The desk's signature: how much of a listing is checked, developer-stated, hearsay, or still open. */
export function EvidenceStrip({ facts, counts }: { facts?: DeskFact[]; counts?: Record<EvidenceBasis, number> }) {
  const tally = counts ?? countByBasis(facts ?? []);
  const total = ORDER.reduce((sum, key) => sum + tally[key], 0);
  if (!total) {
    return <p className="text-xs font-semibold text-[#4f5b54]">Evidence file not yet opened — information pending confirmation.</p>;
  }
  const summary = `${tally.mslegacy_checked} checked by MS LEGACY, ${tally.developer_document} developer-provided, ${tally.sales_note} from sales notes, ${tally.pending} pending`;
  return (
    <div>
      <div role="img" aria-label={`Evidence on file: ${summary}`} className="flex h-2 w-full overflow-hidden rounded-full bg-[#eee8da]">
        {ORDER.map((key) => tally[key] > 0 && <span key={key} className={SEGMENT[key]} style={{ width: `${(tally[key] / total) * 100}%` }} />)}
      </div>
      <p className="mt-1.5 text-xs text-[#4f5b54]">
        <span className="font-bold text-[#10291f]">{tally.mslegacy_checked}</span> checked ·{" "}
        <span className="font-bold text-[#10291f]">{tally.developer_document}</span> developer-provided ·{" "}
        {tally.sales_note > 0 && <><span className="font-bold text-[#10291f]">{tally.sales_note}</span> sales note · </>}
        <span className="font-bold text-[#10291f]">{tally.pending}</span> pending
      </p>
    </div>
  );
}

export const PENDING_TEXT = "Information pending confirmation";
