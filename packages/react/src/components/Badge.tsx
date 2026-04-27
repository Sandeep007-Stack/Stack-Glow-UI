import type { HTMLAttributes } from "react";
import { cx, type WithChildren } from "./utils";

export function Badge({ className, children, ...props }: WithChildren<HTMLAttributes<HTMLSpanElement>>) {
  return (
    <span className={cx("sg-badge", className)} {...props}>
      {children}
    </span>
  );
}

