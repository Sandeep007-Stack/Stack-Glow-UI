import type { InputHTMLAttributes } from "react";
import { cx } from "./utils";

export function Radio({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return <input type="radio" className={cx("sg-radio", className)} {...props} />;
}

