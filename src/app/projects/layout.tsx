import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Property Decision Desk | Compare Bengaluru Projects with Evidence | MS LEGACY",
  description: "Search and compare residential projects in Bengaluru and Karnataka. Each listing separates developer-provided information from what MS LEGACY has checked, with documents, costs and commute notes.",
  alternates: { canonical: "/projects" },
  openGraph: {
    title: "Property Decision Desk | MS LEGACY",
    description: "Know what is proven before you shortlist: evidence-labelled project dossiers, cost considerations and side-by-side comparison.",
    type: "website",
    locale: "en_IN",
    url: "/projects",
  },
};

export default function ProjectsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
