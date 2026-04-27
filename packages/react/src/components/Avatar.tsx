import type { HTMLAttributes } from "react";
import { cx } from "./utils";

type AvatarProps = HTMLAttributes<HTMLDivElement> & {
  initials?: string;
};

export function Avatar({ initials = "SG", className, ...props }: AvatarProps) {
  return (
    <div className={cx("sg-avatar", className)} aria-label={`Avatar ${initials}`} {...props}>
      {initials}
    </div>
  );
}

