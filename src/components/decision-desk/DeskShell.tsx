import React from "react";
import { deskBodyFont, deskDisplayFont } from "./deskFont";

export function DeskShell({ children }: { children: React.ReactNode }) {
  return <div className={`${deskDisplayFont.variable} ${deskBodyFont.variable} dd min-h-screen`}>{children}</div>;
}

export function DraftBanner() {
  return (
    <div role="status" className="bg-[#6b5222] text-white text-sm font-semibold px-4 py-2.5 text-center">
      Draft preview — visible to the founder and administrators only. Not published, not indexed.
    </div>
  );
}
