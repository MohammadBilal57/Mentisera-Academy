
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import type { Metadata } from 'next';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Users, Clock } from "lucide-react";

export const metadata: Metadata = {
  title: 'Community Forums | MENTISA Academy Pakistan',
  description: 'Connect with educators, share best practices, and get advice from the MENTISA community. Our forums are a space for professional growth and collaboration.',
};


export default function ForumsPage() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'page-hero');

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Forums' }]} />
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
                        Community Forums
                    </h1>
                     <p className="text-lg text-primary-foreground/90 md:text-xl">
                        Connect with other users, share best practices, and get advice from the community.
                    </p>
                </div>
            </div>
        </section>

        <section className="py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="mx-auto max-w-2xl">
                <Card className="text-center">
                    <CardHeader>
                        <div className="mx-auto bg-primary/10 p-4 rounded-full w-fit mb-4">
                            <Users className="h-12 w-12 text-primary"/>
                        </div>
                        <CardTitle className="text-3xl font-headline">Get Ready to Connect!</CardTitle>
                        <CardDescription className="text-lg text-muted-foreground">
                            Our community forums are under construction and will be launching soon.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <p>
                            We are creating a dedicated space for MENTISA Academy participants, alumni, and educators to connect, share ideas, and support one another. Get ready to join the conversation!
                        </p>
                        <div className="flex items-center justify-center gap-2 text-accent-foreground font-semibold text-lg">
                            <Clock className="h-6 w-6"/>
                            <p>Launching Soon</p>
                        </div>
                    </CardContent>
                </Card>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

    