import type { HTMLAttributes } from "react";
import { cx, type WithChildren } from "./utils";

type ModalProps = WithChildren<
  HTMLAttributes<HTMLDivElement> & {
    open?: boolean;
    title?: string;
  }
>;

export function Modal({ open = false, title, className, children, ...props }: ModalProps) {
  if (!open) {
    return null;
  }

  return (
    <div className="sg-modal-backdrop" role="presentation">
      <div className={cx("sg-modal", className)} role="dialog" aria-modal="true" {...props}>
        {title ? <h3>{title}</h3> : null}
        {children}
      </div>
    </div>
  );
}

