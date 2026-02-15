
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import type { Metadata } from 'next';
import { Breadcrumbs } from "@/components/breadcrumbs";
import Script from "next/script";

export const metadata: Metadata = {
  title: 'Federal Teaching License Policy (Islamabad) | MENTISA',
  description: 'Understand the current teaching qualification framework under the Federal Directorate of Education (FDE) in Islamabad and prepare for future license requirements.',
};

export default function FederalPolicyPage() {
    const heroImage = PlaceHolderImages.find(img => img.id === 'page-hero');
    const articleJsonLd = {
      "@context": "https://schema.org",
      "@type": "Article",
      "headline": "Federal Teaching License Policy, Islamabad (FDE)",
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
        "@id": "https://mentisa.pk/policies/federal"
      },
       "image": heroImage?.imageUrl,
      "articleBody": "In the Islamabad Capital Territory (ICT), the framework for teacher qualification and professional standards is governed by the Federal Directorate of Education (FDE). While a separate 'teaching license' is still under development, the FDE has established clear criteria for recruitment and professional development."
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
        { label: 'Federal Policy' }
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
                        Teaching License Policy, Federal
                    </h1>
                </div>
            </div>
        </section>
        <div className="container py-12 md:py-24 lg:py-32">
            <article className="mx-auto max-w-3xl space-y-8 text-lg">
                 <div className="space-y-4">
                    <h2 className="text-2xl font-headline font-bold">Current Status: Under Federal Directorate of Education (FDE)</h2>
                    <p className="text-muted-foreground">
                        In the Islamabad Capital Territory (ICT), the framework for teacher qualification and professional standards is governed by the Federal Directorate of Education (FDE). While a separate "teaching license" in the same vein as provincial policies is still under development, the FDE has established clear criteria for the recruitment and professional development of teachers in federal government schools.
                    </p>
                </div>

                 <div className="space-y-4">
                    <h2 className="text-2xl font-headline font-bold">Key Aspects of the Federal Framework</h2>
                    <ul className="list-disc list-inside space-y-2 text-muted-foreground pl-4">
                        <li><strong>Recruitment Criteria:</strong> Teacher hiring is based on specific academic qualifications (e.g., Bachelor's or Master's degrees) combined with a mandatory professional degree in education, such as a B.Ed. or M.Ed.</li>
                        <li><strong>Induction Training:</strong> Newly hired teachers undergo a mandatory induction training program to familiarize them with the curriculum, pedagogical standards, and administrative policies of the FDE.</li>
                        <li><strong>Continuous Professional Development (CPD):</strong> The FDE organizes regular workshops, seminars, and training sessions for in-service teachers to ensure they remain updated with modern teaching methodologies and content knowledge. Promotion is often linked to participation in these CPD programs.</li>
                        <li><strong>Alignment with National Standards:</strong> The federal framework is aligned with the National Professional Standards for Teachers (NPST) and the national curriculum, ensuring a high benchmark for quality.</li>
                    </ul>
                </div>

                <div className="space-y-4">
                    <h2 className="text-2xl font-headline font-bold">Future of Licensing in ICT</h2>
                     <p className="text-muted-foreground">
                        The federal government is expected to formalize a comprehensive teaching license policy that will likely integrate and build upon the existing FDE framework. This will create a more unified and portable certification for teachers across the country, in line with the initiatives in Sindh and Punjab.
                    </p>
                </div>

                 <div className="space-y-4">
                    <h2 className="text-2xl font-headline font-bold">How We Can Help</h2>
                    <p className="text-muted-foreground">
                       MENTISA Academy's programs, particularly our International Professional Diploma in Teaching, are designed based on the core competencies outlined in the National Professional Standards. Our training will equip you with the skills and knowledge required to excel under the current FDE framework and prepare you for any future federal teaching license examinations.
                    </p>
                </div>
            </article>
        </div>
      </main>
      <Footer />
    </div>
  );
}

    