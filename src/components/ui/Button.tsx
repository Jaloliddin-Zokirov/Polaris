import type { ComponentProps } from "react";
import { buttonClasses, type ButtonSize, type ButtonVariant } from "./buttonStyles";

type ButtonProps = ComponentProps<"button"> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
};

// `className` is for placement only (margin, width); the look comes from `variant` and `size`.
export function Button({
  variant = "primary",
  size = "md",
  type = "button",
  className,
  ...buttonProps
}: ButtonProps) {
  return (
    <button type={type} className={buttonClasses(variant, size, className)} {...buttonProps} />
  );
}
