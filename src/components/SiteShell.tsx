"use client";

import { usePathname } from "next/navigation";
import { Footer } from "./Footer";
import { Navbar } from "./Navbar";

export function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isResume = pathname === "/resume";

  return (
    <>
      <Navbar />
      <div
        className={
          isResume
            ? "flex h-dvh flex-col overflow-hidden bg-[#141414] pt-20 sm:pt-24"
            : "flex min-h-screen flex-col bg-[#141414] pt-20 sm:pt-24"
        }
      >
        <main
          className={
            isResume
              ? "flex min-h-0 flex-1 flex-col overflow-hidden"
              : "flex-1"
          }
        >
          {children}
        </main>
        {!isResume && <Footer />}
      </div>
    </>
  );
}
