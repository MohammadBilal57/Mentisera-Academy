
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import type { Metadata } from 'next';
import { Breadcrumbs } from "@/components/breadcrumbs";
import Script from "next/script";

export const metadata: Metadata = {
  title: 'Khyber Pakhtunkhwa (KP) Teaching License Policy | MENTISA',
  description: 'Learn about the status of the teaching license policy in Khyber Pakhtunkhwa (KP), Pakistan. Stay informed on the anticipated framework and requirements from Pakistan\'s #1 education academy.',
};

export default function KPPolicyPage() {
    const heroImage = PlaceHolderImages.find(img => img.id === 'page-hero');
    const articleJsonLd = {
      "@context": "https://schema.org",
      "@type": "Article",
      "headline": "Teaching License Policy, Khyber Pakhtunkhwa (KP)",
      "author": {
        "@type": "Organization",
        "name": "MENTISA Academy"
      },
      "publisher": {
        "@type": "Organization",
        "name": "MENTISA Academy",
        "logo": {
          "@type": "ImageObject",
          "url": "https://mentisa.pk/icon-512x512.png"
        }
      },
      "datePublished": new Date().toISOString(),
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://mentisa.pk/policies/kp"
      },
       "image": heroImage?.imageUrl,
      "articleBody": "The Government of Khyber Pakhtunkhwa is in the process of developing and finalizing its own teaching license policy. Recognizing the importance of standardized teacher quality, the KP government has been holding consultations with stakeholders to create a framework tailored to the province's needs."
    };


  return (
    <div className="flex flex-col min-h-screen">
      <Script
        id="article-structured-data"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <Header />
       <Breadcrumbs items={[
        { label: 'Home', href: '/' },
        { label: 'Policies', href: '/policies' },
        { label: 'KP Policy' }
      ]} />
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
                        Teaching License Policy, KP
                    </h1>
                </div>
            </div>
        </section>
        <div className="container py-12 md:py-24 lg:py-32">
            <article className="mx-auto max-w-3xl space-y-8 text-lg">
                <div className="space-y-4">
                    <h2 className="text-2xl font-headline font-bold">Current Status: In Development</h2>
                    <p className="text-muted-foreground">
                        The Government of Khyber Pakhtunkhwa is in the process of developing and finalizing its own teaching license policy. Recognizing the importance of standardized teacher quality, the KP government has been holding consultations with stakeholders, including educators, private school associations, and academic institutions, to create a framework tailored to the province's needs.
                    </p>
                </div>

                 <div className="space-y-4">
                    <h2 className="text-2xl font-headline font-bold">Key Goals</h2>
                     <p className="text-muted-foreground">The proposed policy aims to:</p>
                    <ul className="list-disc list-inside space-y-2 text-muted-foreground pl-4">
                        <li>Ensure a minimum standard of quality for all teachers entering the profession in both public and private schools.</li>
                        <li>Promote continuous professional development as a requirement for career growth and license renewal.</li>
                        <li>Enhance the professional status and recognition of teachers in Khyber Pakhtunkhwa.</li>
                    </ul>
                </div>

                <div className="space-y-4">
                    <h2 className="text-2xl font-headline font-bold">Anticipated Components</h2>
                     <p className="text-muted-foreground">
                        The final policy is expected to include several key components, mirroring national and international best practices:
                    </p>
                     <ul className="list-disc list-inside space-y-2 text-muted-foreground pl-4">
                        <li><strong>Eligibility Criteria:</strong> A baseline academic and professional qualification (e.g., B.Ed./M.Ed.) will be required to be eligible for the license.</li>
                        <li><strong>Licensing Examination:</strong> A standardized test will likely be administered to assess candidates on subject matter, pedagogical knowledge, and classroom management skills.</li>
                        <li><strong>Tiered Licensing:</strong> The system may introduce different categories of licenses for primary, elementary, and secondary school teachers.</li>
                    </ul>
                </div>

                 <div className="space-y-4">
                    <h2 className="text-2xl font-headline font-bold">Stay Updated</h2>
                    <p className="text-muted-foreground">
                        This page will be updated with detailed information as soon as the official Teaching License Policy for Khyber Pakhtunkhwa is formally approved and announced. MENTISA Academy is committed to providing training programs that align with these upcoming standards to help KP-based educators prepare effectively.
                    </p>
                </div>
            </article>
        </div>
      </main>
      <Footer />
    </div>
  );
}

    