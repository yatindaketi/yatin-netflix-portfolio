import Link from "next/link";
import { profile } from "@/data/content";

export function Hero() {
  return (
    <section className="relative min-h-[75vh] w-full overflow-hidden sm:min-h-[80vh]">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "linear-gradient(77deg, rgba(0,0,0,0.85) 25%, rgba(0,0,0,0.45) 55%), linear-gradient(180deg, transparent 60%, #141414 100%), radial-gradient(ellipse at 20% 20%, rgba(229,9,20,0.25), transparent 50%), radial-gradient(ellipse at 80% 80%, rgba(59,130,246,0.12), transparent 45%)",
        }}
      />
      <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20width=%2240%22%20height=%2240%22%3E%3Cpath%20d=%22M0%2040h40V0%22%20fill=%22none%22%20stroke=%22%23fff%22%20stroke-opacity=%22.03%22/%3E%3C/svg%3E')]" />

      <div className="relative mx-auto flex min-h-[75vh] max-w-[1920px] flex-col justify-end px-4 pb-24 pt-28 sm:min-h-[80vh] sm:px-8 sm:pb-32 sm:pt-36 lg:px-12">
        <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-[var(--netflix-red)]">
          Featured
        </p>
        <h1 className="max-w-4xl text-4xl font-bold leading-tight tracking-tight text-white drop-shadow-lg sm:text-5xl lg:text-6xl">
          {profile.name}
        </h1>
        <p className="mt-2 max-w-2xl text-lg font-medium text-zinc-200 sm:text-xl">
          {profile.title}
        </p>
        <p className="mt-4 max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-base">
          {profile.tagline}
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href={profile.ctaPrimary.href}
            className="inline-flex items-center justify-center rounded bg-[var(--netflix-red)] px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-red-900/40 transition hover:bg-[#f40612]"
          >
            {profile.ctaPrimary.label}
          </Link>
          <Link
            href={profile.ctaSecondary.href}
            className="inline-flex items-center justify-center rounded border border-white/40 bg-white/10 px-6 py-2.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/20"
          >
            {profile.ctaSecondary.label}
          </Link>
          <Link
            href={profile.ctaTertiary.href}
            className="inline-flex items-center justify-center rounded bg-[var(--netflix-red)] px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-red-900/40 transition hover:bg-[#f40612]"
          >
            {profile.ctaTertiary.label}
          </Link>
        </div>
      </div>
    </section>
  );
}
