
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
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Breadcrumbs } from "@/components/breadcrumbs";

const formSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  email: z.string().email({ message: "Please enter a valid email." }),
  organization: z.string().min(2, { message: "Organization name is required." }),
  requestType: z.enum(["training", "workshop"], { required_error: "You need to select a request type."}),
  topic: z.string().min(5, { message: "Topic must be at least 5 characters." }),
  participants: z.string().min(1, { message: "Please estimate the number of participants."}),
  message: z.string().optional(),
});

export default function RequestTrainingPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();
  const heroImage = PlaceHolderImages.find(img => img.id === 'page-hero');


  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      organization: "",
      topic: "",
      participants: "1-10",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true);
    // Simulate a network request
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    console.log("Training Request submitted (no backend):", values);

    toast({
      title: "Request Sent!",
      description: "Thank you for your training request. We will review it and get back to you shortly.",
    });
    form.reset();
    setIsSubmitting(false);
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Request Training' }]} />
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
                        Organizational Training Request
                    </h1>
                     <p className="text-lg text-primary-foreground/90 md:text-xl">
                        Let us design a custom training program to meet your team's specific needs and goals.
                    </p>
                </div>
            </div>
        </section>
        <div className="container px-4 md:px-6 py-12 md:py-24 lg:py-32">
            <div className="mx-auto max-w-2xl">
              <Card>
                <CardHeader className="text-center">
                  <CardTitle className="text-3xl font-bold font-headline">Request a Custom Training</CardTitle>
                  <CardDescription className="text-muted-foreground md:text-xl/relaxed">
                    Partner with us to upskill your team. Please provide details below so we can tailor the perfect program for you.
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
                                <Input placeholder="e.g., Ali Khan" {...field} />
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
                              <FormLabel>Work Email</FormLabel>
                              <FormControl>
                                <Input placeholder="your.email@company.com" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>
                      <FormField
                          control={form.control}
                          name="organization"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Organization / Institution Name</FormLabel>
                              <FormControl>
                                <Input placeholder="e.g., Premier University" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                       <FormField
                        control={form.control}
                        name="requestType"
                        render={({ field }) => (
                          <FormItem className="space-y-3">
                            <FormLabel>What type of program are you interested in?</FormLabel>
                            <FormControl>
                              <RadioGroup
                                onValueChange={field.onChange}
                                defaultValue={field.value}
                                className="flex flex-col sm:flex-row sm:space-y-0 sm:gap-4"
                              >
                                <FormItem className="flex items-center space-x-3 space-y-0">
                                  <FormControl>
                                    <RadioGroupItem value="training" />
                                  </FormControl>
                                  <FormLabel className="font-normal">
                                    Multi-Session Training Program
                                  </FormLabel>
                                </FormItem>
                                <FormItem className="flex items-center space-x-3 space-y-0">
                                  <FormControl>
                                    <RadioGroupItem value="workshop" />
                                  </FormControl>
                                  <FormLabel className="font-normal">
                                    Single/Multi-Day Workshop
                                  </FormLabel>
                                </FormItem>
                              </RadioGroup>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="topic"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Requested Topic or Skill Area</FormLabel>
                            <FormControl>
                              <Input placeholder="e.g., 'Leadership Skills for New Managers'" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                       <FormField
                          control={form.control}
                          name="participants"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Estimated Number of Participants</FormLabel>
                              <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                  <SelectTrigger>
                                    <SelectValue placeholder="Select a range" />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  <SelectItem value="1-10">1-10 participants</SelectItem>
                                  <SelectItem value="11-25">11-25 participants</SelectItem>
                                  <SelectItem value="26-50">26-50 participants</SelectItem>
                                  <SelectItem value="51-100">51-100 participants</SelectItem>
                                  <SelectItem value="100+">100+ participants</SelectItem>
                                </SelectContent>
                              </Select>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      <FormField
                        control={form.control}
                        name="message"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Additional Details (Optional)</FormLabel>
                            <FormControl>
                              <Textarea placeholder="Please tell us more about your goals, desired outcomes, preferred dates, and any other relevant information." className="min-h-[120px]" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <Button type="submit" disabled={isSubmitting} className="w-full">
                        {isSubmitting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Send className="mr-2 h-4 w-4" />}
                        Submit Training Request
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
    
