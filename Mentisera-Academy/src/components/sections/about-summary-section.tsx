
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export function AboutSummarySection() {
  const aboutImage = PlaceHolderImages.find(img => img.id === 'about-summary');

  return (
    <section id="about" className="py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="flex flex-col justify-center space-y-4">
            <div className="space-y-2">
              <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">About Us</div>
              <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-5xl">
                Empowering Pakistan’s Educators, Building a Brighter Future
              </h2>
              <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                At MENTISA, we are transforming Pakistan’s educational landscape by preparing teachers for their official licensing exams and guiding schools toward sustainable growth. Our mission is to build a nation of empowered educators who inspire the next generation.
              </p>
            </div>
            <div className="flex flex-col gap-2 min-[400px]:flex-row">
              <Button asChild size="lg">
                <Link href="/about">Learn More About Our Mission</Link>
              </Button>
            </div>
          </div>
          <div className="relative flex items-center justify-center min-h-[300px] md:min-h-[400px] lg:min-h-[500px]">
            {aboutImage && (
              <Image
                src={aboutImage.imageUrl}
                alt={aboutImage.description}
                fill
                className="rounded-xl object-cover shadow-2xl"
                data-ai-hint={aboutImage.imageHint}
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
