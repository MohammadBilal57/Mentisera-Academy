
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import type { Metadata } from 'next';
import { Breadcrumbs } from "@/components/breadcrumbs";
import Script from "next/script";

export const metadata: Metadata = {
  title: 'Privacy Policy | MENTISA Academy',
  description: 'Read the Privacy Policy for MENTISA Academy. Learn how we collect, use, and protect your personal information to ensure a secure experience at Pakistan\'s #1 online academy.',
};

export default function PrivacyPage() {
    const heroImage = PlaceHolderImages.find(img => img.id === 'page-hero');
    const privacyPageJsonLd = {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "name": "Privacy Policy",
      "description": "Read the Privacy Policy for MENTISA Academy. Learn how we collect, use, and protect your personal information.",
      "url": "https://mentisa.pk/privacy",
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
        id="privacy-page-structured-data"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(privacyPageJsonLd) }}
      />
      <Header />
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Privacy Policy' }]} />
      <main className="flex-1">
         <section className="relative w-full h-[40vh] min-h-[300px] flex items-center justify-center text-center text-white">
            {heroImage && (
            <Image
                src={heroImage.imageUrl}
                alt={heroImage.description}
                fill
                className="object-cover"
                priority
                data-ai-hint={heroImage.imageHint}
            />
            )}
            <div className="absolute inset-0 bg-black/60" />
            <div className="relative z-10 container px-4 md:px-6">
                <div className="max-w-3xl mx-auto space-y-4">
                    <h1 className="text-4xl font-headline font-bold tracking-tight sm:text-5xl md:text-6xl">
                    Privacy Policy
                    </h1>
                </div>
            </div>
        </section>
        <div className="container py-12 md:py-24 lg:py-32">
            <div className="mx-auto max-w-3xl space-y-8 text-lg">
                <p className="text-sm text-muted-foreground">Last Updated: October 20, 2025</p>
                
                <div>
                    <h2 className="text-2xl font-headline font-bold mb-4">1. Introduction</h2>
                    <p className="text-muted-foreground">
                        MENTISA Academy ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website, use our services, or interact with us. By using our services, you agree to the collection and use of information in accordance with this policy.
                    </p>
                </div>

                <div>
                    <h2 className="text-2xl font-headline font-bold mb-4">2. Information We Collect</h2>
                    <p className="text-muted-foreground mb-4">
                        We may collect personally identifiable information that you voluntarily provide to us when you fill out a contact form, request training, or otherwise interact with our services. This may include:
                    </p>
                    <ul className="list-disc list-inside space-y-2 text-muted-foreground pl-4">
                        <li><strong>Personal Data:</strong> Name, email address, phone number, and organization.</li>
                        <li><strong>Non-Personal Data:</strong> We may also collect non-personal information, such as browser type, operating system, and website usage data through analytics tools to improve our services.</li>
                    </ul>
                </div>

                <div>
                    <h2 className="text-2xl font-headline font-bold mb-4">3. Use of Your Information</h2>
                    <p className="text-muted-foreground mb-4">
                        We use the information we collect to:
                    </p>
                    <ul className="list-disc list-inside space-y-2 text-muted-foreground pl-4">
                        <li>Provide, operate, and maintain our services.</li>
                        <li>Respond to your inquiries, comments, and questions.</li>
                        <li>Send you administrative information, such as updates to our terms, conditions, and policies.</li>
                        <li>Understand and analyze how you use our website to improve user experience.</li>
                        <li>Develop new products, services, features, and functionality.</li>
                        <li>Communicate with you for customer service, to provide you with updates and other information relating to the website, and for marketing and promotional purposes, in compliance with applicable law.</li>
                    </ul>
                </div>

                <div>
                    <h2 className="text-2xl font-headline font-bold mb-4">4. Disclosure of Your Information</h2>
                    <p className="text-muted-foreground mb-4">
                        We do not sell, trade, or otherwise transfer your Personally Identifiable Information to outside parties except in the following situations:
                    </p>
                    <ul className="list-disc list-inside space-y-2 text-muted-foreground pl-4">
                        <li><strong>Service Providers:</strong> We may share your information with third-party vendors and service providers that perform services on our behalf, such as website hosting or email services, under strict confidentiality agreements.</li>
                        <li><strong>Legal Requirements:</strong> We may disclose your information if required to do so by law or in response to valid requests by public authorities (e.g., a court or a government agency).</li>
                        <li><strong>Business Transfers:</strong> In the event of a merger, acquisition, or asset sale, your personal information may be transferred.</li>
                    </ul>
                </div>

                <div>
                    <h2 className="text-2xl font-headline font-bold mb-4">5. Security of Your Information</h2>
                    <p className="text-muted-foreground">
                        We use administrative, technical, and physical security measures to help protect your personal information. While we have taken reasonable steps to secure the personal information you provide to us, please be aware that despite our efforts, no security measures are perfect or impenetrable, and no method of data transmission can be guaranteed against any interception or other type of misuse.
                    </p>
                </div>

                <div>
                    <h2 className="text-2xl font-headline font-bold mb-4">6. Your Data Protection Rights</h2>
                    <p className="text-muted-foreground">
                        Depending on your location, you may have certain rights regarding your personal information, such as the right to access, correct, or delete the data we hold about you. To exercise these rights, please contact us.
                    </p>
                </div>

                <div>
                    <h2 className="text-2xl font-headline font-bold mb-4">7. Changes to This Privacy Policy</h2>
                    <p className="text-muted-foreground">
                        We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "Last Updated" date. You are advised to review this Privacy Policy periodically for any changes.
                    </p>
                </div>

                <div>
                    <h2 className="text-2xl font-headline font-bold mb-4">8. Contact Us</h2>
                    <p className="text-muted-foreground">
                        If you have any questions about this Privacy Policy, please contact us at <a href="mailto:legal@mentisa.pk" className="text-primary underline">legal@mentisa.pk</a>.
                    </p>
                </div>
            </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
