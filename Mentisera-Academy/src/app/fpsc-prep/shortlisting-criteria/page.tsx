
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import type { Metadata } from 'next';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { CheckCircle, AlertTriangle } from "lucide-react";

export const metadata: Metadata = {
  title: 'FPSC Shortlisting & Merit Criteria (2025) | MENTISA Guide',
  description: 'An expert guide to the FPSC merit formula for the Lecturer BS-17 exam. Understand shortlisting criteria, the quota system, and required documentation.',
};

const requiredDocs = [
    "Original CNIC.",
    "All Academic Certificates and Degrees (Matric onwards), including detailed mark sheets.",
    "Official Domicile Certificate.",
    "Experience Certificates (if applicable).",
    "Departmental Permission Certificate (for government servants)."
];

const rejectionReasons = [
    "Applying with an incorrect or invalid domicile for a specific quota.",
    "Selecting a subject category for which you do not hold the required Master's degree or equivalent.",
    "Failure to meet the minimum qualification (Second Class/Grade 'C' Master's).",
    "Being over or under the specified age limit, even after accounting for age relaxation.",
    "Incomplete or incorrect information on the application form."
];


export default function ShortlistingCriteriaPage() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'page-hero');

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <Breadcrumbs items={[
          { label: 'Home', href: '/' }, 
          { label: 'FPSC Preparation', href: '/fpsc-lecturer-prep' },
          { label: 'Shortlisting Criteria' }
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
                       FPSC Shortlisting & Merit Criteria
                    </h1>
                     <p className="text-lg text-primary-foreground/90 md:text-xl">
                        A simple guide to understanding the FPSC merit formula, documentation, and how candidates are shortlisted.
                    </p>
                </div>
            </div>
        </section>

        <section className="py-12 md:py-24">
            <div className="container max-w-4xl mx-auto">
                 <Card className="mb-12">
                    <CardHeader>
                        <CardTitle>The FPSC Merit Formula Explained</CardTitle>
                        <CardDescription>
                            Shortlisting is based on a combination of factors. While the exact weightage can vary, the primary components are:
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div>
                            <h3 className="font-bold">1. MCQ Test Score:</h3>
                            <p className="text-muted-foreground">This is the most critical component. A high score on the objective test is essential to be considered for shortlisting.</p>
                        </div>
                         <div>
                            <h3 className="font-bold">2. Academic Qualification Weightage:</h3>
                            <p className="text-muted-foreground">FPSC may assign weight to your academic record (Matric, Intermediate, Bachelor's, Master's). Higher grades can provide an edge.</p>
                        </div>
                         <div>
                            <h3 className="font-bold">3. Domicile / Quota Distribution:</h3>
                            <p className="text-muted-foreground">Candidates are first sorted into their respective provincial/regional quotas (e.g., Punjab, Sindh-R, Merit). You only compete with others from the same quota for the seats allocated to that region.</p>
                        </div>
                         <div>
                            <h3 className="font-bold">4. Seat Allocation:</h3>
                            <p className="text-muted-foreground">Within each quota, candidates are ranked by merit. The top-ranking candidates up to the number of available seats for that quota are shortlisted for the interview stage.</p>
                        </div>
                    </CardContent>
                </Card>

                 <Card>
                    <CardHeader>
                        <CardTitle>Documents Required for Interview Stage</CardTitle>
                        <CardDescription>
                            If shortlisted, you will be required to present the original documents for verification. Failure to do so results in disqualification.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <ul className="list-disc list-inside text-muted-foreground space-y-2">
                          {requiredDocs.map(doc => <li key={doc}>{doc}</li>)}
                        </ul>
                    </CardContent>
                </Card>
            </div>
        </section>

         <section className="py-12 md:py-24 bg-card">
            <div className="container max-w-4xl mx-auto">
                 <Card className="mb-12">
                    <CardHeader>
                        <CardTitle>Cut-Off Trend Analysis</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground">The cut-off merit for shortlisting varies significantly by subject and quota. Based on past trends:</p>
                         <ul className="list-disc list-inside text-muted-foreground space-y-2 mt-4">
                            <li><strong>High Competition Subjects (e.g., English, Computer Science):</strong> Often require scores of 65-75+ to be safe.</li>
                            <li><strong>Medium Competition Subjects (e.g., Chemistry, Physics):</strong> Typically require scores in the 60-70 range.</li>
                            <li><strong>Low Competition Subjects (e.g., Philosophy, Geography):</strong> May have lower cut-offs, sometimes in the 55-65 range, depending on the applicant pool.</li>
                        </ul>
                        <p className="text-muted-foreground mt-4 italic">Note: These are estimates. The final cut-off depends on the difficulty of the test and the performance of candidates in that specific year.</p>
                    </CardContent>
                </Card>

                <Card className="border-destructive/50 bg-destructive/10">
                     <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-destructive"><AlertTriangle/> Common Reasons for Rejection</CardTitle>
                        <CardDescription className="text-destructive/80">
                           Be meticulous with your application to avoid these common pitfalls.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                         <ul className="list-disc list-inside text-destructive/90 space-y-2">
                           {rejectionReasons.map(reason => <li key={reason}>{reason}</li>)}
                        </ul>
                    </CardContent>
                </Card>
            </div>
        </section>

      </main>
      <Footer />
    </div>
  );
}

    