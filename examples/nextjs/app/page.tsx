import { Button, Card } from "@stackglow/react";

export default function HomePage() {
  return (
    <main className="sg-container" style={{ padding: "3rem 0" }}>
      <Card>
        <h2>Hello StackGlow</h2>
        <Button variant="primary">Start</Button>
      </Card>
    </main>
  );
}

