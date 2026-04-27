import Link from "next/link";
import { Alert, Badge, Button, Card } from "@stackglow/react";

export default function DocsHomePage() {
  return (
    <main className="sg-grid" style={{ gap: "1.5rem" }}>
      <div className="sg-flex sg-items-center" style={{ flexWrap: "wrap" }}>
        <Badge>StackGlow UI</Badge>
        <span className="sg-text-muted">Modern UI for dashboards and developer products</span>
      </div>

      <div className="sg-grid sg-grid-2">
        <Card className="sg-shadow-glow">
          <h1 style={{ fontSize: "3.25rem", lineHeight: 1, marginBottom: "1rem" }}>
            Build beautiful product surfaces faster.
          </h1>
          <p className="sg-text-muted" style={{ lineHeight: 1.8 }}>
            Tokens, CSS primitives, React components, and framework examples in one monorepo.
          </p>
          <div className="sg-flex" style={{ marginTop: "1rem", flexWrap: "wrap" }}>
            <Link href="/getting-started" style={{ textDecoration: "none" }}>
              <Button>Get Started</Button>
            </Link>
            <Link href="/components" style={{ textDecoration: "none" }}>
              <Button variant="ghost">View Components</Button>
            </Link>
          </div>
        </Card>
        <Alert title="MVP Ready">
          Phase 1 CSS, theme system, React package, and Angular starter are scaffolded.
        </Alert>
      </div>

      <div className="sg-grid sg-grid-3">
        {[
          ["Getting Started", "Install, run, and understand the monorepo workflow.", "/getting-started"],
          ["Themes", "Explore the built-in visual directions and usage patterns.", "/themes"],
          ["Components", "Browse the MVP component set and sample compositions.", "/components"]
        ].map(([title, description, href]) => (
          <Card key={title}>
            <h3 style={{ marginTop: 0 }}>{title}</h3>
            <p className="sg-text-muted" style={{ minHeight: "4.5rem" }}>{description}</p>
            <Link href={href} className="sg-text-muted" style={{ textDecoration: "none" }}>
              Open section
            </Link>
          </Card>
        ))}
      </div>
    </main>
  );
}

