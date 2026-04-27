import type { ButtonHTMLAttributes } from "react";
import { cx } from "./utils";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost";
  rounded?: "lg" | "xl";
};

export function Button({
  variant = "primary",
  rounded = "lg",
  className,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cx("sg-btn", `sg-btn-${variant}`, rounded === "xl" && "sg-rounded-xl", className)}
      {...props}
    />
  );
}

