
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import type { Metadata } from 'next';
import { Breadcrumbs } from "@/components/breadcrumbs";
import Script from "next/script";

export const metadata: Metadata = {
  title: 'Terms of Service | MENTISA Academy',
  description: 'Review the Terms of Service for MENTISA Academy. Understand the rules and guidelines for using the services of Pakistan\'s #1 online academy.',
};

export default function TermsPage() {
    const heroImage = PlaceHolderImages.find(img => img.id === 'page-hero');
    const termsPageJsonLd = {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "name": "Terms of Service",
      "description": "Review the Terms of Service for MENTISA Academy. Understand the rules and guidelines for using our website and services.",
      "url": "https://mentisa.pk/terms",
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
        id="terms-page-structured-data"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(termsPageJsonLd) }}
      />
      <Header />
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Terms of Service' }]} />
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
                        Terms of Service
                    </h1>
                </div>
            </div>
        </section>
        <div className="container py-12 md:py-24 lg:py-32">
            <div className="mx-auto max-w-3xl space-y-8 text-lg">
                <p className="text-sm text-muted-foreground">Last Updated: October 20, 2025</p>
                
                <div>
                    <h2 className="text-2xl font-headline font-bold mb-4">1. Agreement to Terms</h2>
                    <p className="text-muted-foreground">
                        By accessing or using our website, services, and content (collectively, the "Service"), you agree to be bound by these Terms of Service ("Terms"). If you do not agree to these terms, you may not use the Service.
                    </p>
                </div>

                <div>
                    <h2 className="text-2xl font-headline font-bold mb-4">2. Use of Our Service</h2>
                    <p className="text-muted-foreground">
                        MENTISA Academy grants you a limited, non-exclusive, non-transferable license to access and use the Service for your personal and professional development purposes. You agree to use our services for lawful purposes only and in a way that does not infringe the rights of, restrict, or inhibit anyone else's use and enjoyment of the website.
                    </p>
                </div>

                <div>
                    <h2 className="text-2xl font-headline font-bold mb-4">3. Intellectual Property</h2>
                    <p className="text-muted-foreground">
                        The Service and its original content, including but not limited to text, graphics, logos, images, curricula, course materials, and software, are the exclusive property of MENTISA and its licensors. This content is protected by copyright, trademark, and other laws of Pakistan and foreign countries. Our intellectual property may not be used in connection with any product or service without the prior written consent of MENTISA.
                    </p>
                </div>

                <div>
                    <h2 className="text-2xl font-headline font-bold mb-4">4. User Conduct</h2>
                    <p className="text-muted-foreground mb-4">You agree not to use the Service to:</p>
                    <ul className="list-disc list-inside space-y-2 text-muted-foreground pl-4">
                        <li>Reproduce, duplicate, copy, sell, resell, or exploit any portion of the Service without our express written permission.</li>
                        <li>Engage in any activity that is harmful, fraudulent, deceptive, threatening, harassing, defamatory, or obscene.</li>
                        <li>Attempt to gain unauthorized access to any portion of the Service or any other systems or networks connected to the Service.</li>
                    </ul>
                </div>

                <div>
                    <h2 className="text-2xl font-headline font-bold mb-4">5. Disclaimers and Limitation of Liability</h2>
                    <p className="text-muted-foreground mb-4">
                        The Service is provided on an "AS IS" and "AS AVAILABLE" basis. MENTISA makes no warranties, express or implied, regarding the operation of the Service or the information, content, or materials included therein.
                    </p>
                    <p className="text-muted-foreground mb-4">
                        In no event shall MENTISA, nor its directors, employees, partners, agents, or affiliates, be liable for any indirect, incidental, special, consequential, or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from:
                    </p>
                     <ul className="list-disc list-inside space-y-2 text-muted-foreground pl-4">
                        <li>your access to or use of or inability to access or use the Service;</li>
                        <li>any conduct or content of any third party on the Service;</li>
                        <li>any content obtained from the Service; and</li>
                        <li>unauthorized access, use, or alteration of your transmissions or content, whether based on warranty, contract, tort (including negligence), or any other legal theory.</li>
                    </ul>
                </div>

                <div>
                    <h2 className="text-2xl font-headline font-bold mb-4">6. Indemnification</h2>
                    <p className="text-muted-foreground">
                        You agree to defend, indemnify, and hold harmless MENTISA and its licensee and licensors, and their employees, contractors, agents, officers, and directors, from and against any and all claims, damages, obligations, losses, liabilities, costs or debt, and expenses (including but not-limited to attorney's fees), resulting from or arising out of your use and access of the Service, or a breach of these Terms.
                    </p>
                </div>

                <div>
                    <h2 className="text-2xl font-headline font-bold mb-4">7. Governing Law</h2>
                    <p className="text-muted-foreground">
                        These Terms shall be governed and construed in accordance with the laws of the Islamic Republic of Pakistan, without regard to its conflict of law provisions. Any legal suit, action, or proceeding arising out of or related to these Terms or the Service shall be instituted exclusively in the courts of competent jurisdiction in Islamabad, Pakistan.
                    </p>
                </div>

                <div>
                    <h2 className="text-2xl font-headline font-bold mb-4">8. Changes to Terms</h2>
                    <p className="text-muted-foreground">
                        We reserve the right, at our sole discretion, to modify or replace these Terms at any time. If a revision is material, we will provide at least 30 days' notice prior to any new terms taking effect. What constitutes a material change will be determined at our sole discretion.
                    </p>
                </div>

                <div>
                    <h2 className="text-2xl font-headline font-bold mb-4">9. Contact Us</h2>
                    <p className="text-muted-foreground">
                        If you have any questions about these Terms, please contact us at <a href="mailto:legal@mentisa.pk" className="text-primary underline">legal@mentisa.pk</a>.
                    </p>
                </div>
            </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
