"use client";

import React, { useState } from "react";
import Link from "next/link";
import { MAX_COMPARE } from "./deskCard";
import { IconScale } from "./DeskIcons";
import { useCompareSelection } from "./useCompareSelection";

/** Adds this project to the shared comparison selection, then offers the comparison view. */
export function CompareButton({ projectId, projectName }: { projectId: string; projectName: string }) {
  const { ids, toggle } = useCompareSelection();
  const [message, setMessage] = useState("");
  const selected = ids.includes(projectId);

  const onToggle = () => {
    const outcome = toggle(projectId);
    setMessage(outcome === "added" ? `${projectName} added to comparison.` : outcome === "removed" ? `${projectName} removed from comparison.` : `You already have ${MAX_COMPARE} projects in your comparison. Remove one first.`);
  };

  return (
    <div className="contents">
      <button type="button" aria-pressed={selected} onClick={onToggle}
        className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-md border px-4 text-sm font-bold ${selected ? "border-[#6b5222] bg-[#e9dfc8] text-[#3d2f10]" : "border-[#10291f] text-[#10291f] hover:bg-[#10291f]/5"}`}>
        <IconScale />{selected ? "Added to compare" : "Compare"}
      </button>
      {selected && (
        <Link href={`/project-compare?ids=${ids.map(encodeURIComponent).join(",")}`} className="inline-flex min-h-12 items-center justify-center rounded-md px-2 text-sm font-bold text-[#6b5222] underline underline-offset-4">
          Open comparison ({ids.length})
        </Link>
      )}
      <span className="sr-only" aria-live="polite">{message}</span>
    </div>
  );
}
