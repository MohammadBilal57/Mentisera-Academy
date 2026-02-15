
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { ContactSection } from "@/components/sections/contact-section";
import type { Metadata } from 'next';
import { Breadcrumbs } from "@/components/breadcrumbs";
import Script from "next/script";

export const metadata: Metadata = {
  title: "Contact Pakistan's #1 Online Academy | MENTISA",
  description: 'Get in touch with MENTISA, Pakistan\'s leading online academy. Contact us for inquiries about our teacher license programs, corporate training, or partnership opportunities.',
};

export default function ContactPage() {
  const contactPageJsonLd = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "name": "Contact MENTISA Academy",
    "description": "Get in touch with MENTISA for inquiries about teacher license programs, corporate training, or partnership opportunities.",
    "url": "https://mentisa.pk/contact",
    "publisher": {
      "@type": "Organization",
      "name": "MENTISA Academy",
      "logo": {
        "@type": "ImageObject",
        "url": "https://mentisa.pk/icon-512x512.png"
      }
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Script
        id="contact-page-structured-data"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactPageJsonLd) }}
      />
      <Header />
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Contact Us' }]} />
      <main className="flex-1">
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
