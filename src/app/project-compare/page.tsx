import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { DeskShell, DraftBanner } from "@/components/decision-desk/DeskShell";
import { EvidenceChip, EvidenceStrip, PENDING_TEXT } from "@/components/decision-desk/EvidenceChip";
import { MAX_COMPARE } from "@/components/decision-desk/deskCard";
import { getDeskData, getDossierForDraft } from "@/lib/developers/decisionDesk";
import { PROJECT_STATUS_LABEL, PROJECT_TYPE_LABEL, formatCrore, isMediaCleared, isPubliclyVisible } from "@/lib/developers/projectVisibility";
import type { EvidenceBasis, ProjectDossier } from "@/lib/types/decisionDesk";
import type { DeveloperProject } from "@/lib/types/developerMarketplace";

export const metadata: Metadata = {
  title: "Compare Projects Side by Side | MS LEGACY Decision Desk",
  description: "Compare up to three projects on price, size, configurations, documents on file and what has been checked.",
  // Comparison URLs are user-specific combinations; keep them out of search results.
  robots: { index: false, follow: true },
};

interface Column { project: DeveloperProject; developerName: string; dossier: ProjectDossier | null; showImage: boolean }
type Cell = { text: string | null; basis?: EvidenceBasis };

function factCell(column: Column, label: string, fallback?: string | null): Cell {
  const fact = column.dossier?.keyFacts.find((candidate) => candidate.label === label);
  if (fact) return { text: fact.value ?? null, basis: fact.basis };
  return { text: fallback ?? null, basis: fallback ? "pending" : undefined };
}

export default async function ProjectComparePage({ searchParams }: { searchParams: Promise<{ ids?: string | string[] }> }) {
  const raw = (await searchParams).ids;
  const ids = (Array.isArray(raw) ? raw.join(",") : raw ?? "").split(",").map((id) => id.trim()).filter(Boolean).slice(0, MAX_COMPARE);
  const { projects, developers, previewingDrafts } = await getDeskData();
  // Only projects this visitor is allowed to see can be compared; unknown ids are ignored.
  const columns: Column[] = ids
    .map((id) => projects.find((project) => project.id === id))
    .filter((project): project is DeveloperProject => !!project)
    .map((project) => {
      const isDraft = !isPubliclyVisible(project);
      return {
        project,
        developerName: developers.find((developer) => developer.id === project.developerId)?.name ?? "Developer pending confirmation",
        dossier: isDraft ? getDossierForDraft(project.slug) : null,
        showImage: !!project.cardImage && (isMediaCleared(project.mediaPermissionStatus) || (isDraft && previewingDrafts)),
      };
    });
  const selectedIds = columns.map((column) => column.project.id);
  const others = projects.filter((project) => !selectedIds.includes(project.id));
  const hrefFor = (list: string[]) => (list.length ? `/project-compare?ids=${list.map(encodeURIComponent).join(",")}` : "/projects");
  const documentCell = (column: Column, label: string): Cell => {
    const document = column.dossier?.documents.find((candidate) => candidate.label === label);
    if (!document) return { text: null };
    return { text: document.status === "on_file" ? "On file" : document.status === "stated_only" ? "Stated, not evidenced" : "Not received" };
  };
  const checkCell = (column: Column, label: string): Cell => {
    const check = column.dossier?.checks.find((candidate) => candidate.label === label);
    if (!check) return { text: null };
    return { text: check.state === "done" ? "Done" : check.state === "issue" ? "Done — differences found" : "Not yet done" };
  };

  const groups: { title: string; rows: { label: string; cell: (column: Column) => Cell }[] }[] = [
    { title: "Basics", rows: [
      { label: "Developer", cell: (c) => ({ text: c.developerName }) },
      { label: "Location", cell: (c) => ({ text: [c.project.locality, c.project.microMarket ?? c.project.city].filter(Boolean).join(", ") || null }) },
      { label: "Property type", cell: (c) => ({ text: PROJECT_TYPE_LABEL[c.project.projectType] }) },
      { label: "Project status", cell: (c) => ({ text: PROJECT_STATUS_LABEL[c.project.projectStatus] }) },
      { label: "Configurations", cell: (c) => ({ text: c.project.configurationSummary ?? null }) },
    ] },
    { title: "Price and size", rows: [
      { label: "Starting price", cell: (c) => ({ text: formatCrore(c.project.startingPrice), basis: c.project.startingPrice ? (c.dossier ? "developer_document" : "pending") : undefined }) },
      { label: "Land extent", cell: (c) => factCell(c, "Land extent", c.project.landArea) },
      { label: "Homes", cell: (c) => factCell(c, "Homes", c.project.totalUnits ? String(c.project.totalUnits) : null) },
      { label: "Towers", cell: (c) => ({ text: c.project.towersOrPhases ?? null, basis: c.project.towersOrPhases && c.dossier ? "developer_document" : undefined }) },
      { label: "Possession", cell: (c) => factCell(c, "Possession") },
    ] },
    { title: "Documents and checks", rows: [
      { label: "RERA number", cell: (c) => factCell(c, "RERA registration no.", c.project.reraNumber) },
      { label: "RERA checked on portal", cell: (c) => checkCell(c, "RERA number checked on the Karnataka RERA portal") },
      { label: "Building approval", cell: (c) => documentCell(c, "Sanctioned plan / building approval") },
      { label: "Title documents", cell: (c) => documentCell(c, "Title / encumbrance documents") },
      { label: "Site visit", cell: (c) => checkCell(c, "Site visit") },
    ] },
  ];

  return (
    <DeskShell>
      {columns.some((column) => !isPubliclyVisible(column.project)) && <DraftBanner />}
      <div className="mx-auto max-w-[1320px] px-4 pb-16 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="pt-6 text-sm"><Link href="/projects" className="font-semibold text-[#6b5222] underline underline-offset-4">← Back to the Decision Desk</Link></nav>
        <header className="pb-8 pt-5">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#6b5222]">Comparison view</p>
          <h1 className="mt-2 text-4xl font-semibold text-[#10291f] sm:text-5xl">Side by side</h1>
          <p className="mt-3 max-w-2xl text-base text-[#4f5b54]">Up to {MAX_COMPARE} projects. Each figure keeps its evidence label, so a developer claim is never mistaken for a checked fact.</p>
        </header>

        {columns.length === 0 ? (
          <div className="rounded-xl border border-dashed border-[#b9ad92] bg-[#fffdf8] px-6 py-14 text-center">
            <h2 className="text-2xl font-semibold text-[#10291f]">Nothing to compare yet</h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-[#4f5b54]">Choose Compare on any project card and it will appear here.</p>
            <Link href="/projects" className="mt-5 inline-flex min-h-11 items-center rounded-md bg-[#10291f] px-4 text-sm font-bold text-white">Browse projects</Link>
          </div>
        ) : (
          <div className="relative overflow-x-auto rounded-xl border border-[#ded4bf] bg-[#fffdf8]" tabIndex={0} role="region" aria-label="Project comparison table. Scroll sideways on small screens.">
            <table className="w-full text-left text-sm" style={{ minWidth: `${180 + columns.length * 250}px` }}>
              <caption className="sr-only">Comparison of {columns.map((column) => column.project.name).join(", ")}</caption>
              <thead>
                <tr className="align-top">
                  <td className="w-[180px] border-b border-[#ded4bf] p-4" />
                  {columns.map((column) => (
                    <th key={column.project.id} scope="col" className="border-b border-l border-[#ded4bf] p-4 font-normal">
                      <div className="relative mb-3 aspect-[16/10] overflow-hidden rounded-lg bg-[#10291f]">
                        {column.showImage
                          ? <Image src={column.project.cardImage!} alt="" fill sizes="260px" className="object-cover" />
                          : <span className="dd-ledger flex h-full items-center justify-center text-xs text-[#e9dfc8]">Image pending</span>}
                      </div>
                      <Link href={`/projects/${column.project.slug}`} className="dd-display text-xl font-semibold text-[#10291f] underline-offset-4 hover:underline">{column.project.name}</Link>
                      <div className="mt-2"><EvidenceStrip facts={column.dossier?.keyFacts} /></div>
                      <Link href={hrefFor(selectedIds.filter((id) => id !== column.project.id))} className="mt-2 inline-flex min-h-11 items-center text-sm font-bold text-[#6b5222] underline underline-offset-4">Remove<span className="sr-only"> {column.project.name} from comparison</span></Link>
                    </th>
                  ))}
                </tr>
              </thead>
              {groups.map((group) => (
                <tbody key={group.title}>
                  <tr><th scope="colgroup" colSpan={columns.length + 1} className="bg-[#10291f] px-4 py-2.5 text-left text-xs font-bold uppercase tracking-[0.16em] text-[#e9dfc8]">{group.title}</th></tr>
                  {group.rows.map((row) => (
                    <tr key={row.label} className="align-top">
                      <th scope="row" className="border-b border-[#ebe3d1] p-4 font-semibold text-[#4f5b54]">{row.label}</th>
                      {columns.map((column) => {
                        const cell = row.cell(column);
                        return (
                          <td key={column.project.id} className="border-b border-l border-[#ebe3d1] p-4">
                            {cell.text ? <span className="block break-words font-semibold text-[#1f2a24]">{cell.text}</span> : <span className="block text-[#4f5b54]">{PENDING_TEXT}</span>}
                            {cell.text && cell.basis && <span className="mt-1.5 block"><EvidenceChip basis={cell.basis} compact /></span>}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              ))}
              <tfoot>
                <tr>
                  <td className="p-4" />
                  {columns.map((column) => (
                    <td key={column.project.id} className="border-l border-[#ebe3d1] p-4">
                      <Link href={`/projects/${column.project.slug}#enquire`} className="inline-flex min-h-11 w-full items-center justify-center rounded-md bg-[#10291f] px-3 text-sm font-bold text-white">Enquire<span className="sr-only"> about {column.project.name}</span></Link>
                    </td>
                  ))}
                </tr>
              </tfoot>
            </table>
          </div>
        )}

        {columns.length > 0 && columns.length < MAX_COMPARE && others.length > 0 && (
          <section aria-labelledby="add-project" className="mt-8">
            <h2 id="add-project" className="text-xl font-semibold text-[#10291f]">Add another project</h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {others.slice(0, 12).map((project) => (
                <li key={project.id}><Link href={hrefFor([...selectedIds, project.id])} className="inline-flex min-h-11 items-center rounded-full border border-[#b9ad92] bg-[#fffdf8] px-4 text-sm font-semibold text-[#10291f] hover:bg-[#efe6d2]">+ {project.name}</Link></li>
              ))}
            </ul>
          </section>
        )}

        {columns.length > 1 && (
          <p className="mt-8 text-sm text-[#4f5b54]">Want one conversation about all of these? <Link href={`/project-enquiry?ids=${selectedIds.map(encodeURIComponent).join(",")}&interestType=project_comparison`} className="font-bold text-[#6b5222] underline underline-offset-4">Send a comparison enquiry</Link>.</p>
        )}
      </div>
    </DeskShell>
  );
}
