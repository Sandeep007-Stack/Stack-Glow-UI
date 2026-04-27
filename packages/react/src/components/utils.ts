"use client";

import { createContext, useContext } from "react";
import type { PropsWithChildren } from "react";
import type { StackGlowThemeName } from "@stackglow/tokens";

export function cx(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ");
}

export const StackGlowThemeContext = createContext<StackGlowThemeName>("default");

export function useStackGlowTheme() {
  return useContext(StackGlowThemeContext);
}

export type WithChildren<T = Record<string, never>> = PropsWithChildren<T>;
