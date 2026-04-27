export type StackGlowThemeName =
  | "default"
  | "dark"
  | "glass"
  | "neon"
  | "enterprise"
  | "minimal"
  | "gradient";

export type ThemeTokenMap = Record<string, string>;

export const spacing = {
  "0": "0",
  "1": "0.25rem",
  "2": "0.5rem",
  "3": "0.75rem",
  "4": "1rem",
  "5": "1.25rem",
  "6": "1.5rem",
  "8": "2rem",
  "10": "2.5rem",
  "12": "3rem",
  "16": "4rem"
} as const;

export const radius = {
  sm: "0.375rem",
  md: "0.75rem",
  lg: "1rem",
  xl: "1.5rem",
  full: "999px"
} as const;

export const shadows = {
  soft: "0 16px 40px rgba(15, 23, 42, 0.10)",
  strong: "0 20px 70px rgba(15, 23, 42, 0.18)",
  glow: "0 0 0 1px rgba(255,255,255,0.08), 0 24px 80px rgba(56, 189, 248, 0.22)"
} as const;

export const themes: Record<StackGlowThemeName, ThemeTokenMap> = {
  default: {
    "bg": "#f8fafc",
    "surface": "#ffffff",
    "surface-muted": "#eef2ff",
    "text": "#0f172a",
    "text-muted": "#475569",
    "primary": "#2563eb",
    "primary-contrast": "#ffffff",
    "secondary": "#0f766e",
    "border": "#dbe4f0",
    "danger": "#dc2626",
    "success": "#16a34a",
    "warning": "#d97706"
  },
  dark: {
    "bg": "#020617",
    "surface": "#0f172a",
    "surface-muted": "#162033",
    "text": "#e2e8f0",
    "text-muted": "#94a3b8",
    "primary": "#38bdf8",
    "primary-contrast": "#082f49",
    "secondary": "#2dd4bf",
    "border": "#1e293b",
    "danger": "#f87171",
    "success": "#4ade80",
    "warning": "#fbbf24"
  },
  glass: {
    "bg": "#dbeafe",
    "surface": "rgba(255,255,255,0.55)",
    "surface-muted": "rgba(255,255,255,0.35)",
    "text": "#082f49",
    "text-muted": "#155e75",
    "primary": "#0ea5e9",
    "primary-contrast": "#f8fafc",
    "secondary": "#14b8a6",
    "border": "rgba(255,255,255,0.4)",
    "danger": "#ef4444",
    "success": "#10b981",
    "warning": "#f59e0b"
  },
  neon: {
    "bg": "#09090b",
    "surface": "#111827",
    "surface-muted": "#1f2937",
    "text": "#f4f4f5",
    "text-muted": "#a1a1aa",
    "primary": "#22d3ee",
    "primary-contrast": "#06283d",
    "secondary": "#facc15",
    "border": "#27272a",
    "danger": "#fb7185",
    "success": "#4ade80",
    "warning": "#fde047"
  },
  enterprise: {
    "bg": "#f5f7fb",
    "surface": "#ffffff",
    "surface-muted": "#eef4ff",
    "text": "#172554",
    "text-muted": "#475569",
    "primary": "#1d4ed8",
    "primary-contrast": "#ffffff",
    "secondary": "#334155",
    "border": "#d9e2ec",
    "danger": "#b91c1c",
    "success": "#15803d",
    "warning": "#ca8a04"
  },
  minimal: {
    "bg": "#ffffff",
    "surface": "#fafafa",
    "surface-muted": "#f4f4f5",
    "text": "#18181b",
    "text-muted": "#52525b",
    "primary": "#18181b",
    "primary-contrast": "#ffffff",
    "secondary": "#71717a",
    "border": "#e4e4e7",
    "danger": "#dc2626",
    "success": "#16a34a",
    "warning": "#d97706"
  },
  gradient: {
    "bg": "#fff7ed",
    "surface": "#ffffff",
    "surface-muted": "#ffedd5",
    "text": "#312e81",
    "text-muted": "#6d28d9",
    "primary": "#f97316",
    "primary-contrast": "#ffffff",
    "secondary": "#ec4899",
    "border": "#fed7aa",
    "danger": "#ef4444",
    "success": "#22c55e",
    "warning": "#f59e0b"
  }
};

export function getThemeClassName(theme: StackGlowThemeName) {
  return `sg-theme-${theme}`;
}

export function themeToCssVariables(theme: StackGlowThemeName) {
  return Object.entries(themes[theme])
    .map(([key, value]) => `--sg-${key}: ${value};`)
    .join("\n");
}

