import type { HTMLAttributes } from "react";
import { cx, type WithChildren } from "./utils";

export function Card({ className, children, ...props }: WithChildren<HTMLAttributes<HTMLDivElement>>) {
  return (
    <div className={cx("sg-card", className)} {...props}>
      {children}
    </div>
  );
}

