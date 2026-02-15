
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import type { Metadata } from 'next';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { ArrowRight, Map } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";

export const metadata: Metadata = {
  title: 'Teaching License Policies in Pakistan | MENTISA Academy',
  description: 'Explore the official teaching license policies for Sindh, Punjab, KP, Balochistan, and Federal regions in Pakistan. Stay updated on all requirements and procedures.',
};

const policyPages = [
    {
        name: "Sindh",
        href: "/policies/sindh",
        description: "Official Teaching License Policy for Sindh, 2023."
    },
    {
        name: "Punjab",
        href: "/policies/punjab",
        description: "Details on the upcoming teaching license policy for Punjab."
    },
    {
        name: "KP",
        href: "/policies/kp",
        description: "Information regarding the teaching license framework in Khyber Pakhtunkhwa."
    },
    {
        name: "Balochistan",
        href: "/policies/balochistan",
        description: "Updates on the development of the teaching license policy in Balochistan."
    },
    {
        name: "Federal",
        href: "/policies/federal",
        description: "Policy details for teaching licenses in the Islamabad Capital Territory."
    }
]

export default function PoliciesPage() {
    const heroImage = PlaceHolderImages.find(img => img.id === 'page-hero');
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Policies' }]} />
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
                        Teaching License Policies in Pakistan
                    </h1>
                     <p className="text-lg text-primary-foreground/90 md:text-xl">
                        A comprehensive resource for understanding the official teaching license requirements across Pakistan.
                    </p>
                </div>
            </div>
        </section>

        <section id="policies-grid" className="py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
             <div className="mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl">
                {policyPages.map((policy) => (
                  <Link key={policy.href} href={policy.href} className="group">
                    <Card className="flex flex-col h-full hover:shadow-xl transition-all duration-300 group-hover:border-primary overflow-hidden rounded-lg">
                       <CardHeader className="items-center text-center p-6">
                        <div className="bg-primary/10 p-4 rounded-full mb-4">
                          <Map className="w-8 h-8 text-primary" />
                        </div>
                        <CardTitle className="font-headline text-xl leading-tight">{policy.name} License Policy</CardTitle>
                      </CardHeader>
                      <CardContent className="p-6 pt-0 flex flex-col flex-grow text-center">
                        <p className="text-muted-foreground flex-grow">{policy.description}</p>
                        <div className="mt-4 flex items-center justify-center text-primary font-semibold">
                            View Policy <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                          </div>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

    