
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Image from "next/image";
import Link from "next/link";

const partners = [
  { 
    id: "partner-eteacher",
    href: "https://www.eteacher.pk"
  },
  { 
    id: "partner-cyberworld",
    href: "https://www.ccwi.com.pk"
  },
  { 
    id: "partner-nitropdf",
    href: "https://www.gonitro.com"
  },
  { 
    id: "partner-jotform",
    href: "https://www.jotform.com"
  },
  {
    id: "partner-liberty",
    href: "https://www.liberty.edu"
  }
];

export function PartnersSection() {
  return (
    <section id="partners" className="py-12 md:py-24 lg:py-32 bg-card">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-5xl">Trusted by Leading Organizations</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              We collaborate with schools, higher education institutions, and businesses to foster growth and innovation.
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-6xl grid-cols-2 items-center justify-center gap-8 py-12 sm:grid-cols-3 md:grid-cols-5">
          {partners.map(partner => {
            const partnerImage = PlaceHolderImages.find(img => img.id === partner.id);
            if (!partnerImage) return null;
            return (
              <Link key={partner.id} href={partner.href} target="_blank" rel="noopener noreferrer" className="flex justify-center">
                <Image
                  src={partnerImage.imageUrl}
                  alt={partnerImage.description}
                  width={150}
                  height={75}
                  className="object-contain filter grayscale hover:grayscale-0 transition-all duration-300"
                  data-ai-hint={partnerImage.imageHint}
                />
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  );
}
