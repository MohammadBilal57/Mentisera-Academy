
"use client";

import { useState } from "react";
import Image from "next/image";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Loader2, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Breadcrumbs } from "@/components/breadcrumbs";

const formSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  email: z.string().email({ message: "Please enter a valid email." }),
  courseTitle: z.string().min(5, { message: "Course title must be at least 5 characters." }),
  courseDescription: z.string().min(20, { message: "Description must be at least 20 characters." }),
});

export default function RequestCoursePage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();
    const heroImage = PlaceHolderImages.find(img => img.id === 'page-hero');


  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      courseTitle: "",
      courseDescription: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true);
    // Simulate a network request
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    console.log("Course Request submitted (no backend):", values);

    toast({
      title: "Request Sent!",
      description: "Thank you for your course suggestion. We'll review it shortly.",
    });
    form.reset();
    setIsSubmitting(false);
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Suggest a Course' }]} />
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
                        Suggest a New Course
                    </h1>
                     <p className="text-lg text-primary-foreground/90 md:text-xl">
                        Have an idea for a new program? Your feedback helps shape our curriculum.
                    </p>
                </div>
            </div>
        </section>
        <div className="container px-4 md:px-6 py-12 md:py-24 lg:py-32">
            <div className="mx-auto max-w-2xl">
              <Card>
                <CardHeader className="text-center">
                  <CardTitle className="text-3xl font-bold font-headline">Course Suggestion Form</CardTitle>
                  <CardDescription className="text-muted-foreground md:text-xl/relaxed">
                    If there's a topic you'd love to learn with us, please share your thoughts. We value your input.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <FormField
                          control={form.control}
                          name="name"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Your Name</FormLabel>
                              <FormControl>
                                <Input placeholder="John Doe" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="email"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Your Email</FormLabel>
                              <FormControl>
                                <Input placeholder="your.email@example.com" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>
                      <FormField
                        control={form.control}
                        name="courseTitle"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Suggested Course Title</FormLabel>
                            <FormControl>
                              <Input placeholder="e.g., AI for K-12 School Leaders" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="courseDescription"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Why is this course needed?</FormLabel>
                            <FormControl>
                              <Textarea placeholder="Describe who would benefit from this course and what skills they would gain..." className="min-h-[120px]" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <Button type="submit" disabled={isSubmitting} className="w-full">
                        {isSubmitting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Send className="mr-2 h-4 w-4" />}
                        Submit Suggestion
                      </Button>
                    </form>
                  </Form>
                </CardContent>
              </Card>
            </div>
          </div>
      </main>
      <Footer />
    </div>
  );
}
