import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DeskShell, DraftBanner } from "@/components/decision-desk/DeskShell";
import { DeskGallery } from "@/components/decision-desk/DeskGallery";
import { CompareButton } from "@/components/decision-desk/CompareButton";
import { EvidenceChip, EvidenceStrip, PENDING_TEXT } from "@/components/decision-desk/EvidenceChip";
import { IconAlert, IconChat, IconCheck, IconDash, IconFile, IconMail, IconPin } from "@/components/decision-desk/DeskIcons";
import { whatsappHref } from "@/components/decision-desk/deskCard";
import { ProjectEnquiryForm } from "@/components/projects/ProjectEnquiryForm";
import { getDeskProject } from "@/lib/developers/decisionDesk";
import { PROJECT_STATUS_LABEL, PROJECT_TYPE_LABEL, formatCrore, isMediaCleared, isPubliclyVisible } from "@/lib/developers/projectVisibility";
import { businessContact } from "@/lib/company/contact";
import { getSiteOrigin } from "@/lib/site";
import type { DeskFact } from "@/lib/types/decisionDesk";

const DOC_STATUS = {
  on_file: { label: "On file", className: "bg-[#10291f] text-white" },
  stated_only: { label: "Stated, not evidenced", className: "bg-[#efe6d2] text-[#4d3b17]" },
  not_received: { label: "Not received", className: "bg-white text-[#4f5b54] border border-[#b9b3a4]" },
} as const;

const COMMUTE_LABEL = { transit: "Transit", work: "Work", school: "Education", health: "Healthcare", retail: "Shopping" } as const;

function SectionHeading({ id, eyebrow, title, intro }: { id: string; eyebrow: string; title: string; intro?: string }) {
  return (
    <header className="mb-5">
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#6b5222]">{eyebrow}</p>
      <h2 id={id} className="mt-1 text-2xl font-semibold text-[#10291f] sm:text-[1.75rem]">{title}</h2>
      <div className="dd-rule mt-3" />
      {intro && <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#4f5b54]">{intro}</p>}
    </header>
  );
}

export default async function ProjectDossierPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const found = await getDeskProject(slug);
  if (!found) notFound();
  const { project, developer, unitTypes, dossier, previewingDrafts } = found;

  const isDraft = !isPubliclyVisible(project);
  const mediaCleared = isMediaCleared(project.mediaPermissionStatus);
  const showMedia = mediaCleared || (isDraft && previewingDrafts);
  const gallery = showMedia ? dossier?.gallery ?? [] : [];
  const plans = showMedia || isMediaCleared(project.floorPlanPermissionStatus) ? dossier?.plans ?? [] : [];
  const developerName = developer?.name ?? "Developer pending confirmation";
  const price = formatCrore(project.startingPrice);

  // Listings without an evidence file show their catalogue values as unconfirmed.
  const facts: DeskFact[] = dossier?.keyFacts ?? [
    { label: "RERA registration no.", value: project.reraNumber, basis: "pending" },
    { label: "Land extent", value: project.landArea, basis: "pending" },
    { label: "Homes", value: project.totalUnits ? String(project.totalUnits) : undefined, basis: "pending" },
    { label: "Possession", value: project.possessionDate ?? undefined, basis: "pending" },
    { label: "Availability", basis: "pending" },
  ];

  const jsonLd = !isDraft ? {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Projects", item: `${getSiteOrigin()}/projects` },
      { "@type": "ListItem", position: 2, name: project.name, item: `${getSiteOrigin()}/projects/${project.slug}` },
    ],
  } : null;

  return (
    <DeskShell>
      {jsonLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />}
      {isDraft && <DraftBanner />}

      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="pt-6 text-sm text-[#4f5b54]">
          <ol className="flex flex-wrap items-center gap-2">
            <li><Link href="/projects" className="font-semibold text-[#6b5222] underline underline-offset-4">Decision Desk</Link></li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="font-semibold text-[#1f2a24]">{project.name}</li>
          </ol>
        </nav>

        <header className="grid gap-6 pb-8 pt-5 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#6b5222]">{developerName}</p>
            <h1 className="mt-2 text-4xl font-semibold leading-[1.08] text-[#10291f] sm:text-5xl">{project.name}</h1>
            <p className="mt-3 flex items-start gap-2 text-base text-[#1f2a24]"><span className="mt-0.5 text-[#6b5222]"><IconPin /></span>{[project.locality, project.microMarket ?? project.city].filter(Boolean).join(", ")}</p>
            <ul className="mt-4 flex flex-wrap gap-2 text-sm font-semibold">
              <li className="rounded-full border border-[#b9ad92] bg-[#fffdf8] px-3 py-1">{PROJECT_TYPE_LABEL[project.projectType]}</li>
              <li className="rounded-full border border-[#b9ad92] bg-[#fffdf8] px-3 py-1">{PROJECT_STATUS_LABEL[project.projectStatus]}</li>
              {project.configurationSummary && <li className="rounded-full border border-[#b9ad92] bg-[#fffdf8] px-3 py-1">{project.configurationSummary}</li>}
            </ul>
          </div>
          <div className="rounded-xl border border-[#ded4bf] bg-[#fffdf8] p-4 lg:min-w-[300px]">
            <p className="text-xs font-semibold text-[#4f5b54]">Starting price</p>
            <p className="dd-display text-3xl font-semibold text-[#10291f]">{price ?? <span className="text-lg">{PENDING_TEXT}</span>}</p>
            {price && <p className="mt-1 text-xs text-[#4f5b54]">{dossier ? "Developer-stated. See total-cost considerations below." : "Catalogue figure, unconfirmed."}</p>}
          </div>
        </header>

        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_380px]">
          <div className="min-w-0 space-y-14">
            <DeskGallery images={gallery} projectName={project.name} pendingApproval={!mediaCleared} />

            {/* Mobile action bar */}
            <div className="flex flex-wrap gap-2 lg:hidden">
              <a href="#enquire" className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-md bg-[#10291f] px-4 text-sm font-bold text-white"><IconMail />Enquire</a>
              <a href={whatsappHref(businessContact.whatsappNumber, project.name)} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-md border border-[#10291f] px-4 text-sm font-bold text-[#10291f]"><IconChat />WhatsApp<span className="sr-only"> (opens in a new tab)</span></a>
              <CompareButton projectId={project.id} projectName={project.name} />
            </div>

            {dossier && <p className="max-w-3xl text-lg leading-relaxed text-[#1f2a24]">{dossier.summary}</p>}

            <section aria-labelledby="key-facts">
              <SectionHeading id="key-facts" eyebrow="The file" title="Key facts and where they come from" intro="Each line carries its source. Developer-provided means the figure is printed in the developer's material; it does not mean MS LEGACY has verified it." />
              <div className="mb-5 max-w-md"><EvidenceStrip facts={facts} /></div>
              <dl className="divide-y divide-[#ebe3d1] rounded-xl border border-[#ded4bf] bg-[#fffdf8]">
                {facts.map((fact) => (
                  <div key={fact.label} className="grid gap-1.5 px-4 py-3.5 sm:grid-cols-[210px_1fr_auto] sm:items-start sm:gap-4">
                    <dt className="text-sm font-semibold text-[#4f5b54]">{fact.label}</dt>
                    <dd className="min-w-0 text-sm text-[#1f2a24]">
                      <span className="break-words font-semibold">{fact.value ?? (fact.basis === "pending" ? PENDING_TEXT : "—")}</span>
                      {fact.note && <span className="mt-1 block text-[#4f5b54]">{fact.note}</span>}
                      {isDraft && previewingDrafts && fact.source && <span className="mt-1 block text-xs text-[#6b5222]">Source file: {fact.source}</span>}
                    </dd>
                    <dd className="sm:text-right">{(fact.value || fact.basis !== "pending") && <EvidenceChip basis={fact.basis} />}</dd>
                  </div>
                ))}
              </dl>
            </section>

            <section aria-labelledby="what-we-checked">
              <SectionHeading id="what-we-checked" eyebrow="Our work so far" title="What we checked" intro={dossier ? `Desk review dated ${new Date(dossier.reviewedOn).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}.` : undefined} />
              {dossier ? (
                <ul className="grid gap-3 md:grid-cols-2">
                  {dossier.checks.map((check) => (
                    <li key={check.label} className="flex gap-3 rounded-xl border border-[#ded4bf] bg-[#fffdf8] p-4">
                      <span className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${check.state === "done" ? "bg-[#10291f] text-white" : check.state === "issue" ? "bg-[#e9dfc8] text-[#4d3b17]" : "border border-[#b9b3a4] bg-white text-[#4f5b54]"}`}>
                        {check.state === "done" ? <IconCheck /> : check.state === "issue" ? <IconAlert /> : <IconDash />}
                      </span>
                      <div>
                        <p className="text-sm font-bold text-[#10291f]">{check.label}</p>
                        <p className="text-xs font-bold uppercase tracking-wide text-[#6b5222]">{check.state === "done" ? "Done" : check.state === "issue" ? "Done — differences found" : "Not yet done"}</p>
                        <p className="mt-1 text-sm leading-relaxed text-[#4f5b54]">{check.detail}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="rounded-xl border border-dashed border-[#b9ad92] bg-[#fffdf8] p-5 text-sm text-[#4f5b54]">No desk review is on file for this project yet. {PENDING_TEXT}.</p>
              )}
            </section>

            <section aria-labelledby="documents">
              <SectionHeading id="documents" eyebrow="Paperwork" title="Document and approval status" intro="What MS LEGACY actually holds. A registration number printed on a brochure is not the same as a certificate on file." />
              {dossier ? (
                <ul className="divide-y divide-[#ebe3d1] rounded-xl border border-[#ded4bf] bg-[#fffdf8]">
                  {dossier.documents.map((document) => (
                    <li key={document.label} className="flex flex-wrap items-start justify-between gap-3 px-4 py-3.5">
                      <div className="flex min-w-0 gap-3"><span className="mt-0.5 text-[#6b5222]"><IconFile /></span><div><p className="text-sm font-bold text-[#10291f]">{document.label}</p><p className="text-sm text-[#4f5b54]">{document.detail}</p></div></div>
                      <span className={`rounded-full px-2.5 py-1 text-xs font-bold ${DOC_STATUS[document.status].className}`}>{DOC_STATUS[document.status].label}</span>
                    </li>
                  ))}
                </ul>
              ) : <p className="rounded-xl border border-dashed border-[#b9ad92] bg-[#fffdf8] p-5 text-sm text-[#4f5b54]">{PENDING_TEXT}.</p>}
              {project.reraNumber && (
                <p className="mt-3 text-sm text-[#4f5b54]">Check the registration yourself on the <a href="https://rera.karnataka.gov.in/" target="_blank" rel="noopener noreferrer" className="font-bold text-[#6b5222] underline underline-offset-4">Karnataka RERA portal<span className="sr-only"> (opens in a new tab)</span></a> using the number above.</p>
              )}
            </section>

            <section aria-labelledby="configurations">
              <SectionHeading id="configurations" eyebrow="Homes" title="Configurations" intro={dossier ? "Areas are the developer's. Saleable area includes a share of common areas; RERA carpet area is the usable floor inside your walls." : undefined} />
              {unitTypes.length > 0 ? (
                <div className="relative overflow-x-auto rounded-xl border border-[#ded4bf] bg-[#fffdf8]" tabIndex={0} role="region" aria-label="Configurations table">
                  <table className="w-full min-w-[560px] text-left text-sm">
                    <caption className="sr-only">Unit types for {project.name}</caption>
                    <thead className="bg-[#10291f] text-[#f8f5ef]"><tr>{["Unit type", "Saleable area", "RERA carpet area", "Starting price", "Availability"].map((heading) => <th key={heading} scope="col" className="px-4 py-3 font-semibold">{heading}</th>)}</tr></thead>
                    <tbody className="divide-y divide-[#ebe3d1]">
                      {unitTypes.map((unitType) => (
                        <tr key={unitType.id}>
                          <th scope="row" className="px-4 py-3 font-bold text-[#10291f]">{unitType.unitLabel}</th>
                          <td className="px-4 py-3">{unitType.builtUpArea ?? PENDING_TEXT}</td>
                          <td className="px-4 py-3">{unitType.carpetArea ?? PENDING_TEXT}</td>
                          <td className="px-4 py-3 font-semibold">{unitType.priceLabel ?? PENDING_TEXT}</td>
                          <td className="px-4 py-3">{unitType.availabilityStatus === "check_with_developer" ? PENDING_TEXT : unitType.availabilityStatus === "available" ? "Available" : "Sold out"}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : <p className="rounded-xl border border-dashed border-[#b9ad92] bg-[#fffdf8] p-5 text-sm text-[#4f5b54]">{PENDING_TEXT}.</p>}
              {dossier && <p className="mt-3 text-sm text-[#4f5b54]">Not every unit variant is listed. Availability is never assumed: we confirm it with the developer when you enquire.</p>}
            </section>

            {plans.length > 0 && (
              <section aria-labelledby="plans">
                <SectionHeading id="plans" eyebrow="Drawings" title="Floor plans and layout" intro="Developer drawings. Dimensions are from unfinished surfaces and can vary; rely on the plan attached to your agreement." />
                <ul className="grid gap-4 sm:grid-cols-2">
                  {plans.map((plan) => (
                    <li key={plan.src}>
                      <a href={plan.src} target="_blank" rel="noopener noreferrer" className="group block overflow-hidden rounded-xl border border-[#ded4bf] bg-white">
                        <Image src={plan.src} alt={`${plan.title} for ${project.name}`} width={plan.width} height={plan.height} loading="lazy" sizes="(min-width:640px) 420px, 92vw" className="h-auto w-full" />
                        <span className="flex items-center justify-between gap-2 border-t border-[#ebe3d1] px-4 py-3 text-sm font-bold text-[#10291f]">{plan.title}<span className="text-[#6b5222] underline underline-offset-4">View full size<span className="sr-only"> (opens in a new tab)</span></span></span>
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            <section aria-labelledby="costs">
              <SectionHeading id="costs" eyebrow="Money" title="Total-cost considerations" intro="The headline price is rarely what you pay. These are the lines to get in writing before you book." />
              {dossier ? (
                <>
                  <div className="relative overflow-x-auto rounded-xl border border-[#ded4bf] bg-[#fffdf8]" tabIndex={0} role="region" aria-label="Cost lines table">
                    <table className="w-full min-w-[520px] text-left text-sm">
                      <caption className="sr-only">Prices and charges stated for {project.name}</caption>
                      <thead className="bg-[#efe6d2] text-[#3d2f10]"><tr><th scope="col" className="px-4 py-3 font-semibold">Item</th><th scope="col" className="px-4 py-3 font-semibold">Stated amount</th><th scope="col" className="px-4 py-3 font-semibold">Basis</th></tr></thead>
                      <tbody className="divide-y divide-[#ebe3d1]">
                        {dossier.costLines.map((line) => (
                          <tr key={line.label}><th scope="row" className="px-4 py-3 font-semibold text-[#1f2a24]">{line.label}</th><td className="px-4 py-3 font-bold text-[#10291f]">{line.value}</td><td className="px-4 py-3"><EvidenceChip basis={line.basis} compact /></td></tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[#4f5b54]">{dossier.costNotes.map((note) => <li key={note}>{note}</li>)}</ul>
                  {dossier.paymentPlan && (
                    <div className="mt-6 rounded-xl border border-[#ded4bf] bg-[#fffdf8] p-5">
                      <div className="flex flex-wrap items-center justify-between gap-2"><h3 className="text-lg font-semibold text-[#10291f]">{dossier.paymentPlan.title}</h3><EvidenceChip basis={dossier.paymentPlan.basis} /></div>
                      <ol className="mt-3 divide-y divide-[#ebe3d1] text-sm">{dossier.paymentPlan.rows.map((row) => <li key={row.stage} className="flex justify-between gap-4 py-2.5"><span className="text-[#1f2a24]">{row.stage}</span><span className="shrink-0 font-bold text-[#10291f]">{row.share}</span></li>)}</ol>
                      {dossier.paymentPlan.note && <p className="mt-3 text-sm text-[#4f5b54]">{dossier.paymentPlan.note}</p>}
                    </div>
                  )}
                  <p className="mt-4 text-sm text-[#4f5b54]">Work through stamp duty, registration and loan costs with our <Link href="/calculators" className="font-bold text-[#6b5222] underline underline-offset-4">planning calculators</Link>.</p>
                </>
              ) : <p className="rounded-xl border border-dashed border-[#b9ad92] bg-[#fffdf8] p-5 text-sm text-[#4f5b54]">{PENDING_TEXT}.</p>}
            </section>

            <section aria-labelledby="location">
              <SectionHeading id="location" eyebrow="Getting around" title="Location and commute notes" />
              {project.address && <p className="mb-4 text-sm text-[#1f2a24]"><span className="font-bold">Site address: </span>{project.address}</p>}
              {dossier && dossier.commute.length > 0 ? (
                <>
                  <ul className="grid gap-x-8 gap-y-0 rounded-xl border border-[#ded4bf] bg-[#fffdf8] px-4 sm:grid-cols-2">
                    {dossier.commute.map((item) => (
                      <li key={item.place} className="flex items-baseline justify-between gap-3 border-b border-[#ebe3d1] py-3 text-sm last:border-b-0">
                        <span><span className="mr-2 text-xs font-bold uppercase tracking-wide text-[#6b5222]">{COMMUTE_LABEL[item.category]}</span>{item.place}</span>
                        <span className="shrink-0 font-bold text-[#10291f]">{item.time}</span>
                      </li>
                    ))}
                  </ul>
                  {dossier.commuteNote && <p className="mt-3 flex gap-2 rounded-lg bg-[#efe6d2] p-3 text-sm leading-relaxed text-[#3d2f10]"><span className="mt-0.5 shrink-0"><IconAlert /></span>{dossier.commuteNote}</p>}
                </>
              ) : <p className="rounded-xl border border-dashed border-[#b9ad92] bg-[#fffdf8] p-5 text-sm text-[#4f5b54]">Commute notes: {PENDING_TEXT.toLowerCase()}.</p>}
            </section>

            {project.amenities && project.amenities.length > 0 && (
              <section aria-labelledby="amenities">
                <SectionHeading id="amenities" eyebrow="Shared spaces" title="Amenities listed by the developer" />
                <ul className="flex flex-wrap gap-2">{project.amenities.map((amenity) => <li key={amenity} className="rounded-full border border-[#ded4bf] bg-[#fffdf8] px-3 py-1.5 text-sm font-medium text-[#1f2a24]">{amenity}</li>)}</ul>
                <p className="mt-3 text-sm text-[#4f5b54]">{dossier ? "A selection from the developer's amenity schedule. What is finally delivered is governed by your sale agreement." : `${PENDING_TEXT}.`}</p>
              </section>
            )}

            <section aria-labelledby="brochure">
              <SectionHeading id="brochure" eyebrow="Take away" title="Brochure" />
              <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#ded4bf] bg-[#fffdf8] p-5">
                <p className="max-w-xl text-sm leading-relaxed text-[#4f5b54]">{project.brochurePath && isMediaCleared(project.brochurePermissionStatus) ? "Developer brochure, shared with permission." : dossier?.brochure.note ?? `${PENDING_TEXT}.`}</p>
                {project.brochurePath && isMediaCleared(project.brochurePermissionStatus)
                  ? <a href={project.brochurePath} download className="inline-flex min-h-11 items-center gap-2 rounded-md bg-[#10291f] px-4 text-sm font-bold text-white"><IconFile />Download brochure (PDF)</a>
                  : <a href="#enquire" className="inline-flex min-h-11 items-center gap-2 rounded-md border border-[#10291f] px-4 text-sm font-bold text-[#10291f]"><IconMail />Request the brochure</a>}
              </div>
            </section>

            {isDraft && previewingDrafts && dossier && dossier.openQuestions.length > 0 && (
              <section aria-labelledby="open-questions" className="rounded-xl border-2 border-dashed border-[#6b5222] bg-[#fffdf8] p-5">
                <h2 id="open-questions" className="text-xl font-semibold text-[#10291f]">Owner review: open questions before approval</h2>
                <p className="mt-1 text-sm text-[#4f5b54]">Shown in draft preview only.</p>
                <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-[#1f2a24]">{dossier.openQuestions.map((question) => <li key={question}>{question}</li>)}</ol>
              </section>
            )}
          </div>

          <aside className="space-y-5 lg:sticky lg:top-28 lg:self-start">
            <div className="hidden rounded-xl border border-[#ded4bf] bg-[#fffdf8] p-4 lg:block">
              <p className="text-sm font-bold text-[#10291f]">Talk to the desk about {project.name}</p>
              <div className="mt-3 grid grid-cols-2 gap-2">
                <a href="#enquire" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-[#10291f] px-4 text-sm font-bold text-white hover:bg-[#1d3d30]"><IconMail />Enquire</a>
                <a href={whatsappHref(businessContact.whatsappNumber, project.name)} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md border border-[#10291f] px-4 text-sm font-bold text-[#10291f] hover:bg-[#10291f]/5"><IconChat />WhatsApp<span className="sr-only"> (opens in a new tab)</span></a>
                <div className="col-span-2 grid grid-cols-1 gap-2"><CompareButton projectId={project.id} projectName={project.name} /></div>
              </div>
            </div>
            <div id="enquire" className="scroll-mt-28">
              {project.enquiryEnabled
                ? <ProjectEnquiryForm projectId={project.id} projectName={project.name} developerId={project.developerId} initialInterestType="apartment_enquiry" />
                : <p className="rounded-xl border border-[#ded4bf] bg-[#fffdf8] p-5 text-sm text-[#4f5b54]">Enquiries for this project are paused. <Link href="/contact" className="font-bold text-[#6b5222] underline">Contact MS LEGACY</Link>.</p>}
            </div>
            <p className="text-xs leading-relaxed text-[#4f5b54]">WhatsApp opens a chat with MS LEGACY. To have your enquiry logged against this project in our records, use the form.</p>
          </aside>
        </div>

        <p className="mx-auto max-w-4xl py-12 text-center text-sm leading-relaxed text-[#4f5b54]">
          {project.disclaimer ?? "Information is indicative and subject to change."} MS LEGACY is a K-RERA registered agent, not the promoter of this project. Read the full <Link href="/project-disclaimer" className="font-bold text-[#6b5222] underline underline-offset-4">project disclaimer</Link>.
        </p>
      </div>
    </DeskShell>
  );
}
