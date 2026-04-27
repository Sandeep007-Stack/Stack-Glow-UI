import type { InputHTMLAttributes } from "react";
import { cx } from "./utils";

export function Input({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return <input className={cx("sg-field", className)} {...props} />;
}

