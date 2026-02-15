
"use client";

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { Chart, DoughnutController, ArcElement, Tooltip, Legend, ChartConfiguration } from 'chart.js';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { cn } from '@/lib/utils';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Award, Laptop, Users, HelpCircle } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import type { Course } from '@/lib/courses.tsx';
import { programFeatures } from '@/lib/courses.tsx';
import Script from 'next/script';
import { Breadcrumbs } from './breadcrumbs';


Chart.register(DoughnutController, ArcElement, Tooltip, Legend);

const CourseWeekContent = ({ week, index }: { week: Course['courseData'][0], index: number }) => (
    <Card className="animate-fade-in">
        <CardHeader>
            <CardTitle className="text-2xl font-bold text-card-foreground font-headline">Week {index + 1}: {week.title}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
            <div>
                <h3 className="text-xl font-semibold text-primary mb-3 flex items-center">
                    <span className="mr-2 text-2xl">🎯</span>Learning Objectives
                </h3>
                <ul className="list-disc list-inside text-muted-foreground space-y-1">
                    {week.objectives.map((obj, i) => <li key={i}>{obj}</li>)}
                </ul>
            </div>
            <div>
                <h3 className="text-xl font-semibold text-primary mb-3 flex items-center">
                    <span className="mr-2 text-2xl">📚</span>Key Topics
                </h3>
                <ul className="list-disc list-inside text-muted-foreground space-y-1">
                    {week.topics.map((topic, i) => <li key={i}>{topic}</li>)}
                </ul>
            </div>
            <div>
                <h3 className="text-xl font-semibold text-primary mb-3 flex items-center">
                    <span className="mr-2 text-2xl">✍️</span>Weekly Activity
                </h3>
                <p className="text-muted-foreground bg-primary/10 p-3 rounded-md border-l-4 border-primary">{week.activity}</p>
            </div>
        </CardContent>
    </Card>
);

export function CourseLayout({ course }: { course: Course }) {
    const chartRef = useRef<HTMLCanvasElement>(null);
    const chartInstanceRef = useRef<Chart | null>(null);
    const [activeTab, setActiveTab] = useState(0);
    const heroImage = PlaceHolderImages.find(img => img.id === 'page-hero');

    const courseJsonLd = {
      "@context": "https://schema.org",
      "@type": "Course",
      "name": course.title,
      "description": course.description,
      "provider": {
        "@type": "Organization",
        "name": "MENTISA Academy",
        "url": "https://mentisa.pk"
      },
      ...(course.courseData && {
        "hasCourseInstance": {
          "@type": "CourseInstance",
          "courseMode": "online",
          "courseSchedule": {
            "@type": "Schedule",
            "duration": `P${course.duration.split(' ')[0]}W`, // Assumes duration is like "8 Weeks"
            "repeatFrequency": "P1W"
          }
        }
      })
    };

    useEffect(() => {
        if (!chartRef.current) return;

        const ctx = chartRef.current.getContext('2d');
        if (!ctx) return;
        
        const style = getComputedStyle(document.body);
        const primaryColor = `hsl(${style.getPropertyValue('--primary').trim()})`;
        const accentColor = `hsl(${style.getPropertyValue('--accent').trim()})`;
        const textColor = `hsl(${style.getPropertyValue('--foreground').trim()})`;
        
        const chartColors = [
            `hsl(${style.getPropertyValue('--primary').trim()} / 0.8)`,
            `hsl(${style.getPropertyValue('--accent').trim()} / 0.8)`,
            'rgba(46, 204, 113, 0.8)',
            'rgba(241, 196, 15, 0.8)',
            'rgba(155, 89, 182, 0.8)'
        ];
        
        const chartBorderColors = [
            primaryColor,
            accentColor,
            '#2ecc71',
            '#f1c40f',
            '#9b59b6'
        ];

        const chartConfig: ChartConfiguration = {
            type: 'doughnut',
            data: {
                labels: course.chartData.labels,
                datasets: [{
                    label: 'Course Focus',
                    data: course.chartData.data,
                    backgroundColor: chartColors.slice(0, course.chartData.data.length),
                    borderColor: chartBorderColors.slice(0, course.chartData.data.length),
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            color: textColor
                        }
                    },
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                let label = context.label || '';
                                if (label) {
                                    label += ': ';
                                }
                                const value = context.parsed;
                                if (value !== null) {
                                    label += value.toFixed(1) + '%';
                                }
                                return label;
                            }
                        }
                    }
                }
            }
        };

        if (chartInstanceRef.current) {
            chartInstanceRef.current.destroy();
        }
        chartInstanceRef.current = new Chart(ctx, chartConfig);

        return () => {
            chartInstanceRef.current?.destroy();
        };

    }, [course.chartData]);

    return (
        <div className="flex flex-col min-h-screen bg-background">
            <Script
              id="course-structured-data"
              type="application/ld+json"
              dangerouslySetInnerHTML={{ __html: JSON.stringify(courseJsonLd) }}
            />
            <Header />
            <Breadcrumbs items={[
                { label: 'Home', href: '/' }, 
                { label: 'Courses', href: '/courses' },
                { label: course.title }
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
                        {course.title}
                      </h1>
                      <p className="text-lg text-primary-foreground/90 md:text-xl">
                        {course.duration} {course.category === 'Core Teacher Skills' ? 'Comprehensive Program' : 'Professional Development Course'}
                      </p>
                    </div>
                  </div>
                </section>

                <div className="container mx-auto p-4 sm:p-6 lg:p-8">
                    <section id="overview" className="mb-12 pt-8">
                        <Card className="mb-8">
                            <CardHeader>
                                <h2 className="text-2xl font-semibold text-card-foreground font-headline border-b-2 border-border pb-2">About This Course</h2>
                            </CardHeader>
                            <CardContent>
                                <p className="text-muted-foreground leading-relaxed pt-6" dangerouslySetInnerHTML={{ __html: course.longDescription }} />
                            </CardContent>
                        </Card>
                         <Card className="mb-8">
                            <CardHeader>
                                <h2 className="text-2xl font-semibold text-card-foreground font-headline border-b-2 border-border pb-2">Key Learning Outcomes</h2>
                            </CardHeader>
                            <CardContent>
                               <ul className="list-disc list-inside text-muted-foreground space-y-2 leading-relaxed pt-6">
                                    {course.learningOutcomes.map((outcome, index) => <li key={index}>{outcome}</li>)}
                                </ul>
                            </CardContent>
                        </Card>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                            <Card>
                                <CardContent className="p-6 flex flex-col items-center justify-center h-full">
                                    <div className="text-4xl mb-2">⏱️</div>
                                    <h3 className="text-xl font-semibold font-headline text-card-foreground">Duration</h3>
                                    <p className="text-2xl font-bold text-primary">{course.duration}</p>
                                </CardContent>
                            </Card>
                             <Card>
                                <CardContent className="p-6 flex flex-col items-center justify-center h-full">
                                    <div className="text-4xl mb-2">👥</div>
                                    <h3 className="text-xl font-semibold font-headline text-card-foreground">Target Audience</h3>
                                    <p className="text-base font-medium text-muted-foreground">{course.targetAudience}</p>
                                </CardContent>
                            </Card>
                            <Card>
                                <CardContent className="p-6 flex flex-col items-center justify-center h-full">
                                    <div className="text-4xl mb-2">🎯</div>
                                    <h3 className="text-xl font-semibold font-headline text-card-foreground">Focus Area</h3>
                                    <p className="text-2xl font-bold text-primary">{course.focusArea}</p>
                                </CardContent>
                            </Card>
                        </div>
                    </section>
                    
                    {course.faqs && (
                        <section className="my-12">
                            <Card>
                                <CardHeader>
                                    <CardTitle className="text-2xl font-semibold text-card-foreground font-headline flex items-center gap-4">
                                        <HelpCircle className="w-8 h-8 text-primary" />
                                        Understanding the Teacher License
                                    </CardTitle>
                                    <CardDescription>Key information about the mandatory certification for teachers in Pakistan.</CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <Accordion type="single" collapsible className="w-full">
                                        {course.faqs.map((faq, index) => (
                                            <AccordionItem key={index} value={`item-${index}`}>
                                                <AccordionTrigger className="text-lg font-headline text-left">{faq.question}</AccordionTrigger>
                                                <AccordionContent className="text-base text-muted-foreground">
                                                {faq.answer}
                                                </AccordionContent>
                                            </AccordionItem>
                                        ))}
                                    </Accordion>
                                </CardContent>
                            </Card>
                        </section>
                    )}


                    <section className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12 items-center">
                        <Card className="lg:col-span-2">
                             <CardHeader>
                                <h2 className="text-2xl font-semibold font-headline text-card-foreground text-center">Thematic Course Structure</h2>
                             </CardHeader>
                            <CardContent>
                                 <p className="text-muted-foreground leading-relaxed text-center mb-4">This chart provides a visual breakdown of the program's core themes.</p>
                                <div className="relative w-full max-w-[350px] h-[350px] mx-auto">
                                    <canvas ref={chartRef}></canvas>
                                </div>
                             </CardContent>
                        </Card>
                        <div className="lg:col-span-1 flex flex-col justify-center">
                           <Card className="h-full">
                                <CardHeader>
                                    <h3 className="text-2xl font-bold font-headline">Ready to Enroll?</h3>
                                </CardHeader>
                               <CardContent className="flex flex-col justify-around h-full">
                                    <div className="text-center">
                                        <p className="text-muted-foreground mt-2 mb-4">Enroll now to transform your classroom and empower your students with future-ready skills.</p>
                                        <Button asChild size="lg">
                                            <Link href="/contact">Enroll Now</Link>
                                        </Button>
                                    </div>
                                    <div className="text-center mt-6">
                                        <h3 className="text-xl font-semibold font-headline text-card-foreground">Have Questions?</h3>
                                        <p className="text-muted-foreground mt-2 mb-4">Our team is ready to answer your questions.</p>
                                        <Button asChild size="lg" variant="outline">
                                            <Link href="/contact">Contact Us</Link>
                                        </Button>
                                    </div>
                               </CardContent>
                           </Card>
                        </div>
                    </section>
                    
                    <section className="bg-card py-16 md:py-24 rounded-lg">
                       <div className="container mx-auto">
                          <div className="text-center mb-12">
                            <h2 className="text-3xl font-bold font-headline">Why Choose Mentisera for this Program?</h2>
                            <p className="max-w-3xl mx-auto text-muted-foreground md:text-lg mt-2">We provide a comprehensive learning experience designed for professional excellence.</p>
                          </div>
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                            {programFeatures.map((feature, index) => (
                              <div key={index} className="flex items-start gap-4">
                                <div className="bg-primary/10 p-3 rounded-full">
                                  {feature.icon}
                                </div>
                                <div>
                                  <h3 className="font-bold text-lg">{feature.title}</h3>
                                  <p className="text-muted-foreground">{feature.description}</p>
                                </div>
                              </div>
                            ))}
                          </div>
                       </div>
                    </section>

                    <section className='mt-12'>
                        <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-4xl mb-8 text-center">Weekly Course Outline</h2>
                        <div className="flex flex-wrap justify-center gap-2 mb-6">
                            {course.courseData.map((_, index) => (
                                <button
                                    key={index}
                                    onClick={() => setActiveTab(index)}
                                    className={cn('px-4 py-2 font-semibold border-2 rounded-full transition-colors duration-200',
                                        activeTab === index 
                                        ? 'bg-primary text-primary-foreground border-primary'
                                        : 'bg-card text-primary border-primary hover:bg-primary/10'
                                    )}
                                >
                                    Week {index + 1}
                                </button>
                            ))}
                        </div>
                        <div>
                           {activeTab !== null && <CourseWeekContent week={course.courseData[activeTab]} index={activeTab} />}
                        </div>
                    </section>
                </div>
                <style jsx>{`
                    @keyframes fade-in {
                        from { opacity: 0; transform: translateY(10px); }
                        to { opacity: 1; transform: translateY(0); }
                    }
                    .animate-fade-in {
                        animation: fade-in 0.5s ease-out;
                    }
                `}</style>
            </main>
            <Footer />
        </div>
    );
}
