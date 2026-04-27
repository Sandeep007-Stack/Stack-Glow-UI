import type { HTMLAttributes } from "react";
import { StackGlowThemeContext, cx, type WithChildren } from "./utils";
import type { StackGlowThemeName } from "@stackglow/tokens";

type StackGlowProviderProps = WithChildren<{
  theme?: StackGlowThemeName;
}> &
  HTMLAttributes<HTMLDivElement>;

export function StackGlowProvider({
  theme = "default",
  className,
  children,
  ...props
}: StackGlowProviderProps) {
  return (
    <StackGlowThemeContext.Provider value={theme}>
      <div className={cx("sg-app", `sg-theme-${theme}`, className)} {...props}>
        {children}
      </div>
    </StackGlowThemeContext.Provider>
  );
}

