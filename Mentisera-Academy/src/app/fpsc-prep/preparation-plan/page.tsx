
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import type { Metadata } from 'next';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CheckCircle } from "lucide-react";

export const metadata: Metadata = {
  title: 'FPSC Lecturer Preparation Plan (2025 Strategy) | MENTISA',
  description: 'A complete preparation roadmap for the FPSC Lecturer BS-17 exam. Includes a strategic study plan, daily schedule, recommended books, and expert tips from MENTISA Academy.',
};


export default function PreparationPlanPage() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'page-hero');

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <Breadcrumbs items={[
          { label: 'Home', href: '/' }, 
          { label: 'FPSC Preparation', href: '/fpsc-lecturer-prep' },
          { label: 'Preparation Plan' }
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
                       Complete FPSC Lecturer Preparation Plan
                    </h1>
                     <p className="text-lg text-primary-foreground/90 md:text-xl">
                        A strategic roadmap including study schedules, recommended resources, and mock test strategies to guide your journey.
                    </p>
                </div>
            </div>
        </section>

        <section className="py-12 md:py-24">
            <div className="container max-w-4xl mx-auto">
                 <Card className="mb-12">
                    <CardHeader>
                        <CardTitle>Understanding the Exam Pattern</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground">The FPSC Lecturer test is an objective-type MCQ-based examination totaling 100 marks. The questions are typically divided between general knowledge topics (such as English, Pedagogy, etc.) and discipline-specific knowledge related to the subject you are applying for. A strong grasp of both areas is crucial for success.</p>
                    </CardContent>
                </Card>

                 <Card>
                    <CardHeader className="text-center">
                        <CardTitle>Structured Study Plans</CardTitle>
                         <CardDescription>Choose a plan that best fits your timeline and preparation needs.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Tabs defaultValue="45-day" className="w-full">
                            <TabsList className="grid w-full grid-cols-3">
                                <TabsTrigger value="30-day">30-Day Plan</TabsTrigger>
                                <TabsTrigger value="45-day">45-Day Plan</TabsTrigger>
                                <TabsTrigger value="60-day">60-Day Plan</TabsTrigger>
                            </TabsList>
                            <TabsContent value="30-day" className="p-4 border rounded-md mt-2">
                                <h3 className="font-bold text-lg mb-2">Intensive 30-Day Sprint</h3>
                                <ul className="list-disc list-inside text-muted-foreground space-y-1 text-sm">
                                    <li><strong>Daily Breakdown:</strong> 2-3 hours on subject-specific topics, 1 hour on general knowledge.</li>
                                    <li><strong>Focus:</strong> Prioritize high-yield areas identified from past papers.</li>
                                    <li><strong>Assessment:</strong> Weekly diagnostic tests to track rapid progress and identify weak spots.</li>
                                </ul>
                            </TabsContent>
                             <TabsContent value="45-day" className="p-4 border rounded-md mt-2">
                                <h3 className="font-bold text-lg mb-2">Balanced 45-Day Plan</h3>
                                <ul className="list-disc list-inside text-muted-foreground space-y-1 text-sm">
                                    <li><strong>Daily Breakdown:</strong> 2 hours on core subject matter, 1 hour on practice MCQs, 30 minutes on revision.</li>
                                    <li><strong>Focus:</strong> Comprehensive coverage of the syllabus with equal emphasis on practice.</li>
                                    <li><strong>Assessment:</strong> Bi-weekly full-length mock tests and weekly subject-wise quizzes.</li>
                                </ul>
                            </TabsContent>
                             <TabsContent value="60-day" className="p-4 border rounded-md mt-2">
                                <h3 className="font-bold text-lg mb-2">Comprehensive 60-Day Marathon</h3>
                                <ul className="list-disc list-inside text-muted-foreground space-y-1 text-sm">
                                     <li><strong>Daily Breakdown:</strong> 1.5 hours on deep-diving into the syllabus, 1 hour on MCQs, 1 hour on revision and past papers.</li>
                                    <li><strong>Focus:</strong> In-depth understanding of all topics, extensive practice, and multiple revisions.</li>
                                    <li><strong>Assessment:</strong> Weekly mock tests and daily topic-wise quizzes.</li>
                                </ul>
                            </TabsContent>
                        </Tabs>
                    </CardContent>
                </Card>

            </div>
        </section>

        <section className="py-12 md:py-24 bg-card">
            <div className="container max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
                <Card>
                    <CardHeader>
                        <CardTitle>Recommended Books & Sources</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2">
                         <p className="flex items-start gap-2"><CheckCircle className="h-5 w-5 text-primary mt-1 shrink-0" /> <span>Start with the official FPSC recommended books for your subject as the foundational text.</span></p>
                         <p className="flex items-start gap-2"><CheckCircle className="h-5 w-5 text-primary mt-1 shrink-0" /> <span>Supplement your learning with MENTISA Academy's concise and targeted notes, designed specifically for the exam pattern.</span></p>
                         <p className="flex items-start gap-2"><CheckCircle className="h-5 w-5 text-primary mt-1 shrink-0" /> <span>Analyze at least 5-7 years of past papers to understand question trends and high-frequency topics.</span></p>
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader>
                        <CardTitle>Mock Test Strategy</CardTitle>
                    </CardHeader>
                     <CardContent className="space-y-2">
                         <p className="flex items-start gap-2"><CheckCircle className="h-5 w-5 text-primary mt-1 shrink-0" /> <span><strong>Weekly Subject-wise Tests:</strong> Take tests on the topics you've covered during the week to solidify your learning.</span></p>
                         <p className="flex items-start gap-2"><CheckCircle className="h-5 w-5 text-primary mt-1 shrink-0" /> <span><strong>Full-Length Mock Tests:</strong> Simulate the exam environment bi-weekly (or weekly in the final month) to master time management and build stamina.</span></p>
                         <p className="flex items-start gap-2"><CheckCircle className="h-5 w-5 text-primary mt-1 shrink-0" /> <span><strong>Analyze Every Mock:</strong> Spend as much time analyzing your mock test results as you did taking the test. Identify weak areas and revise them.</span></p>
                    </CardContent>
                </Card>
            </div>
        </section>

         <section className="py-12 md:py-24">
            <div className="container max-w-4xl mx-auto">
                 <Card>
                    <CardHeader>
                        <CardTitle className="text-accent-foreground">Expert Tips to Boost Your Score</CardTitle>
                    </CardHeader>
                     <CardContent className="grid md:grid-cols-3 gap-6 text-sm">
                        <div className="p-4 bg-muted/50 rounded-lg">
                           <h4 className="font-bold mb-1">Time Management</h4>
                           <p className="text-muted-foreground">Allocate roughly 50 seconds per MCQ. If you're stuck, mark it and move on. Return to it only if you have time at the end.</p>
                        </div>
                        <div className="p-4 bg-muted/50 rounded-lg">
                           <h4 className="font-bold mb-1">Intelligent Guessing</h4>
                           <p className="text-muted-foreground">There is no negative marking. Use the elimination method to rule out incorrect options and make an educated guess. Never leave a question unanswered.</p>
                        </div>
                         <div className="p-4 bg-muted/50 rounded-lg">
                           <h4 className="font-bold mb-1">Focus on High-Yield Topics</h4>
                           <p className="text-muted-foreground">Past paper analysis will reveal topics that are frequently tested. Prioritize these areas to maximize your score.</p>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </section>

      </main>
      <Footer />
    </div>
  );
}

    