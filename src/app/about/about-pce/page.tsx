import type { Metadata } from "next";
import { AboutView, aboutMetadata } from "../AboutView";

/** Same page as /about, reached from the About PCE link in the menu. */
export const metadata: Metadata = aboutMetadata;

export default function AboutPcePage() {
  return (
    <AboutView
      breadcrumbs={[
        { label: "About", href: "/about" },
        { label: "About PCE", href: "/about/about-pce" },
      ]}
    />
  );
}
