"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import type { PortfolioCard } from "@/data/content";
import { publicImageSrc } from "@/lib/publicImageSrc";

type MediaCardProps = {
  item: PortfolioCard;
  interaction?: "link" | "modal";
  onOpenModal?: () => void;
};

function CardCoverImage({
  src,
  alt,
}: {
  src: string;
  alt: string;
}) {
  const [failed, setFailed] = useState(false);
  if (failed) return null;
  return (
    <Image
      src={publicImageSrc(src)}
      alt={alt}
      fill
      className="object-cover opacity-85 transition duration-300 group-hover:opacity-100"
      sizes="(max-width: 640px) 280px, (max-width: 1024px) 320px, 340px"
      onError={() => setFailed(true)}
    />
  );
}

export function MediaCard({
  item,
  interaction = "link",
  onOpenModal,
}: MediaCardProps) {
  const inner = (
    <article
      className={`group relative aspect-video w-[min(100%,280px)] shrink-0 cursor-pointer overflow-hidden rounded-md bg-zinc-900 shadow-lg transition duration-300 ease-out will-change-transform sm:w-[300px] md:w-[320px] lg:w-[340px] ${
        "hover:z-20 hover:scale-105 hover:shadow-2xl hover:shadow-black/60"
      }`}
    >
      <div className={`absolute inset-0 bg-gradient-to-br ${item.gradient} opacity-90 transition group-hover:opacity-100`} />
      {item.imageSrc ? (
        <CardCoverImage
          key={`${item.id}:${item.imageSrc}`}
          src={item.imageSrc}
          alt={item.imageAlt ?? `${item.title} cover image`}
        />
      ) : null}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
      <div className="absolute inset-0 flex flex-col justify-end p-3 sm:p-4">
        <p className="text-[10px] font-semibold uppercase tracking-wider text-zinc-300 sm:text-xs">
          {item.subtitle}
        </p>
        <h3 className="mt-0.5 text-sm font-bold text-white sm:text-base">
          {item.title}
        </h3>
        <p className="mt-2 line-clamp-2 text-xs leading-snug text-zinc-300 opacity-0 transition duration-200 group-hover:opacity-100 sm:text-sm">
          {item.description}
        </p>
        <div className="mt-2 flex flex-wrap gap-1.5 opacity-0 transition duration-200 group-hover:opacity-100">
          {item.tags.slice(0, 4).map((tag) => (
            <span
              key={tag}
              className="rounded-sm bg-white/15 px-1.5 py-0.5 text-[10px] font-medium text-white"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </article>
  );

  if (interaction === "modal") {
    return (
      <div
        role="button"
        tabIndex={0}
        className="block outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#141414]"
        onClick={() => onOpenModal?.()}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onOpenModal?.();
          }
        }}
      >
        {inner}
      </div>
    );
  }

  if (item.href?.startsWith("http")) {
    return (
      <a
        href={item.href}
        target="_blank"
        rel="noopener noreferrer"
        className="block"
      >
        {inner}
      </a>
    );
  }

  if (item.href) {
    return (
      <Link href={item.href} className="block">
        {inner}
      </Link>
    );
  }

  return inner;
}
