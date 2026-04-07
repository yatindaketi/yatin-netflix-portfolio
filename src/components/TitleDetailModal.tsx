"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import type { PortfolioCard } from "@/data/content";
import { getCardActionLinks } from "@/data/content";
import { publicImageSrc } from "@/lib/publicImageSrc";

type TitleDetailModalProps = {
  item: PortfolioCard | null;
  onClose: () => void;
};

function ModalHeroImage({
  imageSrc,
  imageAlt,
  title,
}: {
  imageSrc: string;
  imageAlt?: string;
  title: string;
}) {
  const [failed, setFailed] = useState(false);
  if (failed) return null;
  return (
    <Image
      src={publicImageSrc(imageSrc)}
      alt={imageAlt ?? `${title} banner`}
      fill
      className="object-cover"
      sizes="(max-width: 768px) 100vw, 900px"
      priority={false}
      onError={() => setFailed(true)}
    />
  );
}

export function TitleDetailModal({ item, onClose }: TitleDetailModalProps) {
  const handleEscape = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    },
    [onClose],
  );

  useEffect(() => {
    if (!item) return;
    document.addEventListener("keydown", handleEscape);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = prev;
    };
  }, [item, handleEscape]);

  if (!item) return null;

  if (typeof document === "undefined") return null;

  const links = getCardActionLinks(item);

  return createPortal(
    <div
      className="fixed inset-0 z-[200] flex items-end justify-center sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="detail-modal-title"
    >
      <button
        type="button"
        className="absolute inset-0 bg-black/75 backdrop-blur-sm"
        aria-label="Close details"
        onClick={onClose}
      />

      <div
        className="relative z-10 flex h-[92dvh] w-full max-w-4xl flex-col overflow-hidden rounded-t-2xl border border-white/10 bg-[#181818] shadow-2xl sm:h-[88vh] sm:rounded-xl"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-3 top-3 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-black/60 text-xl leading-none text-white ring-1 ring-white/20 transition hover:bg-black/80"
          aria-label="Close"
        >
          ×
        </button>

        <div className="flex min-h-0 flex-1 flex-col overflow-y-auto">
          <div className={`relative h-[36vh] min-h-[220px] w-full shrink-0 bg-gradient-to-br ${item.gradient}`}>
            {item.imageSrc ? (
              <ModalHeroImage
                key={`${item.id}:${item.imageSrc}`}
                imageSrc={item.imageSrc}
                imageAlt={item.imageAlt}
                title={item.title}
              />
            ) : null}
            <div className="absolute inset-0 bg-gradient-to-t from-[#181818] via-black/30 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-5 sm:p-8">
              <h2
                id="detail-modal-title"
                className="pr-10 text-2xl font-bold leading-tight text-white drop-shadow-lg sm:text-4xl"
              >
                {item.title}
              </h2>
              <p className="mt-2 text-sm font-medium text-green-400 sm:text-base">
                {item.subtitle}
              </p>
            </div>
          </div>

          <div className="flex min-w-0 flex-1 flex-col gap-4 p-5 pb-8 sm:p-8">
            {links.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {links.map(({ label, href }, index) => {
                  const external = href.startsWith("http");
                  const primary = index === 0;
                  return (
                    <a
                      key={`${label}-${href}`}
                      href={href}
                      {...(external
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                      className={
                        primary
                          ? "inline-flex items-center justify-center rounded bg-[var(--netflix-red)] px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-red-900/30 transition hover:bg-[#f40612]"
                          : "inline-flex items-center justify-center rounded border border-white/25 bg-white/10 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/15"
                      }
                    >
                      {label}
                    </a>
                  );
                })}
              </div>
            )}

            <p className="text-sm leading-relaxed text-zinc-300 sm:text-[15px]">
              {item.description}
            </p>

            {item.detail ? (
              <p className="whitespace-pre-line text-sm leading-relaxed text-zinc-400 sm:text-[15px]">
                {item.detail}
              </p>
            ) : null}

            {item.highlights && item.highlights.length > 0 ? (
              <div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-zinc-500">
                  Highlights
                </p>
                <ul className="list-inside list-disc space-y-1.5 text-sm text-zinc-300">
                  {item.highlights.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </div>
            ) : null}

            <div className="flex flex-wrap gap-2">
              {item.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded border border-white/15 bg-white/5 px-2.5 py-1 text-xs text-zinc-200"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}
