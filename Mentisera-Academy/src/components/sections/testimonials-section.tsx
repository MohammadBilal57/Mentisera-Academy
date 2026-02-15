
import { Card, CardContent } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const testimonials = [
  {
    name: "Dr. Evelyn Reed",
    role: "University Professor",
    testimonial: "MENTISA Academy's training has been transformative for our faculty. The instructional design course was particularly insightful and has elevated our online curriculum.",
    avatarId: "testimonial-1"
  },
  {
    name: "Mark Chen",
    role: "K-12 Teacher",
    testimonial: "The workshops on education technology provided me with practical tools that I could immediately implement in my classroom. My students are more engaged than ever!",
    avatarId: "testimonial-2"
  },
  {
    name: "Aisha Khan",
    role: "SME Training Manager",
    testimonial: "Partnering with MENTISA for our capacity development has been a game-changer. Their tailored approach addressed our unique needs and delivered measurable results.",
    avatarId: "testimonial-3"
  },
];

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-12 md:py-24 lg:py-32 bg-card">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-5xl">What Our Participants Say</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Hear directly from educators and leaders who have benefited from our programs.
            </p>
          </div>
        </div>
        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full max-w-4xl mx-auto mt-12"
        >
          <CarouselContent>
            {testimonials.map((item, index) => {
              const avatar = PlaceHolderImages.find(img => img.id === item.avatarId);
              return (
                <CarouselItem key={index} className="md:basis-1/2">
                  <div className="p-1 h-full">
                    <Card className="flex flex-col h-full">
                      <CardContent className="flex flex-col flex-grow items-center justify-center p-8 text-center space-y-4">
                        <blockquote className="text-muted-foreground italic flex-grow flex items-center justify-center">&quot;{item.testimonial}&quot;</blockquote>
                        <div className="flex items-center gap-4 pt-4">
                          <Avatar>
                            {avatar && <AvatarImage src={avatar.imageUrl} alt={item.name} data-ai-hint={avatar.imageHint} />}
                            <AvatarFallback>{item.name.charAt(0)}</AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-semibold font-headline">{item.name}</p>
                            <p className="text-sm text-muted-foreground">{item.role}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </CarouselItem>
              );
            })}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
    </section>
  );
}
