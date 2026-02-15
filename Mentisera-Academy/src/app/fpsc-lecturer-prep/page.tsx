
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import type { Metadata } from 'next';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { FileText, ListChecks, Target, ClipboardList, BarChart2, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: 'FPSC Lecturer Prep Hub (Female, BS-17) | MENTISA Academy',
  description: 'Your central resource for the FPSC Lecturer (Female) BS-17 test. Access subject-wise syllabus, MCQs, preparation plans, and competition analysis.',
};

const prepResources = [
    {
        title: "Subject-Wise Syllabus",
        description: "Detailed syllabus for all 22 subject categories to focus your study.",
        href: "/fpsc-prep/syllabus",
        icon: <FileText className="h-8 w-8 text-primary" />
    },
    {
        title: "FPSC Lecturer MCQs",
        description: "Extensive, high-quality MCQ banks for practice in every subject.",
        href: "/fpsc-prep/mcqs",
        icon: <ListChecks className="h-8 w-8 text-primary" />
    },
    {
        title: "Complete Preparation Plan",
        description: "Strategic 30, 45, and 60-day study plans to guide your preparation.",
        href: "/fpsc-prep/preparation-plan",
        icon: <ClipboardList className="h-8 w-8 text-primary" />
    },
    {
        title: "Shortlisting Criteria Guide",
        description: "Understand the FPSC merit formula, quota system, and documentation.",
        href: "/fpsc-prep/shortlisting-criteria",
        icon: <Target className="h-8 w-8 text-primary" />
    },
    {
        title: "Competition Analysis",
        description: "Category-wise analysis of competition levels to inform your strategy.",
        href: "/fpsc-prep/competition-analysis",
        icon: <BarChart2 className="h-8 w-8 text-primary" />
    }
];


export default function FPSCPage() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'page-hero');

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'FPSC Preparation' }]} />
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
                        FPSC Lecturer (Female) BS-17 Test Preparation Hub
                    </h1>
                     <p className="text-lg text-primary-foreground/90 md:text-xl">
                        Your complete guide to acing the FPSC Lecturer exam (Case No. F.4-153/2025-R) and securing your future.
                    </p>
                </div>
            </div>
        </section>

        <section className="py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
             <div className="text-center mb-12">
                <h2 className="text-3xl font-bold font-headline">Explore Our Preparation Resources</h2>
                <p className="max-w-3xl mx-auto text-muted-foreground md:text-lg mt-2">
                   We have broken down the FPSC preparation into key areas. Use these dedicated resources to build a winning strategy.
                </p>
            </div>
             <div className="mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl">
                {prepResources.map((resource) => (
                  <Link key={resource.href} href={resource.href} className="group">
                    <Card className="flex flex-col h-full hover:shadow-xl transition-all duration-300 group-hover:border-primary overflow-hidden rounded-lg">
                       <CardHeader className="items-center text-center p-6">
                        <div className="bg-primary/10 p-4 rounded-full mb-4">
                          {resource.icon}
                        </div>
                        <CardTitle className="font-headline text-xl leading-tight">{resource.title}</CardTitle>
                      </CardHeader>
                      <CardContent className="p-6 pt-0 flex flex-col flex-grow text-center">
                        <p className="text-muted-foreground flex-grow">{resource.description}</p>
                        <div className="mt-4 flex items-center justify-center text-primary font-semibold">
                            View Resource <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                          </div>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
               <div className="text-center mt-12">
                <Button size="lg" asChild>
                    <Link href="/contact">Enroll in Full Prep Program</Link>
                </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

    