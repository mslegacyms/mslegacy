import "server-only";
import { getProjects, getUnitTypesForProject } from "./projects";
import { getDevelopers } from "./developers";
import { getCurrentUserProfile } from "../auth/getCurrentUserProfile";
import { draftDevelopers, draftDossiers, draftProjects, draftUnitTypes } from "../data/decisionDeskDrafts";
import type { Developer, DeveloperProject, ProjectUnitType } from "../types/developerMarketplace";
import type { ProjectDossier } from "../types/decisionDesk";
import { isPubliclyVisible } from "./projectVisibility";

/** Same roles that may record a publishing decision (see actions/projectPublishingDecisions.ts). */
const DRAFT_REVIEW_ROLES = ["founder", "admin"];

/**
 * Drafts are visible to a signed-in founder/admin, or on a non-production machine
 * that sets MSLEGACY_DRAFT_PREVIEW=1 for local review. Everyone else never receives them.
 */
export async function canPreviewDrafts(): Promise<boolean> {
  const localPreview = process.env.MSLEGACY_DRAFT_PREVIEW === "1"
    && process.env.VERCEL_ENV !== "production"
    && process.env.MSLEGACY_ENV !== "production";
  // Always resolve the request's session first so this is evaluated per request, never at build time.
  const profile = await getCurrentUserProfile();
  if (localPreview) return true;
  return !!profile && DRAFT_REVIEW_ROLES.includes(profile.role);
}

export interface DeskData {
  projects: DeveloperProject[];
  developers: Developer[];
  previewingDrafts: boolean;
}

/** One catalogue: published records plus (for reviewers only) drafts. Slugs are unique; a saved record always wins over a draft file entry. */
export async function getDeskData(): Promise<DeskData> {
  const [allProjects, allDevelopers, previewingDrafts] = await Promise.all([getProjects(), getDevelopers(), canPreviewDrafts()]);
  const projects = allProjects.filter(isPubliclyVisible);
  const developers = [...allDevelopers];
  if (previewingDrafts) {
    const knownSlugs = new Set(allProjects.map((project) => project.slug));
    for (const draft of draftProjects) if (!knownSlugs.has(draft.slug)) projects.push(draft);
    const knownDeveloperIds = new Set(allDevelopers.map((developer) => developer.id));
    for (const developer of draftDevelopers) if (!knownDeveloperIds.has(developer.id)) developers.push(developer);
  }
  // Reviewers see drafts first; the public order is alphabetical.
  projects.sort((a, b) => Number(isPubliclyVisible(a)) - Number(isPubliclyVisible(b)) || a.name.localeCompare(b.name));
  return { projects, developers, previewingDrafts };
}

export interface DeskProject {
  project: DeveloperProject;
  developer: Developer | null;
  unitTypes: ProjectUnitType[];
  dossier: ProjectDossier | null;
  previewingDrafts: boolean;
}

export async function getDeskProject(slug: string): Promise<DeskProject | null> {
  const { projects, developers, previewingDrafts } = await getDeskData();
  const project = projects.find((candidate) => candidate.slug === slug);
  if (!project) return null;
  const isDraftFile = draftProjects.some((draft) => draft.id === project.id);
  const unitTypes = isDraftFile
    ? draftUnitTypes.filter((unitType) => unitType.projectId === project.id)
    : await getUnitTypesForProject(project.id);
  // A dossier is attached only when its evidence belongs to this exact record.
  const dossier = isDraftFile ? draftDossiers[slug] ?? null : null;
  return { project, developer: developers.find((d) => d.id === project.developerId) ?? null, unitTypes, dossier, previewingDrafts };
}

export function getDossierForDraft(slug: string): ProjectDossier | null {
  return draftDossiers[slug] ?? null;
}
