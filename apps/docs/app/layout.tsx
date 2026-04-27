import type { ReactNode } from "react";
import Link from "next/link";
import "@stackglow/css/styles.css";

export const metadata = {
  title: "StackGlow UI Docs",
  description: "Documentation for StackGlow UI"
};

const navSections = [
  {
    title: "Overview",
    links: [
      { href: "/", label: "Introduction" },
      { href: "/getting-started", label: "Getting Started" }
    ]
  },
  {
    title: "Foundations",
    links: [{ href: "/themes", label: "Themes" }]
  },
  {
    title: "Library",
    links: [{ href: "/components", label: "Components" }]
  }
];

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="sg-app sg-theme-dark">
        <div className="sg-container" style={{ padding: "2rem 0 4rem" }}>
          <header className="sg-nav" style={{ marginBottom: "1.5rem" }}>
            <div className="sg-flex sg-items-center" style={{ flexWrap: "wrap" }}>
              <div
                className="sg-avatar"
                style={{ width: "2.5rem", height: "2.5rem", fontSize: "0.95rem" }}
                aria-label="StackGlow mark"
              >
                SG
              </div>
              <div className="sg-flex-col" style={{ gap: "0.1rem" }}>
                <strong>StackGlow UI Docs</strong>
                <span className="sg-text-muted">Monorepo UI library for product teams</span>
              </div>
            </div>
            <div className="sg-flex sg-items-center" style={{ flexWrap: "wrap" }}>
              <Link href="/" className="sg-badge">Docs Home</Link>
              <Link href="/components" className="sg-badge">Components</Link>
              <Link href="/themes" className="sg-badge">Themes</Link>
            </div>
          </header>

          <div className="sg-grid" style={{ gridTemplateColumns: "280px minmax(0, 1fr)", alignItems: "start" }}>
            <aside className="sg-card" style={{ position: "sticky", top: "1.5rem" }}>
              <div className="sg-flex-col" style={{ gap: "1.25rem" }}>
                {navSections.map((section) => (
                  <div key={section.title} className="sg-flex-col" style={{ gap: "0.6rem" }}>
                    <strong style={{ fontSize: "0.92rem", letterSpacing: "0.04em", textTransform: "uppercase" }}>
                      {section.title}
                    </strong>
                    <div className="sg-flex-col" style={{ gap: "0.55rem" }}>
                      {section.links.map((link) => (
                        <Link
                          key={link.href}
                          href={link.href}
                          className="sg-text-muted"
                          style={{ textDecoration: "none", fontSize: "0.98rem" }}
                        >
                          {link.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </aside>
            <div>{children}</div>
          </div>
        </div>
      </body>
    </html>
  );
}

