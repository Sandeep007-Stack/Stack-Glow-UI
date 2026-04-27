import { Badge, Card } from "@stackglow/react";

const themes = [
  ["default", "Balanced blue system for general SaaS and dashboard work."],
  ["dark", "High-contrast dark foundation for developer tools and admin products."],
  ["glass", "Soft translucent look for polished showcase interfaces."],
  ["neon", "Bold, electric color direction for modern, expressive product surfaces."],
  ["enterprise", "Reserved and trustworthy palette for B2B platforms."],
  ["minimal", "Quiet monochrome mode for editorial and focused workflows."],
  ["gradient", "Warm, vibrant palette for marketing-heavy product experiences."]
];

export default function ThemesPage() {
  return (
    <main className="sg-grid" style={{ gap: "1.5rem" }}>
      <div className="sg-flex-col" style={{ gap: "0.6rem" }}>
        <Badge>Themes</Badge>
        <h1 style={{ margin: 0, fontSize: "3rem" }}>Seven built-in theme directions</h1>
        <p className="sg-text-muted" style={{ margin: 0, lineHeight: 1.8, maxWidth: "48rem" }}>
          Theme classes apply at the app shell level, and the entire library inherits from the same token set.
        </p>
      </div>

      <div className="sg-grid sg-grid-2">
        {themes.map(([theme, description]) => (
          <Card key={theme}>
            <Badge>{theme}</Badge>
            <h3 style={{ marginBottom: "0.5rem", textTransform: "capitalize" }}>{theme}</h3>
            <p className="sg-text-muted" style={{ margin: 0 }}>{description}</p>
            <pre style={{ marginTop: "1rem", whiteSpace: "pre-wrap" }}>
              <code>{`<body class="sg-theme-${theme}">`}</code>
            </pre>
          </Card>
        ))}
      </div>
    </main>
  );
}

