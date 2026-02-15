
"use client";

import { useState, useEffect } from 'react';
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import type { Metadata } from 'next';
import { Breadcrumbs } from "@/components/breadcrumbs";

export default function CopyrightPage() {
    const heroImage = PlaceHolderImages.find(img => img.id === 'page-hero');
    const [effectiveDate, setEffectiveDate] = useState('');
    const [currentYear, setCurrentYear] = useState(new Date().getFullYear());

    useEffect(() => {
        const date = new Date();
        setEffectiveDate(date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }));
        setCurrentYear(date.getFullYear());
    }, []);

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Copyright' }]} />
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
                        Copyright and Intellectual Property Notice
                    </h1>
                </div>
            </div>
        </section>
        <div className="container py-12 md:py-24 lg:py-32">
            <div className="mx-auto max-w-3xl space-y-8 text-lg">
                {effectiveDate && <p className="text-sm text-muted-foreground">Effective Date: {effectiveDate}</p>}
                
                <div className="space-y-4">
                  <h2 className="text-2xl font-headline font-bold">Copyright © {currentYear} MENTISA. All Rights Reserved.</h2>
                  <p className="text-muted-foreground">
                      This notice governs the use of all materials, content, and intellectual property owned and created by MENTISA. The name "MENTISA," its logo, and all associated branding are the exclusive property of MENTISA. All content, whether in print, digital, or any other format, is protected by the copyright laws of Pakistan and international intellectual property treaties.
                  </p>
                </div>


                <div className="space-y-4">
                    <h2 className="text-2xl font-headline font-bold">1. Scope of Protected Materials</h2>
                    <p className="text-muted-foreground">
                        This copyright notice applies to all proprietary materials produced by MENTISA across its business divisions, including but not limited to:
                    </p>
                    <h3 className="text-xl font-headline font-semibold mt-6 mb-2">Consultancy Services Materials:</h3>
                    <ul className="list-disc list-inside space-y-2 text-muted-foreground pl-4">
                        <li>Strategic plans, business proposals, market research reports, and feasibility studies.</li>
                        <li>Project management frameworks, reports, and documentation.</li>
                        <li>Organizational development models, governance policies, and operational guides.</li>
                        <li>All content from training programs, workshops, and capacity-building seminars, including presentations, handouts, and manuals.</li>
                    </ul>

                    <h3 className="text-xl font-headline font-semibold mt-6 mb-2">Educational Content and Publications:</h3>
                    <ul className="list-disc list-inside space-y-2 text-muted-foreground pl-4">
                        <li>Curricula, syllabi, course modules, and lesson plans developed for schools, colleges, and vocational centers.</li>
                        <li>Textbooks, e-books, study guides, and all published educational materials.</li>
                        <li>Content for online courses and Learning Management Systems (LMS), including video lectures, interactive modules, assessments, and digital resources.</li>
                        <li>Proprietary software, platforms, and digital tools developed for educational purposes.</li>
                    </ul>
                    
                    <h3 className="text-xl font-headline font-semibold mt-6 mb-2">Website and Digital Content:</h3>
                    <ul className="list-disc list-inside space-y-2 text-muted-foreground pl-4">
                        <li>All text, graphics, logos, images, audio clips, video clips, and data compilations on any website or digital platform owned by MENTISA.</li>
                        <li>The overall design, layout, and "look and feel" of our digital properties.</li>
                    </ul>
                </div>

                <div className="space-y-4">
                    <h2 className="text-2xl font-headline font-bold">2. Prohibited Uses</h2>
                    <p className="text-muted-foreground">
                        Without the express prior written permission of MENTISA, you are strictly prohibited from:
                    </p>
                    <ul className="list-disc list-inside space-y-2 text-muted-foreground pl-4">
                        <li>Reproducing, copying, or distributing any of our materials in any form or by any means.</li>
                        <li>Modifying, adapting, or creating derivative works based on our intellectual property.</li>
                        <li>Publicly displaying or performing any part of our content.</li>
                        <li>Commercially exploiting our materials by selling, licensing, or renting them.</li>
                        <li>Using the MENTISA name or logo in a way that suggests an association or endorsement without authorization.</li>
                    </ul>
                    <p className="text-muted-foreground">
                        Unauthorized use of any MENTISA materials constitutes a violation of our copyright and intellectual property rights and may result in legal action.
                    </p>
                </div>

                <div className="space-y-4">
                    <h2 className="text-2xl font-headline font-bold">3. Permitted Use (Limited License)</h2>
                    <p className="text-muted-foreground">
                        You are granted a limited, non-exclusive, revocable license to access and view content on our public platforms for <strong>personal, non-commercial, and informational purposes only</strong>. This license is contingent upon your agreement not to remove or obscure any copyright or other proprietary notices from the materials.
                    </p>
                </div>

                <div className="space-y-4">
                    <h2 className="text-2xl font-headline font-bold">4. Request for Permissions</h2>
                    <p className="text-muted-foreground">
                        To request permission for any use of our copyrighted materials that falls outside the scope of the limited license above, please contact us with a detailed description of your intended use.
                    </p>
                    <p className="text-muted-foreground">
                        <strong>Email:</strong> <a href="mailto:legal@mentisa.pk" className="text-primary underline">legal@mentisa.pk</a>
                    </p>
                </div>

                <div className="space-y-4">
                    <h2 className="text-2xl font-headline font-bold">5. Governing Law and Jurisdiction</h2>
                    <p className="text-muted-foreground">
                        This copyright notice and any disputes arising from it shall be governed by and construed in accordance with the laws of the Islamic Republic of Pakistan. Any legal action or proceeding related to our intellectual property shall be brought exclusively in the courts of competent jurisdiction in Pakistan.
                    </p>
                </div>

                <div className="space-y-4">
                    <h2 className="text-2xl font-headline font-bold">6. Disclaimer</h2>
                     <p className="text-muted-foreground">
                        The information provided by MENTISA in its publicly available materials is for general informational purposes only and does not constitute professional advice. For specific consultancy or educational services, please enter into a formal agreement with us.
                    </p>
                    <p className="text-muted-foreground">
                        For any questions regarding this notice, please contact us at <a href="mailto:hello@mentisa.pk" className="text-primary underline">hello@mentisa.pk</a>.
                    </p>
                </div>
            </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
