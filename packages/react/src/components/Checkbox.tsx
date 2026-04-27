import type { InputHTMLAttributes } from "react";
import { cx } from "./utils";

export function Checkbox({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return <input type="checkbox" className={cx("sg-check", className)} {...props} />;
}

