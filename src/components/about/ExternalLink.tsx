import type { ReactNode } from "react";
import { TEXT_LINK } from "@/components/ui/linkStyles";

// A link that leaves the site. It opens in a new tab, so the visitor does not lose their place.
export function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={TEXT_LINK}>
      {children}
    </a>
  );
}
