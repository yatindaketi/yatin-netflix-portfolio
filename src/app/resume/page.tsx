import Link from "next/link";
import { ResumePdfFrame } from "@/components/ResumePdfFrame";

export default function ResumePage() {
  return (
    <div className="relative flex h-full min-h-0 flex-1 flex-col bg-black">
      <div className="pointer-events-none absolute right-2 top-2 z-10 flex gap-2 sm:right-3 sm:top-3">
        <Link
          href="/"
          className="pointer-events-auto rounded bg-black/70 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-sm transition hover:bg-black/90 sm:text-sm"
        >
          Home
        </Link>
        <a
          href="/resume.pdf"
          download
          className="pointer-events-auto rounded bg-[var(--netflix-red)]/95 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-sm transition hover:bg-[#f40612] sm:text-sm"
        >
          Download
        </a>
      </div>
      <ResumePdfFrame variant="fullPage" />
    </div>
  );
}
