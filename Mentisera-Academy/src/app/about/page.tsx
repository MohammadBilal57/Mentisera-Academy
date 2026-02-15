
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Image from "next/image";
import { Eye, GraduationCap, CheckCircle, Briefcase, BarChart3, BrainCircuit, School } from "lucide-react";
import type { Metadata } from 'next';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import Script from "next/script";

export const metadata: Metadata = {
  title: "About Pakistan's #1 Online Academy | MENTISA",
  description: 'Discover MENTISA, Pakistan’s leading online academy. We are reshaping education through innovative teacher training, technology integration, and strategic institutional development.',
};

export default function AboutPage() {
  const missionVisionImage = PlaceHolderImages.find(img => img.id === 'mission-vision');
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-background');
  const founderImage = PlaceHolderImages.find(img => img.id === 'founder-portrait');
  const headOfAcademicsImage = PlaceHolderImages.find(img => img.id === 'head-of-academics');

  const aboutPageJsonLd = {
      "@context": "https://schema.org",
      "@type": "AboutPage",
      "name": "About MENTISA Academy",
      "description": "Discover MENTISA, Pakistan’s leading online academy. We are reshaping education through innovative teacher training, technology integration, and strategic institutional development.",
      "url": "https://mentisa.pk/about",
      "publisher": {
        "@type": "Organization",
        "name": "MENTISA Academy",
        "logo": {
          "@type": "ImageObject",
          "url": "https://mentisa.pk/icon-512x512.png"
        }
      }
    };

  const whatWeDo = [
    {
        icon: <School className="w-8 h-8 text-primary" />,
        title: "Teacher Training & Licensing",
        description: "Comprehensive programs to equip educators with pedagogical skills and prepare them for national and international teaching licenses."
    },
    {
        icon: <BarChart3 className="w-8 h-8 text-primary" />,
        title: "Institutional Development",
        description: "Strategic consulting and workshops to enhance organizational capacity, leadership, and operational excellence for educational institutions."
    },
    {
        icon: <BrainCircuit className="w-8 h-8 text-primary" />,
        title: "Technology & AI Integration",
        description: "Cutting-edge training on integrating EdTech and AI into the curriculum to create modern, effective, and engaging learning environments."
    },
    {
        icon: <Briefcase className="w-8 h-8 text-primary" />,
        title: "Corporate & SME Training",
        description: "Customized workforce development programs designed to boost productivity, leadership, and business acumen for companies of all sizes."
    }
];

const ourApproach = [
  {
    title: "Expert-Led Training",
    description: "Our courses are designed and delivered by industry veterans and seasoned educators with a deep understanding of the global and local landscape.",
  },
  {
    title: "Cutting-Edge Curriculum",
    description: "Stay ahead with our modern, relevant curriculum that integrates the latest pedagogical research and technological advancements.",
  },
  {
    title: "Tailored Solutions",
    description: "We partner with institutions to create customized programs that address specific challenges and drive tangible results.",
  },
   {
    title: "Commitment to Quality",
    description: "We utilize state-of-the-art Learning Management Systems and provide 24/7 support to ensure a seamless and high-quality learning experience.",
  },
]


  return (
    <div className="flex flex-col min-h-screen">
       <Script
        id="about-page-structured-data"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutPageJsonLd) }}
      />
      <Header />
       <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'About Us' }]} />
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
                About MENTISA Academy
              </h1>
              <p className="text-lg text-primary-foreground/90 md:text-xl">
                 We're Pakistan's #1 online academy, here to reshape education through innovative teacher training, technology integration, and strategic institutional development.
              </p>
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24">
          <div className="container mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold font-headline">Who We Are</h2>
                <p className="max-w-3xl mx-auto text-muted-foreground md:text-lg mt-2">We are driven by a clear mission and a bold vision for the future of education in Pakistan.</p>
              </div>
            <div className="grid md:grid-cols-2 gap-12 items-center">
                <div className="space-y-6">
                    <Card>
                        <CardHeader className="flex flex-row items-center gap-4">
                            <div className="bg-primary/10 p-3 rounded-full">
                                <GraduationCap className="w-6 h-6 text-primary" />
                            </div>
                            <CardTitle className="font-headline">
                                Our Mission
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-muted-foreground text-lg">
                                To empower educators, schools, and learners across Pakistan with the best training, tools, and support to build a future-ready generation.
                            </p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="flex flex-row items-center gap-4">
                             <div className="bg-primary/10 p-3 rounded-full">
                                <Eye className="w-6 h-6 text-primary" />
                            </div>
                            <CardTitle className="font-headline">
                                Our Vision
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-muted-foreground text-lg">
                            To be the leading force for educational change in Pakistan, making high-quality learning accessible to all through technology and innovation.
                            </p>
                        </CardContent>
                    </Card>
                </div>
                <div>
                {missionVisionImage && (
                    <Image
                    src={missionVisionImage.imageUrl}
                    alt={missionVisionImage.description}
                    width={600}
                    height={400}
                    className="rounded-lg shadow-lg"
                    data-ai-hint={missionVisionImage.imageHint}
                    />
                )}
                </div>
            </div>
          </div>
        </section>

        <section className="bg-card py-16 md:py-24">
           <div className="container mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold font-headline">What We Do</h2>
                <p className="max-w-3xl mx-auto text-muted-foreground md:text-lg mt-2">We offer a complete set of services designed to elevate every part of the educational world.</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
                {whatWeDo.map((service, index) => (
                   <Card key={index} className="text-center flex flex-col">
                     <CardHeader className="items-center">
                        <div className="bg-primary/10 p-4 rounded-full mb-4">
                          {service.icon}
                        </div>
                        <CardTitle className="font-headline text-xl">{service.title}</CardTitle>
                     </CardHeader>
                     <CardContent className="flex-grow">
                       <p className="text-muted-foreground">{service.description}</p>
                     </CardContent>
                   </Card>
                ))}
              </div>
           </div>
        </section>
        
        <section id="why-choose-us" className="py-12 md:py-24 lg:py-32 bg-background">
            <div className="container px-4 md:px-6">
                <div className="flex flex-col items-center justify-center space-y-4 text-center">
                <div className="space-y-2">
                    <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-5xl">
                    How We Do It: Our Approach
                    </h2>
                    <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                    Our method is built on expertise, quality, and partnership to ensure we deliver real results.
                    </p>
                </div>
                </div>
                <div className="mx-auto grid max-w-5xl items-start gap-8 mt-12 grid-cols-1 md:grid-cols-2">
                {ourApproach.map((feature, index) => (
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

        <section className="bg-card py-16 md:py-24">
           <div className="container mx-auto text-center">
              <h2 className="text-3xl font-bold font-headline mb-12">Meet Our Leadership</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                  <div className="flex flex-col items-center text-center">
                    <Avatar className="w-40 h-40 mb-4 border-4 border-primary">
                        {founderImage && <AvatarImage src={founderImage.imageUrl} alt={founderImage.description} data-ai-hint={founderImage.imageHint} />}
                        <AvatarFallback>SN</AvatarFallback>
                    </Avatar>
                    <h3 className="font-bold text-xl font-headline">Saba Noor</h3>
                    <p className="text-primary">Founder & CEO</p>
                    <p className="text-muted-foreground mt-2 max-w-sm">Saba is a visionary leader with over a decade of experience in educational technology and a passion for empowering Pakistani educators.</p>
                  </div>
                  <div className="flex flex-col items-center text-center">
                    <Avatar className="w-40 h-40 mb-4 border-4 border-primary">
                        {headOfAcademicsImage && <AvatarImage src={headOfAcademicsImage.imageUrl} alt={headOfAcademicsImage.description} data-ai-hint={headOfAcademicsImage.imageHint} />}
                        <AvatarFallback>SHS</AvatarFallback>
                    </Avatar>
                    <h3 className="font-bold text-xl font-headline">Shahid Hussain Soomro</h3>
                    <p className="text-primary">Head of Academics, Trainings, and Operations</p>
                     <p className="text-muted-foreground mt-2 max-w-sm">Shahid leads our academic strategy, ensuring our training programs are innovative, effective, and aligned with global best practices.</p>
                  </div>
              </div>
           </div>
        </section>

      </main>
      <Footer />
    </div>
  );
}

    