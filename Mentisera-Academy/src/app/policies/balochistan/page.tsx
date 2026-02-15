
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import type { Metadata } from 'next';
import { Breadcrumbs } from "@/components/breadcrumbs";
import Script from "next/script";

export const metadata: Metadata = {
  title: 'Balochistan Teaching License Policy | MENTISA Updates',
  description: 'Stay informed on the latest developments regarding the teaching license policy and framework for Balochistan, Pakistan. Learn about the current status and future outlook from Pakistan\'s #1 academy.',
};

export default function BalochistanPolicyPage() {
    const heroImage = PlaceHolderImages.find(img => img.id === 'page-hero');
    const articleJsonLd = {
      "@context": "https://schema.org",
      "@type": "Article",
      "headline": "Teaching License Policy, Balochistan: Current Status & Future Outlook",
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
        "@id": "https://mentisa.pk/policies/balochistan"
      },
      "image": heroImage?.imageUrl,
      "articleBody": "The Government of Balochistan is in the preliminary stages of considering and developing a teaching license policy. The initiative is part of a broader effort to address educational challenges in the province and uplift the quality of teaching, particularly in remote and underserved areas."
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
        { label: 'Balochistan Policy' }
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
                        Teaching License Policy, Balochistan
                    </h1>
                </div>
            </div>
        </section>
        <div className="container py-12 md:py-24 lg:py-32">
            <article className="mx-auto max-w-3xl space-y-8 text-lg">
                <div className="space-y-4">
                    <h2 className="text-2xl font-headline font-bold">Current Status: Under Consideration</h2>
                    <p className="text-muted-foreground">
                        The Government of Balochistan is in the preliminary stages of considering and developing a teaching license policy. The initiative is part of a broader effort to address educational challenges in the province and uplift the quality of teaching, particularly in remote and underserved areas.
                    </p>
                    <p className="text-muted-foreground">
                        Discussions are underway with educational experts, development partners, and community leaders to formulate a policy that is both effective and contextually appropriate for Balochistan's unique landscape.
                    </p>
                </div>

                 <div className="space-y-4">
                    <h2 className="text-2xl font-headline font-bold">Core Aims of the Proposed Policy</h2>
                     <p className="text-muted-foreground">The development of a teaching license framework in Balochistan is aimed at:</p>
                    <ul className="list-disc list-inside space-y-2 text-muted-foreground pl-4">
                        <li><strong>Attracting Qualified Individuals:</strong> Making the teaching profession more attractive by establishing clear professional standards and career pathways.</li>
                        <li><strong>Improving Quality:</strong> Ensuring teachers possess the fundamental skills needed to provide quality education, which is crucial for the province's development.</li>
                        <li><strong>Providing Support:</strong> Creating a system that supports teachers' continuous professional development and growth.</li>
                    </ul>
                </div>

                <div className="space-y-4">
                    <h2 className="text-2xl font-headline font-bold">Future Outlook</h2>
                     <p className="text-muted-foreground">
                       The path to a full-fledged teaching license policy in Balochistan is a long-term goal. The immediate focus is on building consensus, conducting research, and learning from the policy implementation in other provinces. The framework, when developed, will likely prioritize capacity building and be introduced in a phased manner to ensure a smooth transition.
                    </p>
                </div>

                 <div className="space-y-4">
                    <h2 className="text-2xl font-headline font-bold">Stay Informed</h2>
                    <p className="text-muted-foreground">
                       Information regarding the Balochistan Teaching License Policy is still emerging. MENTISA Academy is dedicated to supporting educational advancement across Pakistan and will provide updates on this page as they become available. Our programs are designed to build the foundational skills that will be essential for any future certification requirements.
                    </p>
                </div>
            </article>
        </div>
      </main>
      <Footer />
    </div>
  );
}

    