import { notFound } from "next/navigation";

// This page never renders anything of its own, so Next.js cannot check in development whether a
// navigation to it would be instant. Without this line the dev overlay reports an error here.
export const instant = false;

// Catches every address under a language that no other route answers. Without it Next.js would
// show its own English "404" page instead of the site's (not-found.tsx next to the layout).
export default function UnknownPage() {
  notFound();
}
