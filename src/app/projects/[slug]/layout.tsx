import { Metadata } from "next";
import { getDeskProject } from "@/lib/developers/decisionDesk";
import { isPubliclyVisible } from "@/lib/developers/projectVisibility";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const found = await getDeskProject(slug);
  if (!found) return { title: "Project not found | MS LEGACY", robots: { index: false, follow: false } };
  const { project, developer } = found;
  const place = [project.locality, project.microMarket ?? project.city].filter(Boolean).join(", ");
  const title = `${project.name}${developer ? ` by ${developer.name}` : ""} — ${place} | MS LEGACY Decision Desk`;
  const description = `${project.name} in ${place}: configurations, key facts, documents on file, cost considerations and commute notes, with developer-provided information kept separate from what MS LEGACY has checked.`;
  const isPublic = isPubliclyVisible(project);
  return {
    title,
    description,
    alternates: { canonical: `/projects/${project.slug}` },
    // Drafts are never indexable, even for a signed-in reviewer's session.
    robots: isPublic ? undefined : { index: false, follow: false, nocache: true },
    openGraph: isPublic ? { title, description, type: "article", locale: "en_IN", url: `/projects/${project.slug}` } : undefined,
  };
}

export default function ProjectSlugLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
