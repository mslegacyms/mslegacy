import Link from "next/link";
import { DeskShell, DraftBanner } from "@/components/decision-desk/DeskShell";
import { DecisionDeskExplorer } from "@/components/decision-desk/DecisionDeskExplorer";
import { EvidenceChip } from "@/components/decision-desk/EvidenceChip";
import { toDeskCard } from "@/components/decision-desk/toCard";
import { getDeskData } from "@/lib/developers/decisionDesk";
import { businessContact } from "@/lib/company/contact";

// Draft visibility depends on who is signed in, so this page is never prerendered or shared between visitors.
export const dynamic = "force-dynamic";

export default async function ProjectsDecisionDeskPage() {
  const { projects, developers, previewingDrafts } = await getDeskData();
  const cards = projects.map((project) => toDeskCard(project, developers, previewingDrafts));
  const hasDrafts = cards.some((card) => card.isDraft);

  return (
    <DeskShell>
      {hasDrafts && <DraftBanner />}

      <section className="relative overflow-hidden bg-[#10291f] text-[#f8f5ef]">
        <div aria-hidden="true" className="absolute inset-y-0 right-0 hidden w-[46%] opacity-[0.18] lg:block" style={{ backgroundImage: "repeating-linear-gradient(180deg,transparent 0 35px,#e9dfc8 35px 36px),repeating-linear-gradient(90deg,transparent 0 119px,#e9dfc8 119px 120px)" }} />
        <div className="relative mx-auto grid max-w-[1320px] gap-8 px-4 pb-20 pt-12 sm:px-6 lg:grid-cols-[1.25fr_1fr] lg:px-8 lg:pb-24 lg:pt-16">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#d9c391]">MS LEGACY · Property Decision Desk</p>
            <h1 className="mt-4 max-w-2xl text-4xl font-semibold leading-[1.1] text-white sm:text-5xl lg:text-[3.4rem]">Know what is proven before you shortlist.</h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#dcd5c4]">
              Every project on this desk shows where each fact came from: the developer&apos;s own papers, a sales note, or a check we ran ourselves. Where we have no evidence, we say so.
            </p>
          </div>
          <aside aria-label="How to read this desk" className="self-end rounded-xl border border-[#3a5a4b] bg-[#17362a] p-5">
            <h2 className="text-lg font-semibold text-white">How to read a listing</h2>
            <ul className="mt-3 space-y-2.5 text-sm text-[#dcd5c4]">
              <li className="flex flex-wrap items-center gap-2"><EvidenceChip basis="mslegacy_checked" /><span>we checked it against a primary source</span></li>
              <li className="flex flex-wrap items-center gap-2"><EvidenceChip basis="developer_document" /><span>printed in the developer&apos;s material</span></li>
              <li className="flex flex-wrap items-center gap-2"><EvidenceChip basis="sales_note" /><span>heard from a sales desk, unsigned</span></li>
              <li className="flex flex-wrap items-center gap-2"><EvidenceChip basis="pending" /><span>no evidence yet</span></li>
            </ul>
          </aside>
        </div>
      </section>

      <DecisionDeskExplorer cards={cards} whatsappNumber={businessContact.whatsappNumber} />

      <section className="border-t border-[#ded4bf] bg-[#fffdf8]">
        <div className="mx-auto grid max-w-[1320px] gap-8 px-4 py-14 sm:px-6 md:grid-cols-3 lg:px-8">
          {[
            { step: "01", title: "Shortlist on facts", body: "Filter by developer, location, type, budget and status. Projects without a confirmed price stay visible until you set a budget." },
            { step: "02", title: "Read the dossier", body: "Each project page separates developer claims from our checks, lists the documents we hold and the ones still missing, and sets out the costs beyond the headline price." },
            { step: "03", title: "Compare, then ask", body: "Put up to three projects side by side. Your enquiry reaches our desk with the project attached, so you never have to explain twice." },
          ].map((item) => (
            <div key={item.step}>
              <p className="dd-display text-3xl font-semibold text-[#8b6e3a]">{item.step}</p>
              <div className="dd-rule my-3" />
              <h2 className="text-xl font-semibold text-[#10291f]">{item.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-[#4f5b54]">{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-[#f8f5ef]">
        <p className="mx-auto max-w-4xl px-4 py-10 text-center text-sm leading-relaxed text-[#4f5b54] sm:px-6">
          Project details, plans, prices, availability, possession dates, approvals and RERA status are shown for information and can change without notice. Verify everything with the developer, on the Karnataka RERA portal and with your own legal adviser before deciding. MS LEGACY is a K-RERA registered agent, not the promoter of these projects. Read the full{" "}
          <Link href="/project-disclaimer" className="font-bold text-[#6b5222] underline underline-offset-4">project disclaimer</Link>.
        </p>
      </section>
    </DeskShell>
  );
}
