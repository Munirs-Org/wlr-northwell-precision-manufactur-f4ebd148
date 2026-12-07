import type { Metadata } from "next";
import ContactHero from "../components/contact-hero";
import ContactForm from "../components/contact-form";
import ContactMapBand from "../components/contact-map-band";
import ContactFaq from "../components/contact-faq";
import ContactCta from "../components/contact-cta";

export const metadata: Metadata = {
  title: "Contact Northwell Precision Manufacturing — Center",
  description:
    "Discover contact northwell precision manufacturing with Northwell Precision Manufacturing. Providing verified options across Columbus. Call us now.",
};

export default function ContactPage() {
  return (
    <>
      <ContactHero />
      <ContactForm />
      <ContactMapBand />
      <ContactFaq />
      <ContactCta />
    </>
  );
}
