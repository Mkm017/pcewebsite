import type { Metadata } from "next";
import { PageHero } from "@/components/layout";
import { ContactSection } from "@/components/sections";
import { images } from "@/lib/images";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Contact Poornima College of Engineering, Sitapura, Jaipur — phone, email, address and enquiry form.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Contact us"
        description="Call, write or visit. The campus is in the RIICO Institutional Area, Sitapura, Jaipur."
        breadcrumbs={[{ label: "Contact", href: "/contact" }]}
        sections={[
          { id: "contact", label: "Phone, email and form" },
          { id: "map", label: "Map and directions" },
        ]}
        image={images.campus.gate}
      />
      <ContactSection background="white" />
    </>
  );
}
