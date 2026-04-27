import { Badge, Button, Card } from "@stackglow/react";

export default function GettingStartedPage() {
  return (
    <main className="sg-grid" style={{ gap: "1.5rem" }}>
      <div className="sg-flex-col" style={{ gap: "0.6rem" }}>
        <Badge>Getting Started</Badge>
        <h1 style={{ margin: 0, fontSize: "3rem" }}>Install and run StackGlow UI</h1>
        <p className="sg-text-muted" style={{ margin: 0, lineHeight: 1.8, maxWidth: "46rem" }}>
          Use the monorepo locally for development, or install the packages later from GitHub or npm.
        </p>
      </div>

      <div className="sg-grid sg-grid-2">
        <Card>
          <h3 style={{ marginTop: 0 }}>Monorepo commands</h3>
          <pre style={{ margin: 0, whiteSpace: "pre-wrap" }}>
            <code>{`pnpm install
pnpm --filter @stackglow/playground dev
pnpm --filter @stackglow/docs dev`}</code>
          </pre>
        </Card>
        <Card>
          <h3 style={{ marginTop: 0 }}>Package install</h3>
          <pre style={{ margin: 0, whiteSpace: "pre-wrap" }}>
            <code>{`npm install github:Sandeep007-Stack/stackglow-ui

npm install @stackglow/react @stackglow/css`}</code>
          </pre>
        </Card>
      </div>

      <Card>
        <h3 style={{ marginTop: 0 }}>Recommended flow</h3>
        <div className="sg-grid sg-grid-3">
          {[
            ["1", "Start with tokens and CSS", "Define color, spacing, radius, and themes first."],
            ["2", "Review the playground", "Use the browser demo to validate visuals and components."],
            ["3", "Adopt framework packages", "Add React, Next, or Angular depending on your stack."]
          ].map(([step, title, description]) => (
            <div key={title} className="sg-card" style={{ padding: "1rem" }}>
              <Badge>Step {step}</Badge>
              <h4 style={{ marginBottom: "0.4rem" }}>{title}</h4>
              <p className="sg-text-muted" style={{ margin: 0 }}>{description}</p>
            </div>
          ))}
        </div>
        <div className="sg-flex" style={{ marginTop: "1rem" }}>
          <Button>Open Playground</Button>
          <Button variant="ghost">Browse Components</Button>
        </div>
      </Card>
    </main>
  );
}

