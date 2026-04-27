import React, { useState } from "react";
import ReactDOM from "react-dom/client";
import {
  Alert,
  Avatar,
  Badge,
  Button,
  Card,
  Checkbox,
  Input,
  Modal,
  Radio,
  Select,
  StackGlowProvider,
  Textarea,
  Toast
} from "@stackglow/react";
import type { StackGlowThemeName } from "@stackglow/tokens";

const themes: StackGlowThemeName[] = [
  "default",
  "dark",
  "glass",
  "neon",
  "enterprise",
  "minimal",
  "gradient"
];

function Section({
  eyebrow,
  title,
  description,
  children
}: {
  eyebrow: string;
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <section className="sg-grid" style={{ gap: "1rem" }}>
      <div className="sg-flex-col" style={{ gap: "0.35rem" }}>
        <Badge>{eyebrow}</Badge>
        <h2 style={{ margin: 0, fontSize: "2rem" }}>{title}</h2>
        <p className="sg-text-muted" style={{ margin: 0, maxWidth: "48rem", lineHeight: 1.7 }}>
          {description}
        </p>
      </div>
      {children}
    </section>
  );
}

function DemoTable() {
  return (
    <Card>
      <div className="sg-flex sg-items-center sg-justify-between" style={{ marginBottom: "1rem" }}>
        <div>
          <h3 style={{ margin: 0 }}>Billing Accounts</h3>
          <p className="sg-text-muted" style={{ margin: "0.35rem 0 0" }}>
            Table styling for dashboards and admin surfaces.
          </p>
        </div>
        <Button variant="secondary">Export</Button>
      </div>
      <table className="sg-table">
        <thead>
          <tr>
            <th>Workspace</th>
            <th>Plan</th>
            <th>Status</th>
            <th>MRR</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Nova Labs</td>
            <td>Enterprise</td>
            <td>
              <Badge>Healthy</Badge>
            </td>
            <td>$8,200</td>
          </tr>
          <tr>
            <td>Frame Forge</td>
            <td>Growth</td>
            <td>
              <Badge>Trial</Badge>
            </td>
            <td>$1,240</td>
          </tr>
          <tr>
            <td>Signal Deck</td>
            <td>Starter</td>
            <td>
              <Badge>Renewing</Badge>
            </td>
            <td>$380</td>
          </tr>
        </tbody>
      </table>
    </Card>
  );
}

function ThemePalettePreview({ theme }: { theme: StackGlowThemeName }) {
  const palettes: Record<StackGlowThemeName, string[]> = {
    default: ["#2563eb", "#0f766e", "#f8fafc", "#0f172a"],
    dark: ["#38bdf8", "#2dd4bf", "#0f172a", "#e2e8f0"],
    glass: ["#0ea5e9", "#14b8a6", "#eff6ff", "#082f49"],
    neon: ["#22d3ee", "#facc15", "#09090b", "#f4f4f5"],
    enterprise: ["#1d4ed8", "#334155", "#f5f7fb", "#172554"],
    minimal: ["#18181b", "#71717a", "#ffffff", "#27272a"],
    gradient: ["#f97316", "#ec4899", "#fff7ed", "#7c3aed"]
  };

  const labels = ["Primary", "Secondary", "Surface", "Text"];

  return (
    <div className="sg-theme-palette">
      {palettes[theme].map((color, index) => (
        <div className="sg-theme-chip" key={`${theme}-${color}`}>
          <div className="sg-swatch" style={{ background: color }} />
          <strong>{labels[index]}</strong>
          <span className="sg-text-muted" style={{ fontSize: "0.85rem" }}>
            {color}
          </span>
        </div>
      ))}
    </div>
  );
}

function App() {
  const [theme, setTheme] = useState<StackGlowThemeName>("glass");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showToast, setShowToast] = useState(true);

  return (
    <StackGlowProvider theme={theme} style={{ minHeight: "100vh", padding: "2rem 0 5rem" }}>
      <main className="sg-container sg-grid" style={{ gap: "1.5rem" }}>
        <nav className="sg-nav">
          <div className="sg-flex sg-items-center" style={{ flexWrap: "wrap" }}>
            <div
              className="sg-avatar"
              style={{ width: "2.5rem", height: "2.5rem", fontSize: "0.95rem" }}
              aria-label="StackGlow mark"
            >
              SG
            </div>
            <strong style={{ fontSize: "1.1rem" }}>StackGlow UI</strong>
            <span className="sg-text-muted">Modern UI library monorepo demo</span>
          </div>
          <div className="sg-flex sg-items-center" style={{ flexWrap: "wrap" }}>
            <Badge>CSS</Badge>
            <Badge>React</Badge>
            <Badge>Angular</Badge>
          </div>
        </nav>

        <Card className="sg-shadow-glow" style={{ overflow: "hidden" }}>
          <div className="sg-grid sg-grid-2" style={{ alignItems: "start", gap: "1.5rem" }}>
            <div className="sg-flex-col" style={{ gap: "1rem" }}>
              <Badge>Full Library Playground</Badge>
              <h1 style={{ margin: 0, fontSize: "clamp(2.7rem, 7vw, 5.4rem)", lineHeight: 0.95 }}>
                Beautiful UI for dashboards, SaaS, admin panels, and dev tools.
              </h1>
              <p className="sg-text-muted" style={{ margin: 0, lineHeight: 1.8, fontSize: "1.05rem" }}>
                This page is the complete StackGlow UI showcase. It brings tokens, themes, utilities,
                form controls, feedback components, and dashboard-style blocks together in one live demo.
              </p>
              <div className="sg-flex" style={{ flexWrap: "wrap" }}>
                <Button rounded="xl" onClick={() => setIsModalOpen(true)}>
                  Open Modal
                </Button>
                <Button variant="secondary" onClick={() => setShowToast((current) => !current)}>
                  {showToast ? "Hide Toast" : "Show Toast"}
                </Button>
                <Button variant="ghost">View Docs</Button>
              </div>
            </div>
            <div className="sg-grid" style={{ gap: "1rem" }}>
              <Card>
                <div className="sg-flex sg-items-center sg-justify-between">
                  <div>
                    <p className="sg-text-muted" style={{ margin: 0 }}>Active Theme</p>
                    <h3 style={{ margin: "0.4rem 0 0", textTransform: "capitalize" }}>{theme}</h3>
                  </div>
                  <Avatar initials="UI" />
                </div>
              </Card>
              <div className="sg-grid sg-grid-3">
                {[
                  ["12", "MVP Components"],
                  ["7", "Built-in Themes"],
                  ["3", "Framework Surfaces"]
                ].map(([value, label]) => (
                  <Card key={label}>
                    <strong style={{ fontSize: "1.8rem" }}>{value}</strong>
                    <p className="sg-text-muted" style={{ margin: "0.35rem 0 0" }}>
                      {label}
                    </p>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </Card>

        <Section
          eyebrow="Themes"
          title="Switch the entire UI mood instantly"
          description="The playground now exposes all theme variants so you can inspect how the same component set behaves across different brand directions."
        >
          <Card>
            <div className="sg-flex" style={{ flexWrap: "wrap", marginBottom: "1rem" }}>
              {themes.map((themeOption) => (
                <Button
                  key={themeOption}
                  variant={theme === themeOption ? "primary" : "secondary"}
                  onClick={() => setTheme(themeOption)}
                  style={{ textTransform: "capitalize" }}
                >
                  {themeOption}
                </Button>
              ))}
            </div>
            <ThemePalettePreview theme={theme} />
          </Card>
        </Section>

        <Section
          eyebrow="Components"
          title="All MVP components in one place"
          description="This section covers the initial React component set so the library can be reviewed visually before deeper packaging and framework expansion."
        >
          <div className="sg-grid sg-grid-2">
            <Card>
              <h3 style={{ marginTop: 0 }}>Buttons, Badge, Avatar</h3>
              <div className="sg-flex" style={{ flexWrap: "wrap", marginBottom: "1rem" }}>
                <Button>Primary</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="ghost">Ghost</Button>
                <Badge>New</Badge>
                <Avatar initials="SG" />
              </div>
              <Alert title="Positioning">
                StackGlow UI is a modern UI library for building beautiful dashboards, SaaS apps, admin panels,
                blogs, and developer tools faster.
              </Alert>
            </Card>

            <Card>
              <h3 style={{ marginTop: 0 }}>Forms</h3>
              <div className="sg-grid">
                <label className="sg-label">
                  Project name
                  <Input placeholder="StackGlow Analytics" />
                </label>
                <label className="sg-label">
                  Template
                  <Select defaultValue="saas">
                    <option value="saas">SaaS Dashboard</option>
                    <option value="admin">Admin Console</option>
                    <option value="blog">Developer Blog</option>
                  </Select>
                </label>
                <label className="sg-label">
                  Launch notes
                  <Textarea placeholder="Describe your product surface, audience, and brand direction..." />
                </label>
                <div className="sg-flex sg-items-center" style={{ flexWrap: "wrap" }}>
                  <label className="sg-flex sg-items-center">
                    <Checkbox defaultChecked />
                    <span>Enable analytics</span>
                  </label>
                  <label className="sg-flex sg-items-center">
                    <Radio name="mode" defaultChecked />
                    <span>Production</span>
                  </label>
                  <label className="sg-flex sg-items-center">
                    <Radio name="mode" />
                    <span>Preview</span>
                  </label>
                </div>
              </div>
            </Card>
          </div>
        </Section>

        <Section
          eyebrow="Dashboard"
          title="How it looks in a real product surface"
          description="A library demo needs more than isolated controls, so this section shows cards, metrics, alerts, tables, and workflow-style layout together."
        >
          <div className="sg-grid sg-grid-3">
            {[
              ["$48.2k", "Monthly recurring revenue", "+12.4% vs last month"],
              ["1,284", "Active seats", "Healthy expansion across teams"],
              ["99.98%", "Platform uptime", "Last 30 days status"]
            ].map(([value, label, hint]) => (
              <Card key={label}>
                <p className="sg-text-muted" style={{ marginTop: 0 }}>{label}</p>
                <h3 style={{ margin: "0 0 0.4rem", fontSize: "2rem" }}>{value}</h3>
                <p className="sg-text-muted" style={{ margin: 0 }}>{hint}</p>
              </Card>
            ))}
          </div>
          <div className="sg-grid sg-grid-2">
            <Card>
              <h3 style={{ marginTop: 0 }}>Launch Checklist</h3>
              <div className="sg-accordion">
                <div className="sg-card" style={{ padding: "1rem" }}>
                  <strong>Design tokens aligned</strong>
                  <p className="sg-text-muted" style={{ margin: "0.4rem 0 0" }}>
                    Theme variables, spacing, radius, shadows, and type scale are available.
                  </p>
                </div>
                <div className="sg-card" style={{ padding: "1rem" }}>
                  <strong>React package scaffolded</strong>
                  <p className="sg-text-muted" style={{ margin: "0.4rem 0 0" }}>
                    MVP components are ready for browser review and packaging refinement.
                  </p>
                </div>
                <div className="sg-card" style={{ padding: "1rem" }}>
                  <strong>Framework examples included</strong>
                  <p className="sg-text-muted" style={{ margin: "0.4rem 0 0" }}>
                    HTML, React, Next.js, and Angular entry points exist in the monorepo.
                  </p>
                </div>
              </div>
            </Card>
            <Card>
              <h3 style={{ marginTop: 0 }}>Quick Actions</h3>
              <div className="sg-dropdown">
                <Button variant="secondary">Create Dashboard Template</Button>
                <Button variant="secondary">Generate SaaS Landing Shell</Button>
                <Button variant="secondary">Open Component Docs</Button>
                <Button variant="ghost" onClick={() => setIsModalOpen(true)}>
                  Preview Modal Flow
                </Button>
              </div>
            </Card>
          </div>
          <DemoTable />
        </Section>

        <Section
          eyebrow="Utilities"
          title="CSS framework primitives"
          description="The page also highlights the utility and structural classes that sit under the framework-specific packages."
        >
          <div className="sg-grid sg-grid-3">
            {[
              "sg-btn sg-btn-primary sg-rounded-xl",
              "sg-card sg-shadow-soft",
              "sg-grid sg-grid-3",
              "sg-flex sg-items-center",
              "sg-alert",
              "sg-theme-dark"
            ].map((token) => (
              <Card key={token}>
                <code>{token}</code>
              </Card>
            ))}
          </div>
        </Section>

        <Section
          eyebrow="Examples"
          title="Library positioning and install flow"
          description="This keeps the repo messaging visible while you review the visual system in-browser."
        >
          <div className="sg-grid sg-grid-2">
            <Card>
              <h3 style={{ marginTop: 0 }}>Install from GitHub</h3>
              <pre
                style={{
                  margin: 0,
                  padding: "1rem",
                  borderRadius: "1rem",
                  overflowX: "auto",
                  background: "color-mix(in srgb, var(--sg-surface-muted) 75%, transparent)"
                }}
              >
                <code>npm install github:Sandeep007-Stack/stackglow-ui</code>
              </pre>
            </Card>
            <Card>
              <h3 style={{ marginTop: 0 }}>Then install packages</h3>
              <pre
                style={{
                  margin: 0,
                  padding: "1rem",
                  borderRadius: "1rem",
                  overflowX: "auto",
                  background: "color-mix(in srgb, var(--sg-surface-muted) 75%, transparent)"
                }}
              >
                <code>npm install @stackglow/react @stackglow/css</code>
              </pre>
            </Card>
          </div>
        </Section>
      </main>

      <Modal open={isModalOpen} title="StackGlow Modal Preview">
        <p className="sg-text-muted" style={{ lineHeight: 1.7 }}>
          This modal is part of the demo now, so the playground shows more than a static page. Use it to preview
          overlay styling, spacing, border treatment, and dialog rhythm.
        </p>
        <div className="sg-flex" style={{ justifyContent: "flex-end", marginTop: "1rem" }}>
          <Button variant="ghost" onClick={() => setIsModalOpen(false)}>
            Close
          </Button>
          <Button onClick={() => setIsModalOpen(false)}>Looks Good</Button>
        </div>
      </Modal>

      {showToast ? (
        <Toast>
          <strong style={{ display: "block", marginBottom: "0.2rem" }}>Playground updated</strong>
          The browser demo now showcases the broader StackGlow UI surface instead of a single starter card.
        </Toast>
      ) : null}
    </StackGlowProvider>
  );
}

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
