import type { StackGlowThemeName } from "@stackglow/tokens";

export function getStackGlowBodyClass(theme: StackGlowThemeName = "default") {
  return `sg-app sg-theme-${theme}`;
}

export function getStackGlowMetadata() {
  return {
    title: "StackGlow UI",
    description:
      "Modern UI primitives for dashboards, SaaS apps, admin panels, blogs, and developer tools."
  };
}

