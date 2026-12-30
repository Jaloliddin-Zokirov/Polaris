import type { ComponentProps } from "react";
import { Link } from "@/i18n/navigation";
import { buttonClasses, type ButtonSize, type ButtonVariant } from "./buttonStyles";

type ButtonLinkProps = ComponentProps<typeof Link> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
};

// A link to another page that looks like a Button. Use Button for actions that stay on the page.
export function ButtonLink({
  variant = "primary",
  size = "md",
  className,
  ...linkProps
}: ButtonLinkProps) {
  return <Link className={buttonClasses(variant, size, className)} {...linkProps} />;
}
