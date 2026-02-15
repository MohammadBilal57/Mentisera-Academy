
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import type { Metadata } from 'next';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export const metadata: Metadata = {
  title: 'FPSC Lecturer Syllabus (2025) for All Subjects | MENTISA',
  description: 'The complete and updated FPSC Lecturer (Female) BS-17 syllabus for all 22 subjects. An easy-to-follow guide prepared by MENTISA Academy for your exam success.',
};

const subjects = [
    "Biology / Zoology / Botany", "Chemistry", "Computer Science", "Economics", "Education",
    "English", "Geography", "Health & Physical Education", "Home Economics (Textile & Fashion Design)",
    "Home Economics (Food & Nutrition)", "Home Economics (Interior & Environmental Design)",
    "History", "Islamic Studies", "Mass Communication", "Mathematics", "Pakistan Studies",
    "Philosophy", "Physics", "Political Science", "Sociology", "Statistics", "Urdu"
];

const syllabusFormat = [
    { title: "Core Concepts & Theories", description: "Foundational knowledge and key theories of the subject at the Master's level." },
    { title: "Subject Methodology / Pedagogy", description: "Methods and strategies for teaching the subject effectively (where applicable)." },
    { title: "Applied Knowledge / Analytical Area", description: "Application of concepts to solve problems and analyze scenarios." },
    { title: "Pakistani Context", description: "Relevance and application of the subject within Pakistan (especially for subjects like History, Pak Studies)." },
    { title: "Past Paper Trend Analysis", description: "Focus on high-frequency topics that have appeared in previous FPSC exams." },
];

export default function SyllabusPage() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'page-hero');

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <Breadcrumbs items={[
          { label: 'Home', href: '/' }, 
          { label: 'FPSC Preparation', href: '/fpsc-lecturer-prep' },
          { label: 'Subject-Wise Syllabus' }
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
                       FPSC Lecturer Subject-Wise Syllabus
                    </h1>
                     <p className="text-lg text-primary-foreground/90 md:text-xl">
                        An accurate and easy-to-follow syllabus for all 22 subject categories.
                    </p>
                </div>
            </div>
        </section>

        <section className="py-12 md:py-24">
            <div className="container max-w-4xl mx-auto">
                 <Card className="mb-12">
                    <CardHeader>
                        <CardTitle>Introduction to the FPSC Lecturer Exam</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground">The FPSC Lecturer exam is a 100-mark MCQ (Objective Type) test designed to evaluate a candidate's depth of knowledge in their chosen subject. A comprehensive understanding of the syllabus at the Master's level is essential for success.</p>
                    </CardContent>
                </Card>

                 <Card>
                    <CardHeader>
                        <CardTitle>Syllabus by Subject Category</CardTitle>
                        <CardDescription>
                            Click on a subject to expand and view its detailed syllabus format. The complete, topic-wise syllabus for each subject is available in our full preparation program.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                         <Accordion type="single" collapsible className="w-full">
                            {subjects.map((subject, index) => (
                                <AccordionItem key={index} value={`item-${index}`}>
                                    <AccordionTrigger className="text-lg font-headline text-left">{subject}</AccordionTrigger>
                                    <AccordionContent className="text-base text-muted-foreground space-y-3 p-4 bg-muted/50 rounded-md">
                                       {syllabusFormat.map(item => (
                                           <div key={item.title}>
                                               <h4 className="font-semibold">{item.title}</h4>
                                               <p className="text-sm">{item.description}</p>
                                           </div>
                                       ))}
                                    </AccordionContent>
                                </AccordionItem>
                            ))}
                        </Accordion>
                    </CardContent>
                </Card>
            </div>
        </section>

      </main>
      <Footer />
    </div>
  );
}

    