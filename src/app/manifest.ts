import type { MetadataRoute } from "next";
import { SHARE_COLOURS } from "@/components/share/palette";

// What a phone uses when someone adds the site to the home screen. One manifest serves all three
// languages, so it holds only the name. The icons are made by scripts/build-icons.mjs.
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Polaris",
    short_name: "Polaris",
    start_url: "/",
    display: "standalone",
    background_color: SHARE_COLOURS.night,
    theme_color: SHARE_COLOURS.night,
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
