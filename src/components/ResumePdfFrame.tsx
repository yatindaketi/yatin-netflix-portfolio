"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type ResumePdfFrameProps = {
  variant?: "default" | "fullPage";
};

export function ResumePdfFrame({ variant = "default" }: ResumePdfFrameProps) {
  const [status, setStatus] = useState<"checking" | "ok" | "missing">(
    "checking",
  );
  const fullPage = variant === "fullPage";

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        let res = await fetch("/resume.pdf", { method: "HEAD" });
        if (!res.ok) {
          res = await fetch("/resume.pdf", {
            headers: { Range: "bytes=0-0" },
          });
        }
        const ok = res.ok || res.status === 206;
        if (!cancelled) setStatus(ok ? "ok" : "missing");
      } catch {
        if (!cancelled) setStatus("missing");
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  if (status === "checking") {
    return (
      <div
        className={`flex items-center justify-center bg-zinc-950 text-sm text-zinc-400 ${fullPage ? "h-full flex-1" : "min-h-[70dvh] rounded-md border border-white/10 bg-black/40"}`}
      >
        Loading PDF…
      </div>
    );
  }

  if (status === "missing") {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-4 bg-zinc-950 px-6 text-center ${fullPage ? "h-full flex-1" : "min-h-[50dvh] rounded-md border border-dashed border-white/20 bg-black/40 py-16"}`}
      >
        <p className="max-w-md text-sm text-zinc-300">
          No PDF found. Add your résumé as:
        </p>
        <code className="rounded bg-black/60 px-3 py-2 text-sm text-[var(--netflix-red)]">
          public/resume.pdf
        </code>
        <p className="max-w-md text-xs text-zinc-500">
          Then refresh this page — the file is served at{" "}
          <span className="text-zinc-400">/resume.pdf</span>.
        </p>
        <Link
          href="/"
          className="text-sm font-medium text-white underline underline-offset-4 hover:text-zinc-300"
        >
          Back to Home
        </Link>
      </div>
    );
  }

  return (
    <div
      className={`flex overflow-hidden bg-zinc-950 ${fullPage ? "h-full min-h-0 w-full flex-1" : "min-h-0 flex-1 flex-col rounded-md border border-white/10"}`}
    >
      <object
        data="/resume.pdf#view=FitH"
        type="application/pdf"
        className={
          fullPage
            ? "h-full min-h-0 w-full flex-1 border-0"
            : "h-[min(85dvh,calc(100dvh-10rem))] w-full flex-1 sm:h-[min(88dvh,calc(100dvh-9rem))]"
        }
      >
        <div className="flex min-h-[50dvh] flex-col items-center justify-center gap-4 p-8 text-center">
          <p className="text-sm text-zinc-400">
            This browser can&apos;t embed the PDF inline.
          </p>
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded bg-[var(--netflix-red)] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#f40612]"
          >
            Open PDF
          </a>
        </div>
      </object>
    </div>
  );
}
