
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { courses } from "@/lib/courses";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function CoursesSection() {
  const featuredCourses = courses.filter(c =>
    ["primary-teacher-license", "elementary-teacher-license", "secondary-teacher-license"].includes(c.slug)
  );

  return (
    <section id="courses" className="py-12 md:py-24 lg:py-32 bg-background">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-5xl">Our Core Offerings</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              From foundational teaching licenses to advanced training in AI and modern pedagogy, our programs are designed to empower educators at every stage of their career and prepare them for certification.
            </p>
          </div>
        </div>
        <div className="mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mt-12">
          {featuredCourses.map((course) => (
            <Link key={course.slug} href={`/courses/${course.slug}`} className="group">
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
          ))}
        </div>
        <div className="text-center mt-12">
          <Button asChild size="lg" variant="outline">
            <Link href="/courses">View All Courses</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
