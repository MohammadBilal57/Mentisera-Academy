
import { CheckCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";

const features = [
  {
    title: "Pioneers in Teacher License Training",
    description: "As Pakistan's pioneering institute for teacher license preparation, we offer an unparalleled advantage with proven strategies and a high success rate.",
  },
  {
    title: "Expert-Led, Globally Aligned Curriculum",
    description: "Our courses are designed by industry veterans and aligned with international standards, integrating the latest in pedagogical research and technology.",
  },
  {
    title: "Comprehensive Institutional Solutions",
    description: "We go beyond individual training, partnering with institutions to provide tailored capacity development and strategic consulting for lasting organizational success.",
  },
  {
    title: "Commitment to Quality and Support",
    description: "With a state-of-the-art Learning Management System (LMS) and 24/7 support, we provide a seamless, high-quality learning experience for all participants.",
  },
]

export function WhyChooseUsSection() {
  return (
    <section id="why-choose-us" className="py-12 md:py-24 lg:py-32 bg-background">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
             <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">Why MENTISA</div>
            <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-5xl">
              Achieve Educational Excellence with a Trusted Partner
            </h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Discover the advantages of partnering with the nation's most trusted EdTech training provider for comprehensive growth, innovation, and certification success.
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-5xl items-start gap-8 mt-12 grid-cols-1 md:grid-cols-2">
          {features.map((feature, index) => (
            <Card key={index}>
              <CardHeader className="flex flex-row items-center gap-4">
                <div className="bg-primary/10 p-3 rounded-full">
                  <CheckCircle className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="font-headline text-lg">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
