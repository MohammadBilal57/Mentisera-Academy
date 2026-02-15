
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import type { Metadata } from 'next';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { CalendarDays, PlayCircle, GraduationCap, Wrench, ArrowRight } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";

export const metadata: Metadata = {
  title: 'Educator Resources | Free Tools, Trainings & Events | MENTISA',
  description: 'Explore valuable resources for educators from Pakistan\'s #1 online academy. Access free EdTech tools, on-demand training, and upcoming events to enhance your teaching.',
};

const events = [
    {
        title: "Webinar: AI in the Modern Classroom",
        date: "October 15, 2024",
        description: "Join us for a free webinar exploring practical ways to integrate AI tools into your daily teaching practices to save time and enhance learning.",
        link: "#"
    },
    {
        title: "Virtual Workshop: Project-Based Learning",
        date: "November 5, 2024",
        description: "A hands-on virtual workshop on designing and managing impactful Project-Based Learning units for any subject area.",
        link: "#"
    },
    {
        title: "Online Conference: The Future of Education",
        date: "December 1-3, 2024",
        description: "A 3-day online conference featuring keynote speakers and sessions on the latest trends in educational technology and pedagogy.",
        link: "#"
    }
];

const trainings = [
    {
        title: "On-Demand: Introduction to Instructional Design",
        description: "A self-paced course covering the fundamentals of creating effective and engaging learning experiences. Perfect for aspiring instructional designers.",
        link: "/courses/instructional-design",
        icon: <GraduationCap className="w-8 h-8 text-primary" />
    },
    {
        title: "On-Demand: Digital Literacy for Educators",
        description: "Master the essential digital skills needed to thrive in a modern educational environment, from collaboration tools to online safety.",
        link: "/courses/digital-literacy",
        icon: <PlayCircle className="w-8 h-8 text-primary" />
    }
];

const tools = [
    {
        name: "Interactive Whiteboard",
        description: "A collaborative online whiteboard perfect for brainstorming, diagramming, and interactive lessons. Free for educators.",
        link: "/#contact"
    },
    {
        name: "Quiz & Poll Maker",
        description: "Quickly create and share engaging quizzes, polls, and formative assessments with your students in real-time.",
        link: "/#contact"
    },
    {
        name: "AI Lesson Planner",
        description: "An AI-powered assistant to help you generate lesson ideas, create materials, and differentiate instruction.",
        link: "/#contact"
    }
]

export default function ResourcesPage() {
    const heroImage = PlaceHolderImages.find(img => img.id === 'page-hero');
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Resources' }]} />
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
                        Educator Resources
                    </h1>
                    <p className="text-lg text-primary-foreground/90 md:text-xl">
                        Access trainings, workshops, events, and free tools to enhance your teaching and professional growth.
                    </p>
                </div>
            </div>
        </section>

        <section id="events" className="py-12 md:py-24 bg-background">
          <div className="container px-4 md:px-6">
            <div className="space-y-4 mb-12 text-center">
              <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-4xl">Upcoming Events & Webinars</h2>
              <p className="max-w-2xl mx-auto text-muted-foreground md:text-lg">Stay updated with our latest events designed for professional development and networking.</p>
            </div>
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {events.map((event, index) => (
                <Card key={index} className="flex flex-col">
                  <CardHeader>
                    <div className="flex items-start gap-4">
                        <CalendarDays className="w-8 h-8 text-primary shrink-0" />
                        <div>
                            <CardTitle className="font-headline">{event.title}</CardTitle>
                            <p className="text-sm text-muted-foreground font-medium">{event.date}</p>
                        </div>
                    </div>
                  </CardHeader>
                  <CardContent className="flex-grow flex flex-col">
                    <p className="text-muted-foreground flex-grow">{event.description}</p>
                    <Button asChild className="mt-4 w-full">
                      <Link href={event.link}>Register Now</Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section id="on-demand-training" className="py-12 md:py-24 bg-card">
          <div className="container px-4 md:px-6">
            <div className="space-y-4 mb-12 text-center">
              <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-4xl">On-Demand Trainings & Workshops</h2>
              <p className="max-w-2xl mx-auto text-muted-foreground md:text-lg">Learn at your own pace with our self-guided courses and recorded workshops.</p>
            </div>
            <div className="grid gap-8 md:grid-cols-2 max-w-4xl mx-auto">
              {trainings.map((training, index) => (
                 <Link key={index} href={training.link} className="group">
                    <Card className="flex flex-col h-full hover:shadow-xl transition-all duration-300 group-hover:border-primary overflow-hidden rounded-lg">
                    <CardHeader className="flex-row gap-4 items-center">
                        {training.icon}
                        <CardTitle className="font-headline text-xl">{training.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground">{training.description}</p>
                         <div className="mt-4 flex items-center text-primary font-semibold">
                            Start Learning <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                          </div>
                    </CardContent>
                    </Card>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section id="free-tools" className="py-12 md:py-24 bg-background">
          <div className="container px-4 md:px-6">
            <div className="space-y-4 mb-12 text-center">
              <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-4xl">Free EdTech Tools for Teachers</h2>
              <p className="max-w-2xl mx-auto text-muted-foreground md:text-lg">A curated list of free tools to help you create more engaging and interactive learning experiences.</p>
            </div>
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {tools.map((tool, index) => (
                <Card key={index} className="flex flex-col">
                  <CardHeader className="flex-row items-center gap-4">
                     <div className="bg-primary/10 p-3 rounded-full">
                        <Wrench className="w-6 h-6 text-primary" />
                    </div>
                    <CardTitle className="font-headline text-lg">{tool.name}</CardTitle>
                  </CardHeader>
                  <CardContent className="flex-grow flex flex-col">
                    <p className="text-muted-foreground flex-grow mb-4">{tool.description}</p>
                    <Button asChild variant="outline">
                      <Link href={tool.link}>Access Tool</Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </div>
  );
}

    