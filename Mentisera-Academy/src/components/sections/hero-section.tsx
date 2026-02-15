
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Image from 'next/image';
import Link from 'next/link';

export function HeroSection() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-background');

  return (
    <section className="relative w-full h-[70vh] min-h-[500px] flex items-center justify-center text-center text-white">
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
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent" />
      <div className="relative z-10 container px-4 md:px-6">
        <div className="max-w-4xl mx-auto space-y-6">
          <h1 className="text-4xl font-headline font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
            Join Pakistan's #1 Online Academy for Educators
          </h1>
          <p className="text-lg text-primary-foreground/90 md:text-xl max-w-3xl mx-auto">
             As Pakistan’s pioneering institute for teacher license preparation and professional development, we help educators like you pass exams, master new skills, and build successful careers with our proven online courses.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg">
              <Link href="/courses">Explore License Programs</Link>
            </Button>
            <Button asChild size="lg" variant="secondary">
               <Link href="/contact">Get in Touch</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
