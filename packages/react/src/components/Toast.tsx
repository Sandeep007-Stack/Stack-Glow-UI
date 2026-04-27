import type { HTMLAttributes } from "react";
import { cx, type WithChildren } from "./utils";

export function Toast({ className, children, ...props }: WithChildren<HTMLAttributes<HTMLDivElement>>) {
  return (
    <div className="sg-toast-region" aria-live="polite">
      <div className={cx("sg-toast", className)} {...props}>
        {children}
      </div>
    </div>
  );
}

