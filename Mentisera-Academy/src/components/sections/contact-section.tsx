"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Loader2, Send, Mail, Phone, MapPin, MessageSquare } from "lucide-react";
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
import api from "@/lib/api";

const formSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  email: z.string().email({ message: "Please enter a valid email." }),
  message: z.string().min(10, { message: "Message must be at least 10 characters." }),
});

export function ContactSection() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const form = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  async function onSubmit(values: any) {
    setIsSubmitting(true);
    try {
      const response = await api.post('/contact/submit', values);

      toast({
        title: "Message Sent!",
        description: response.data?.message || "Thank you for reaching out. We'll get back to you soon.",
      });
      form.reset();
    } catch (error: any) {
      console.error("Contact form error:", error);
      toast({
        variant: "destructive",
        title: "Error Sending Message",
        description: error.response?.data?.message || "There was a problem sending your message. Please try again later.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section id="contact" className="py-12 md:py-24 lg:py-32 bg-background">
      <div className="container px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-5xl">Get in Touch</h2>
          <p className="max-w-2xl mx-auto text-muted-foreground md:text-xl/relaxed">
            Have a question or want to partner with us? We'd love to hear from you. Send us a message or reach out through the contact details below.
          </p>
        </div>
        <div className="mx-auto max-w-5xl grid md:grid-cols-2 gap-12">
          <div className="flex flex-col justify-center space-y-6 bg-card p-8 rounded-lg">
            <div className="space-y-4">
              <h3 className="text-2xl font-bold font-headline">Contact Information</h3>
              <address className="not-italic space-y-4 text-muted-foreground">
                <p className="flex items-start">
                  <MapPin className="h-5 w-5 mr-3 mt-1 text-primary shrink-0" />
                  <span>Ghauri Town 5-B, Street 11, Islamabad, Pakistan</span>
                </p>
                <p>
                  <a href="mailto:hello@mentisa.pk" className="flex items-center hover:text-primary transition-colors">
                    <Mail className="h-5 w-5 mr-3 text-primary" />
                    hello@mentisa.pk
                  </a>
                </p>
                <p>
                  <a href="https://wa.me/923348880859" target="_blank" rel="noreferrer" className="flex items-center hover:text-primary transition-colors">
                    <Phone className="h-5 w-5 mr-3 text-primary" />
                    +92 334 8880859
                  </a>
                </p>
              </address>
            </div>
          </div>
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl font-bold font-headline flex items-center gap-2">
                <MessageSquare className="h-7 w-7 text-primary" />
                Send a Message
              </CardTitle>
              <CardDescription className="text-muted-foreground">
                We'll get back to you as soon as possible.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Name</FormLabel>
                          <FormControl>
                            <Input placeholder="Your Name" {...field} />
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
                          <FormLabel>Email</FormLabel>
                          <FormControl>
                            <Input placeholder="your@email.com" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Message</FormLabel>
                        <FormControl>
                          <Textarea placeholder="Tell us how we can help..." className="min-h-[120px]" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button type="submit" disabled={isSubmitting} className="w-full">
                    {isSubmitting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Send className="mr-2 h-4 w-4" />}
                    Send Message
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
