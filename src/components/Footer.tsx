import Link from "next/link";

const footerLinks = [
  { href: "/", label: "Home" },
  { href: "/experience", label: "Experience" },
  { href: "/projects", label: "Projects" },
  { href: "/publications", label: "Publications" },
  { href: "/resume", label: "Resume" },
];

export function Footer() {
  return (
    <footer className="mt-16 border-t border-white/10 bg-black/60 px-4 py-12 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-[1920px]">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="text-lg font-semibold text-[var(--netflix-red)]">
              Portfolio
            </p>
            <p className="mt-2 max-w-xs text-sm text-zinc-500">
              
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
              Navigate
            </p>
            <ul className="mt-4 space-y-2 text-sm text-zinc-400">
              {footerLinks.map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className="hover:text-white hover:underline">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
              Connect
            </p>
            <ul className="mt-4 space-y-2 text-sm text-zinc-400">
              <li>
                <a
                  href="https://github.com/yatindaketi"
                  className="hover:text-white hover:underline"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/in/daketi-yatin-a50683204/"
                  className="hover:text-white hover:underline"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href="mailto:yatin290103@gmail.com"
                  className="hover:text-white hover:underline"
                >
                  Email
                </a>
              </li>
            </ul>
          </div>
        </div>
        
      </div>
    </footer>
  );
}
