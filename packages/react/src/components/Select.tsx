import type { SelectHTMLAttributes } from "react";
import { cx } from "./utils";

export function Select({ className, children, ...props }: SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select className={cx("sg-select", className)} {...props}>
      {children}
    </select>
  );
}

