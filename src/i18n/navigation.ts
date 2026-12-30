import { createNavigation } from "next-intl/navigation";
import { routing } from "./routing";

// Always import Link, redirect and the router hooks from here: they add the locale prefix.
export const { Link, redirect, usePathname, useRouter, getPathname } = createNavigation(routing);
