
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { courses } from "@/lib/courses.tsx";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import type { Metadata } from 'next';
import { Breadcrumbs } from "@/components/breadcrumbs";

export const metadata: Metadata = {
  title: 'Online Courses for Teachers & Professionals in Pakistan',
  description: 'Explore online courses from Pakistan\'s #1 academy. We offer teacher license programs, FPSC prep, corporate training, and technology courses to advance your career.',
};


export default function CoursesPage() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-background');

  const courseCategories: { [key: string]: typeof courses } = {
    "Test Preparation": courses.filter(c => c.category === "Test Preparation"),
    "Core Teacher Skills": courses.filter(c => c.category === "Core Teacher Skills"),
    "Institutional Development": courses.filter(c => c.category === "Institutional Development"),
    "Technology & AI": courses.filter(c => c.category === "Technology & AI"),
    "Advanced Skills": courses.filter(c => c.category === "Advanced Skills"),
  };


  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Courses' }]} />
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
                Explore Our Programs
              </h1>
              <p className="text-lg text-primary-foreground/90 md:text-xl">
                From official test preparation and teacher licensing to advanced EdTech, discover our professional development programs designed to empower educators and organizations.
              </p>
            </div>
          </div>
        </section>
        
        <section id="courses-grid" className="py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6 space-y-12">
            {Object.entries(courseCategories).map(([category, coursesInCategory]) => (
              coursesInCategory.length > 0 && (
                 <div key={category}>
                  <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-4xl mb-8">{category}</h2>
                  <div className="mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {coursesInCategory.map((course) => {
                      const courseUrl = course.slug.startsWith('fpsc') ? `/fpsc-lecturer-prep` : `/courses/${course.slug}`;
                      return (
                        <Link key={course.slug} href={courseUrl} className="group">
                          <Card className="flex flex-col h-full hover:shadow-xl transition-all duration-300 group-hover:border-primary overflow-hidden rounded-lg">
                            <CardHeader className="items-center text-center p-6">
                              <div className="bg-primary/10 p-4 rounded-full mb-4">
                                {course.icon}
                              </div>
                              <CardTitle className="font-headline text-xl leading-tight">{course.title}</CardTitle>
                            </CardHeader>
                            <CardContent className="p-6 pt-0 flex flex-col flex-grow text-center">
                              <p className="text-muted-foreground flex-grow">{course.description}</p>
                              <div className="mt-4 flex items-center justify-center text-primary font-semibold">
                                  Learn More <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                                </div>
                            </CardContent>
                          </Card>
                        </Link>
                      );
                    })}
                  </div>
                 </div>
              )
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

    