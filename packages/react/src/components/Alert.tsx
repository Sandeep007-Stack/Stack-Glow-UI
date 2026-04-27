import type { HTMLAttributes } from "react";
import { cx, type WithChildren } from "./utils";

type AlertProps = WithChildren<
  HTMLAttributes<HTMLDivElement> & {
    title?: string;
  }
>;

export function Alert({ title, className, children, ...props }: AlertProps) {
  return (
    <div className={cx("sg-alert", className)} role="alert" {...props}>
      {title ? <strong>{title}</strong> : null}
      <span>{children}</span>
    </div>
  );
}

