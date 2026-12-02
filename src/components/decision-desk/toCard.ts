import "server-only";
import { countByBasis } from "@/lib/types/decisionDesk";
import type { Developer, DeveloperProject } from "@/lib/types/developerMarketplace";
import { getDossierForDraft } from "@/lib/developers/decisionDesk";
import { isMediaCleared } from "@/lib/developers/projectVisibility";
import type { DeskCardData } from "./deskCard";

export function toDeskCard(project: DeveloperProject, developers: Developer[], previewingDrafts: boolean): DeskCardData {
  const isDraft = project.publicVisibility === "draft";
  const dossier = isDraft ? getDossierForDraft(project.slug) : null;
  const cleared = isMediaCleared(project.mediaPermissionStatus);
  const showImage = !!project.cardImage && (cleared || (isDraft && previewingDrafts));
  const scale = [project.landArea, project.totalUnits ? `${project.totalUnits.toLocaleString("en-IN")} homes` : null].filter(Boolean).join(" · ");
  const priceRow = dossier?.costLines.find((line) => line.basis !== "pending");
  return {
    id: project.id,
    slug: project.slug,
    name: project.name,
    developerId: project.developerId ?? "",
    developerName: developers.find((developer) => developer.id === project.developerId)?.name ?? "Developer pending confirmation",
    projectType: project.projectType,
    projectStatus: project.projectStatus,
    area: project.microMarket ?? project.city ?? "Karnataka",
    locality: project.locality ?? "Locality pending confirmation",
    configuration: project.configurationSummary ?? null,
    priceFrom: project.startingPrice ?? null,
    priceNote: dossier ? (project.slug === "tvs-emerald-altura" ? "3 BHK · developer flyer" : priceRow?.basis === "developer_document" ? "Developer-provided" : null) : "Catalogue figure · unconfirmed",
    scale: scale || null,
    reraNumber: project.reraNumber ?? null,
    reraChecked: false,
    image: showImage ? { src: project.cardImage!, alt: dossier?.gallery[0]?.alt ?? `${project.name} — developer image` } : null,
    imagePendingApproval: showImage && !cleared,
    isDraft,
    evidence: dossier ? countByBasis(dossier.keyFacts) : null,
  };
}
