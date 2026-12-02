import Image from "next/image";
import type { DeskGalleryImage } from "@/lib/types/decisionDesk";

/** Scroll-snap gallery: works with touch, mouse and keyboard without any script. */
export function DeskGallery({ images, projectName, pendingApproval }: { images: DeskGalleryImage[]; projectName: string; pendingApproval: boolean }) {
  if (images.length === 0) {
    return (
      <div className="dd-ledger flex aspect-[16/9] flex-col items-center justify-center rounded-xl bg-[#10291f] px-6 text-center text-[#e9dfc8]">
        <p className="dd-display text-2xl font-semibold">Images pending</p>
        <p className="mt-1 text-sm">Photographs and renders appear once the developer&apos;s usage permission is on file.</p>
      </div>
    );
  }
  return (
    <figure>
      <div className="dd-strip flex gap-3 overflow-x-auto rounded-xl pb-2" tabIndex={0} role="group" aria-label={`${projectName} image gallery, ${images.length} ${images.length === 1 ? "image" : "images"}. Scroll sideways for more.`}>
        {images.map((image, index) => (
          <div key={image.src} className={`relative shrink-0 overflow-hidden rounded-xl bg-[#10291f] ${images.length === 1 ? "w-full" : "w-[88%] md:w-[72%]"}`} style={{ aspectRatio: "16 / 10" }}>
            <Image src={image.src} alt={image.alt} fill priority={index === 0} loading={index === 0 ? undefined : "lazy"}
              sizes="(min-width:1024px) 760px, 90vw" className="object-cover" />
            <span className="absolute bottom-0 left-0 right-0 bg-[#10291f]/85 px-3 py-1.5 text-xs text-[#f8f5ef]">{index + 1} / {images.length} · {image.credit}</span>
          </div>
        ))}
      </div>
      <figcaption className="mt-2 text-sm text-[#4f5b54]">
        Images supplied by the developer.{pendingApproval ? " Usage approval is pending; they are shown in this draft for review only." : ""}
      </figcaption>
    </figure>
  );
}
