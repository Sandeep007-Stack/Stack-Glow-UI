import React from "react";
import ReactDOM from "react-dom/client";
import { Button, Card, StackGlowProvider } from "@stackglow/react";

function ExampleApp() {
  return (
    <StackGlowProvider theme="gradient" style={{ minHeight: "100vh", padding: "2rem 0" }}>
      <main className="sg-container">
        <Card>
          <h2>Hello StackGlow</h2>
          <Button variant="primary">Start</Button>
        </Card>
      </main>
    </StackGlowProvider>
  );
}

ReactDOM.createRoot(document.getElementById("root")!).render(<ExampleApp />);

