
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import type { Metadata } from 'next';
import { Breadcrumbs } from "@/components/breadcrumbs";
import Script from "next/script";

export const metadata: Metadata = {
  title: 'Punjab Teaching License Policy | MENTISA Academy',
  description: 'Get the latest information on the phased implementation of the teaching license policy in Punjab, Pakistan. Learn about the objectives and expected framework from Pakistan\'s leading academy.',
};

export default function PunjabPolicyPage() {
    const heroImage = PlaceHolderImages.find(img => img.id === 'page-hero');
     const articleJsonLd = {
      "@context": "https://schema.org",
      "@type": "Article",
      "headline": "Teaching License Policy, Punjab: Phased Implementation",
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
        "@id": "https://mentisa.pk/policies/punjab"
      },
       "image": heroImage?.imageUrl,
       "articleBody": "The Government of Punjab is actively working on introducing a mandatory teaching license to enhance the quality of education in the province. The policy is being rolled out in phases, with an initial focus on newly recruited teachers and a gradual expansion to include all educators in both public and private sectors."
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
        { label: 'Punjab Policy' }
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
                        Teaching License Policy, Punjab
                    </h1>
                </div>
            </div>
        </section>
        <div className="container py-12 md:py-24 lg:py-32">
            <article className="mx-auto max-w-3xl space-y-8 text-lg">
                <div className="space-y-4">
                    <h2 className="text-2xl font-headline font-bold">Current Status: Phased Implementation</h2>
                    <p className="text-muted-foreground">
                        The Government of Punjab is actively working on introducing a mandatory teaching license to enhance the quality of education in the province. The policy is being rolled out in phases, with an initial focus on newly recruited teachers and a gradual expansion to include all educators in both public and private sectors.
                    </p>
                    <p className="text-muted-foreground">
                        The primary goal is to ensure that all teachers meet a minimum standard of professional competence, including subject matter expertise and modern pedagogical skills.
                    </p>
                </div>

                 <div className="space-y-4">
                    <h2 className="text-2xl font-headline font-bold">Key Objectives of the Policy</h2>
                    <ul className="list-disc list-inside space-y-2 text-muted-foreground pl-4">
                        <li><strong>Standardization:</strong> Establish a uniform benchmark for teacher quality across all schools in Punjab.</li>
                        <li><strong>Professionalism:</strong> Elevate the status of the teaching profession by making it a licensed and regulated field.</li>
                        <li><strong>Quality Improvement:</strong> Ensure that teachers possess the necessary skills to deliver effective instruction and improve student learning outcomes.</li>
                        <li><strong>Career Progression:</strong> Link the teaching license to career advancement and professional development opportunities.</li>
                    </ul>
                </div>

                <div className="space-y-4">
                    <h2 className="text-2xl font-headline font-bold">Expected Framework</h2>
                     <p className="text-muted-foreground">
                        While the complete official policy document is pending public release, the framework is expected to be similar to models implemented in other regions. It will likely include:
                    </p>
                     <ul className="list-disc list-inside space-y-2 text-muted-foreground pl-4">
                        <li><strong>Minimum Qualifications:</strong> A requirement for a professional degree in education (such as a B.Ed. or equivalent).</li>
                        <li><strong>Licensing Test:</strong> A standardized test to assess candidates' content knowledge, pedagogical skills, and professional ethics.</li>
                        <li><strong>License Categories:</strong> Different license types for various levels of education (e.g., Primary, Elementary, Secondary).</li>
                        <li><strong>Renewal Process:</strong> A system for license renewal based on continuous professional development (CPD).</li>
                    </ul>
                </div>

                 <div className="space-y-4">
                    <h2 className="text-2xl font-headline font-bold">Stay Updated</h2>
                    <p className="text-muted-foreground">
                        MENTISA Academy is closely monitoring the developments of the Punjab Teaching License Policy. We will update this page as soon as more official information and detailed guidelines are released by the relevant authorities. Our courses are designed to align with the expected professional standards to prepare you for success.
                    </p>
                </div>
            </article>
        </div>
      </main>
      <Footer />
    </div>
  );
}

    