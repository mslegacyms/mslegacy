"use client";

import React, { useId, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { PROJECT_STATUS_LABEL, PROJECT_TYPE_LABEL, formatCrore } from "@/lib/developers/projectVisibility";
import { EvidenceStrip, PENDING_TEXT } from "./EvidenceChip";
import { BUDGET_BANDS, MAX_COMPARE, whatsappHref, type DeskCardData } from "./deskCard";
import { useCompareSelection } from "./useCompareSelection";
import { IconChat, IconMail, IconPin, IconScale, IconSearch } from "./DeskIcons";

interface Props { cards: DeskCardData[]; whatsappNumber: string }

export function DecisionDeskExplorer({ cards, whatsappNumber }: Props) {
  const [query, setQuery] = useState("");
  const [developer, setDeveloper] = useState("all");
  const [area, setArea] = useState("all");
  const [type, setType] = useState("all");
  const [budget, setBudget] = useState("all");
  const [status, setStatus] = useState("all");
  const [notice, setNotice] = useState("");
  const formId = useId();

  const selection = useCompareSelection();
  const compare = useMemo(() => { const known = new Set(cards.map((card) => card.id)); return selection.ids.filter((id) => known.has(id)); }, [cards, selection.ids]);

  const options = useMemo(() => {
    const unique = (values: string[]) => Array.from(new Set(values.filter(Boolean))).sort((a, b) => a.localeCompare(b));
    return {
      developers: unique(cards.map((card) => card.developerName)),
      areas: unique(cards.map((card) => card.area)),
      types: Array.from(new Set(cards.map((card) => card.projectType))),
      statuses: Array.from(new Set(cards.map((card) => card.projectStatus))),
    };
  }, [cards]);

  const band = BUDGET_BANDS.find((candidate) => candidate.value === budget) ?? BUDGET_BANDS[0];
  const needle = query.trim().toLowerCase();
  const results = cards.filter((card) => {
    if (developer !== "all" && card.developerName !== developer) return false;
    if (area !== "all" && card.area !== area) return false;
    if (type !== "all" && card.projectType !== type) return false;
    if (status !== "all" && card.projectStatus !== status) return false;
    if (band.value !== "all" && (card.priceFrom === null || card.priceFrom < band.min || card.priceFrom > band.max)) return false;
    if (needle && ![card.name, card.developerName, card.locality, card.area, card.configuration ?? ""].some((field) => field.toLowerCase().includes(needle))) return false;
    return true;
  });
  const activeFilters = [developer, area, type, budget, status].filter((value) => value !== "all").length + (needle ? 1 : 0);
  const hiddenByBudget = band.value !== "all" ? cards.filter((card) => card.priceFrom === null).length : 0;

  const reset = () => { setQuery(""); setDeveloper("all"); setArea("all"); setType("all"); setBudget("all"); setStatus("all"); };
  const toggleCompare = (card: DeskCardData) => {
    const outcome = selection.toggle(card.id);
    setNotice(outcome === "added" ? `${card.name} added to comparison.` : outcome === "removed" ? `${card.name} removed from comparison.` : `You can compare up to ${MAX_COMPARE} projects. Remove one to add ${card.name}.`);
  };

  const selectClass = "h-11 w-full rounded-md border border-[#b9ad92] bg-white px-3 text-sm font-medium text-[#1f2a24]";
  const labelClass = "mb-1 block text-xs font-bold uppercase tracking-wide text-[#4f5b54]";
  const field = (id: string, label: string, value: string, onChange: (value: string) => void, children: React.ReactNode) => (
    <div>
      <label htmlFor={`${formId}-${id}`} className={labelClass}>{label}</label>
      <select id={`${formId}-${id}`} value={value} onChange={(event) => onChange(event.target.value)} className={selectClass}>{children}</select>
    </div>
  );

  const filterFields = (
    <>
      {field("developer", "Developer", developer, setDeveloper, <><option value="all">All developers</option>{options.developers.map((name) => <option key={name} value={name}>{name}</option>)}</>)}
      {field("area", "Location", area, setArea, <><option value="all">All locations</option>{options.areas.map((name) => <option key={name} value={name}>{name}</option>)}</>)}
      {field("type", "Property type", type, setType, <><option value="all">All types</option>{options.types.map((value) => <option key={value} value={value}>{PROJECT_TYPE_LABEL[value]}</option>)}</>)}
      {field("budget", "Budget (starting price)", budget, setBudget, BUDGET_BANDS.map((option) => <option key={option.value} value={option.value}>{option.label}</option>))}
      {field("status", "Project status", status, setStatus, <><option value="all">Any status</option>{options.statuses.map((value) => <option key={value} value={value}>{PROJECT_STATUS_LABEL[value]}</option>)}</>)}
    </>
  );

  return (
    <div className="mx-auto w-full max-w-[1320px] px-4 sm:px-6 lg:px-8">
      {/* Search + filters: the "desk bar" */}
      <section aria-label="Search and filter projects" className="-mt-8 relative z-10 rounded-xl border border-[#ded4bf] bg-[#fffdf8] p-4 shadow-[0_12px_40px_-24px_rgba(16,41,31,.55)] sm:p-5">
        <div className="relative">
          <label htmlFor={`${formId}-q`} className="sr-only">Search by project, developer or locality</label>
          <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#6b5222]"><IconSearch /></span>
          <input id={`${formId}-q`} type="search" value={query} onChange={(event) => setQuery(event.target.value)}
            placeholder="Search project, developer or locality" autoComplete="off"
            className="h-12 w-full rounded-md border border-[#b9ad92] bg-white pl-10 pr-3 text-base text-[#1f2a24] placeholder:text-[#6a746d]" />
        </div>
        <details className="group mt-3 md:hidden">
          <summary className="flex h-11 cursor-pointer list-none items-center justify-between rounded-md border border-[#b9ad92] bg-white px-3 text-sm font-bold text-[#10291f]">
            <span>Filters{activeFilters > 0 ? ` (${activeFilters} active)` : ""}</span>
            <span aria-hidden="true" className="transition-transform group-open:rotate-180">▾</span>
          </summary>
          <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">{filterFields}</div>
        </details>
        <div className="mt-4 hidden grid-cols-5 gap-3 md:grid">{filterFields}</div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#ebe3d1] pt-3">
          <p aria-live="polite" className="text-sm font-semibold text-[#1f2a24]">
            {results.length} of {cards.length} {cards.length === 1 ? "project" : "projects"}
            {hiddenByBudget > 0 && <span className="font-normal text-[#4f5b54]"> · {hiddenByBudget} without a confirmed price are hidden by the budget filter</span>}
          </p>
          {activeFilters > 0 && <button type="button" onClick={reset} className="min-h-11 rounded-md px-3 text-sm font-bold text-[#6b5222] underline underline-offset-4">Clear all filters</button>}
        </div>
      </section>

      <p className="sr-only" aria-live="polite">{notice}</p>

      {results.length === 0 ? (
        <div className="my-12 rounded-xl border border-dashed border-[#b9ad92] bg-[#fffdf8] px-6 py-14 text-center">
          <h2 className="text-2xl font-semibold text-[#10291f]">No projects match these filters</h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-[#4f5b54]">Widen the budget or location, or tell us what you are looking for and the desk will search for you.</p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <button type="button" onClick={reset} className="min-h-11 rounded-md border border-[#10291f] px-4 text-sm font-bold text-[#10291f]">Clear all filters</button>
            <Link href="/project-enquiry" className="inline-flex min-h-11 items-center rounded-md bg-[#10291f] px-4 text-sm font-bold text-white">Ask the desk</Link>
          </div>
        </div>
      ) : (
        <ul className="my-8 grid list-none grid-cols-1 gap-6 p-0 md:grid-cols-2 xl:grid-cols-3">
          {results.map((card, index) => {
            const selected = compare.includes(card.id);
            const price = formatCrore(card.priceFrom ?? undefined);
            return (
              <li key={card.id} className="flex">
                <article aria-labelledby={`${formId}-${card.id}`} className="flex w-full flex-col overflow-hidden rounded-xl border border-[#ded4bf] bg-[#fffdf8] transition-shadow hover:shadow-[0_18px_44px_-28px_rgba(16,41,31,.6)]">
                  <div className="relative aspect-[16/10] bg-[#10291f]">
                    {card.image ? (
                      <Image src={card.image.src} alt={card.image.alt} fill sizes="(min-width:1280px) 420px, (min-width:768px) 50vw, 100vw" className="object-cover" priority={index === 0} />
                    ) : (
                      <div className="dd-ledger flex h-full flex-col items-center justify-center gap-1 px-6 text-center text-[#e9dfc8]">
                        <span className="dd-display text-lg font-semibold">Image pending</span>
                        <span className="text-xs">Shown once the developer&apos;s usage permission is on file</span>
                      </div>
                    )}
                    <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
                      {card.isDraft && <span className="rounded bg-[#6b5222] px-2 py-1 text-xs font-bold uppercase tracking-wide text-white">Draft</span>}
                      <span className="rounded bg-[#fffdf8] px-2 py-1 text-xs font-bold text-[#10291f]">{PROJECT_STATUS_LABEL[card.projectStatus]}</span>
                    </div>
                    {card.image && card.imagePendingApproval && (
                      <span className="absolute bottom-0 left-0 right-0 bg-[#10291f]/85 px-3 py-1 text-xs text-[#f8f5ef]">Developer render · usage approval pending</span>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col p-5">
                    <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#6b5222]">{card.developerName}</p>
                    <h2 id={`${formId}-${card.id}`} className="mt-1 text-2xl font-semibold leading-tight text-[#10291f]">
                      <Link href={`/projects/${card.slug}`} className="hover:underline underline-offset-4">{card.name}</Link>
                    </h2>
                    <p className="mt-1.5 flex items-start gap-1.5 text-sm text-[#4f5b54]"><span className="mt-0.5 text-[#6b5222]"><IconPin /></span>{card.locality}, {card.area}</p>

                    <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3 border-y border-[#ebe3d1] py-4 text-sm">
                      <div><dt className="text-xs font-semibold text-[#4f5b54]">Starting price</dt><dd className="font-bold text-[#10291f]">{price ?? <span className="font-semibold text-[#4f5b54]">{PENDING_TEXT}</span>}{price && card.priceNote && <span className="block text-xs font-medium text-[#4f5b54]">{card.priceNote}</span>}</dd></div>
                      <div><dt className="text-xs font-semibold text-[#4f5b54]">Configurations</dt><dd className="font-bold text-[#10291f]">{card.configuration ?? <span className="font-semibold text-[#4f5b54]">{PENDING_TEXT}</span>}</dd></div>
                      <div><dt className="text-xs font-semibold text-[#4f5b54]">Scale</dt><dd className="font-semibold text-[#1f2a24]">{card.scale ?? <span className="text-[#4f5b54]">{PENDING_TEXT}</span>}</dd></div>
                      <div><dt className="text-xs font-semibold text-[#4f5b54]">RERA</dt><dd className="font-semibold text-[#1f2a24]">{card.reraNumber ? (card.reraChecked ? "Checked on portal" : "Number stated · not yet checked") : PENDING_TEXT}</dd></div>
                    </dl>

                    <div className="mt-4"><EvidenceStrip counts={card.evidence ?? undefined} /></div>

                    <div className="mt-5 grid grid-cols-2 gap-2 pt-1 sm:grid-cols-[1fr_1fr_auto]">
                      <Link href={`/projects/${card.slug}#enquire`} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-[#10291f] px-3 text-sm font-bold text-white hover:bg-[#1d3d30]"><IconMail />Enquire<span className="sr-only"> about {card.name}</span></Link>
                      <a href={whatsappHref(whatsappNumber, card.name)} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-[#10291f] px-3 text-sm font-bold text-[#10291f] hover:bg-[#10291f]/5"><IconChat />WhatsApp<span className="sr-only"> MS LEGACY about {card.name} (opens in a new tab)</span></a>
                      <button type="button" aria-pressed={selected} onClick={() => toggleCompare(card)}
                        className={`col-span-2 inline-flex min-h-11 items-center justify-center gap-2 rounded-md border px-3 text-sm font-bold sm:col-span-1 ${selected ? "border-[#6b5222] bg-[#e9dfc8] text-[#3d2f10]" : "border-[#b9ad92] text-[#10291f] hover:bg-[#10291f]/5"}`}>
                        <IconScale />{selected ? "Added" : "Compare"}<span className="sr-only"> {card.name}</span>
                      </button>
                    </div>
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
      )}

      {compare.length > 0 && (
        <div role="region" aria-label="Comparison tray" className="sticky bottom-3 z-20 mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#8b6e3a] bg-[#10291f] px-4 py-3 text-white shadow-xl">
          <p className="text-sm"><span className="font-bold">{compare.length} of {MAX_COMPARE}</span> selected: {cards.filter((card) => compare.includes(card.id)).map((card) => card.name).join(", ")}</p>
          <div className="flex gap-2">
            <button type="button" onClick={() => { selection.clear(); setNotice("Comparison cleared."); }} className="min-h-11 rounded-md px-3 text-sm font-bold text-[#e9dfc8] underline underline-offset-4">Clear</button>
            <Link href={`/project-compare?ids=${compare.map(encodeURIComponent).join(",")}`} className="inline-flex min-h-11 items-center rounded-md bg-[#e9dfc8] px-4 text-sm font-bold text-[#10291f]">{compare.length === 1 ? "Open comparison" : `Compare ${compare.length} projects`}</Link>
          </div>
        </div>
      )}
    </div>
  );
}
