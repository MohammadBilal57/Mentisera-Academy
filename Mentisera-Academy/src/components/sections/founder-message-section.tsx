
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Quote } from "lucide-react";

export function FounderMessageSection() {
  const founderImage = PlaceHolderImages.find(img => img.id === 'founder-portrait');

  return (
    <section id="founder-message" className="py-12 md:py-24 lg:py-32 bg-card">
      <div className="container px-4 md:px-6">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16 items-center">
          <div className="flex items-center justify-center">
            {founderImage && (
              <Image
                src={founderImage.imageUrl}
                alt={founderImage.description}
                width={450}
                height={450}
                className="rounded-full object-cover shadow-2xl w-[300px] h-[300px] md:w-[400px] md:h-[400px]"
                data-ai-hint={founderImage.imageHint}
              />
            )}
          </div>
          <div className="flex flex-col justify-center space-y-4">
             <Quote className="w-12 h-12 text-primary" />
            <div className="space-y-4">
              <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-4xl">
                A Message from Our Founder
              </h2>
              <blockquote className="max-w-[600px] text-muted-foreground text-lg/relaxed italic border-l-4 border-primary pl-4">
                 "Our mission is to empower every teacher with the skills and confidence to inspire future generations. By investing in our educators, we are not just improving classrooms—we are building a stronger, more innovative Pakistan."
              </blockquote>
               <div>
                <p className="font-bold text-lg font-headline">Saba Noor</p>
                <p className="text-primary font-medium">Founder & CEO, MENTISA Academy</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
