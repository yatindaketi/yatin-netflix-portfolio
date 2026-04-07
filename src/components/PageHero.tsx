type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export function PageHero({ eyebrow, title, description }: PageHeroProps) {
  return (
    <section className="relative w-full overflow-hidden pt-20 sm:pt-24">
      <div
        className="absolute inset-0 h-64 bg-cover bg-center sm:h-72"
        style={{
          backgroundImage:
            "linear-gradient(90deg, #141414 10%, transparent 55%), linear-gradient(180deg, rgba(20,20,20,0.3) 0%, #141414 100%), radial-gradient(ellipse at 70% 30%, rgba(229,9,20,0.2), transparent 55%)",
        }}
      />
      <div className="relative mx-auto max-w-[1920px] px-4 py-12 sm:px-8 sm:py-16 lg:px-12">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[var(--netflix-red)]">
          {eyebrow}
        </p>
        <h1 className="mt-2 text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
          {title}
        </h1>
        <p className="mt-3 max-w-2xl text-sm text-zinc-400 sm:text-base">
          {description}
        </p>
      </div>
    </section>
  );
}
