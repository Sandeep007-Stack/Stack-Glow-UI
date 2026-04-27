import type { TextareaHTMLAttributes } from "react";
import { cx } from "./utils";

export function Textarea({ className, ...props }: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea className={cx("sg-textarea", className)} {...props} />;
}

