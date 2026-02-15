
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import type { Metadata } from 'next';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { CheckSquare } from "lucide-react";
import { mcqSubjects } from "@/lib/mcqs";

export const metadata: Metadata = {
  title: 'FPSC Lecturer MCQs (All Subjects) — 2025 Practice Sets | MENTISA',
  description: 'High-quality, exam-focused MCQs for FPSC Lecturer (Female) BS-17 exam. Free practice sets for all subjects. Updated for 2025.',
};


export default function McqsPage() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'page-hero');

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <Breadcrumbs items={[
          { label: 'Home', href: '/' }, 
          { label: 'FPSC Preparation', href: '/fpsc-lecturer-prep' },
          { label: 'FPSC Lecturer MCQs' }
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
                       FPSC Lecturer Subject-Wise MCQs
                    </h1>
                     <p className="text-lg text-primary-foreground/90 md:text-xl">
                        High-quality, exam-focused practice sets for every subject to help you master the objective test.
                    </p>
                </div>
            </div>
        </section>

        <section className="py-12 md:py-24">
            <div className="container">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold font-headline">Subject-Wise MCQ Banks</h2>
                    <p className="max-w-3xl mx-auto text-muted-foreground md:text-lg mt-2">
                       Mastery of MCQs is critical for the 100-mark objective test in 60 minutes. Our extensive, curated question banks are designed to give you the practice you need.
                    </p>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                    {mcqSubjects.map(subject => (
                        <Link href={subject.href} key={subject.slug}>
                            <Card className="bg-card hover:bg-muted/50 transition-colors h-full">
                                <CardContent className="p-4 flex items-center gap-3">
                                    <CheckSquare className="h-5 w-5 text-primary shrink-0"/>
                                    <p className="font-medium text-sm">{subject.name}</p>
                                </CardContent>
                            </Card>
                        </Link>
                    ))}
                </div>
            </div>
        </section>

        <section className="py-12 md:py-24 bg-card">
            <div className="container text-center">
                 <Card className="max-w-3xl mx-auto bg-primary/10 border-primary/20">
                    <CardHeader>
                        <CardTitle className="text-primary">Now Live: The Quizzera.pk Smart MCQ Engine!</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <p className="text-lg text-muted-foreground">
                            Take your preparation to the next level. Our new platform, Quizzera.pk, offers an intelligent, adaptive, and comprehensive practice experience.
                        </p>
                         <Button asChild className="mt-4" size="lg">
                            <Link href="https://quizzera.pk" target="_blank" rel="noopener noreferrer">Launch Quizzera.pk</Link>
                        </Button>
                    </CardContent>
                </Card>
            </div>
        </section>

      </main>
      <Footer />
    </div>
  );
}

    