"use client";

import { useState } from "react";
import type { PortfolioCard } from "@/data/content";
import { MediaCard } from "./MediaCard";
import { TitleDetailModal } from "./TitleDetailModal";

type ContentRowProps = {
  title: string;
  items: PortfolioCard[];
  /** `modal` opens a Netflix-style detail panel; `link` uses href navigation. */
  interaction?: "link" | "modal";
};

export function ContentRow({
  title,
  items,
  interaction = "link",
}: ContentRowProps) {
  const [selected, setSelected] = useState<PortfolioCard | null>(null);

  return (
    <section className="relative z-10 -mt-4 mb-8 sm:-mt-6 sm:mb-10">
      <div className="mx-auto max-w-[1920px] px-4 sm:px-8 lg:px-12">
        <h2 className="mb-3 text-lg font-semibold text-zinc-100 sm:text-xl md:text-2xl">
          {title}
        </h2>
        <div className="group/row relative">
          <div
            className="scrollbar-hide flex gap-2 overflow-x-auto pb-4 pt-1 [-webkit-overflow-scrolling:touch] sm:gap-3"
            tabIndex={0}
            role="region"
            aria-label={title}
          >
            {items.map((item) => (
              <MediaCard
                key={item.id}
                item={item}
                interaction={interaction}
                onOpenModal={
                  interaction === "modal"
                    ? () => setSelected(item)
                    : undefined
                }
              />
            ))}
          </div>
        </div>
      </div>

      {interaction === "modal" ? (
        <TitleDetailModal
          item={selected}
          onClose={() => setSelected(null)}
        />
      ) : null}
    </section>
  );
}
