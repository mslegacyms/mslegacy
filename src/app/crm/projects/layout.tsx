import React from "react";
import Link from "next/link";
import { canPreviewDrafts } from "@/lib/developers/decisionDesk";
import { getProjects } from "@/lib/developers/projects";
import { draftDossiers, draftProjects } from "@/lib/data/decisionDeskDrafts";
import { countByBasis } from "@/lib/types/decisionDesk";

/**
 * Lists prepared draft listings above the existing Projects Catalog.
 * It adds no publishing path of its own: drafts enter the catalogue through Data Import
 * and are released only through Publishing Review, exactly as before.
 */
export default async function CrmProjectsLayout({ children }: { children: React.ReactNode }) {
  const [saved, canPreview] = await Promise.all([getProjects(), canPreviewDrafts()]);
  const savedSlugs = new Set(saved.map((project) => project.slug));
  const waiting = draftProjects.filter((draft) => !savedSlugs.has(draft.slug));

  return (
    <div className="space-y-8 font-sans">
      {waiting.length > 0 && (
        <section aria-labelledby="draft-queue" className="rounded border border-[#8b6e3a] bg-[#fffdf8] p-6">
          <h2 id="draft-queue" className="font-sans text-lg font-bold text-[#10291f]">Draft listings awaiting owner approval ({waiting.length})</h2>
          <p className="mt-1 max-w-3xl text-xs leading-relaxed text-slate-600">
            Prepared from developer folders and held as drafts. They are not in the public catalogue. To take one forward: confirm its facts and image permissions, load it through <Link href="/crm/data-import" className="font-bold text-[#6b5222] underline">Data Import</Link> as a draft, then record the decision in <Link href="/crm/project-publishing-review" className="font-bold text-[#6b5222] underline">Publishing Review</Link>.
          </p>
          <ul className="mt-4 divide-y divide-slate-100 text-xs">
            {waiting.map((draft) => {
              const dossier = draftDossiers[draft.slug];
              const counts = dossier ? countByBasis(dossier.keyFacts) : null;
              return (
                <li key={draft.id} className="flex flex-wrap items-center justify-between gap-3 py-3">
                  <div>
                    <p className="text-sm font-bold text-[#10291f]">{draft.name} <span className="ml-1 rounded bg-slate-500/10 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-slate-600">draft</span></p>
                    <p className="text-slate-600">{draft.locality} · RERA no. as stated: <span className="font-mono">{draft.reraNumber}</span></p>
                    {counts && dossier && <p className="text-slate-600">{counts.developer_document} developer-provided · {counts.sales_note} sales note · {counts.pending} pending · {counts.mslegacy_checked} checked · {dossier.openQuestions.length} open questions</p>}
                  </div>
                  {canPreview
                    ? <Link href={`/projects/${draft.slug}`} className="rounded border border-[#10291f] px-3 py-2 text-xs font-bold text-[#10291f]">Preview draft page</Link>
                    : <span className="text-slate-500">Preview is limited to founder and administrator roles</span>}
                </li>
              );
            })}
          </ul>
        </section>
      )}
      {children}
    </div>
  );
}
