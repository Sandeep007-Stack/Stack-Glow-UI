import { Alert, Avatar, Badge, Button, Card, Checkbox, Input, Radio, Select, Textarea } from "@stackglow/react";

const componentGroups = [
  ["Button", "Primary actions, secondary actions, and ghost actions."],
  ["Input", "Single-line text entry for forms and filters."],
  ["Textarea", "Long-form content entry with the same visual system."],
  ["Select", "Structured option selection for forms and settings."],
  ["Checkbox", "Boolean selections and settings panels."],
  ["Radio", "Mutually exclusive choices."],
  ["Card", "Surface primitive for dashboards and content blocks."],
  ["Alert", "Feedback and notice messaging."],
  ["Badge", "Status, labels, and emphasis."],
  ["Avatar", "Profile chips and team presence."],
  ["Modal", "Overlay dialogs for focused actions."],
  ["Toast", "Transient notification patterns."]
];

export default function ComponentsPage() {
  return (
    <main className="sg-grid" style={{ gap: "1.5rem" }}>
      <div className="sg-flex-col" style={{ gap: "0.6rem" }}>
        <Badge>Components</Badge>
        <h1 style={{ margin: 0, fontSize: "3rem" }}>MVP component catalog</h1>
        <p className="sg-text-muted" style={{ margin: 0, lineHeight: 1.8, maxWidth: "48rem" }}>
          The first release focuses on the core controls needed for dashboards, SaaS settings, content tools, and admin panels.
        </p>
      </div>

      <div className="sg-grid sg-grid-3">
        {componentGroups.map(([name, description]) => (
          <Card key={name}>
            <h3 style={{ marginTop: 0 }}>{name}</h3>
            <p className="sg-text-muted" style={{ margin: 0 }}>{description}</p>
          </Card>
        ))}
      </div>

      <div className="sg-grid sg-grid-2">
        <Card>
          <h3 style={{ marginTop: 0 }}>Interactive sample</h3>
          <div className="sg-grid">
            <div className="sg-flex" style={{ flexWrap: "wrap" }}>
              <Button>Primary</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="ghost">Ghost</Button>
              <Badge>New</Badge>
              <Avatar initials="SG" />
            </div>
            <Input placeholder="Component search" />
            <Select defaultValue="react">
              <option value="react">React</option>
              <option value="css">CSS</option>
              <option value="angular">Angular</option>
            </Select>
            <Textarea placeholder="Add implementation notes..." />
            <div className="sg-flex sg-items-center" style={{ flexWrap: "wrap" }}>
              <label className="sg-flex sg-items-center">
                <Checkbox defaultChecked />
                <span>Stable API</span>
              </label>
              <label className="sg-flex sg-items-center">
                <Radio name="docs-mode" defaultChecked />
                <span>Preview</span>
              </label>
              <label className="sg-flex sg-items-center">
                <Radio name="docs-mode" />
                <span>Production</span>
              </label>
            </div>
          </div>
        </Card>
        <Alert title="Coverage">
          The docs app now has dedicated routes instead of a single landing screen, and the next pass can add MDX pages, code snippets, and per-component deep dives.
        </Alert>
      </div>
    </main>
  );
}
