
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import type { Metadata } from 'next';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BadgeCheck, Globe, Building, Award } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";

export const metadata: Metadata = {
  title: 'Accreditation & Recognition | MENTISA Academy',
  description: 'Learn about MENTISA Academy\'s accreditation and commitment to upholding the highest standards of educational quality in Pakistan and globally.',
};

const accreditations = [
    {
        icon: <Building className="h-8 w-8 text-primary" />,
        title: "National Recognition",
        body: "MENTISA is a legally registered entity with the SECP and FBR in Pakistan. Our programs are developed in alignment with the guidelines set by national bodies like the Higher Education Commission (HEC) and the National Accreditation Council for Teacher Education (NACTE) to ensure they meet rigorous local standards."
    },
    {
        icon: <Globe className="h-8 w-8 text-primary" />,
        title: "Global Standards",
        body: "Our curriculum integrates international best practices and frameworks to provide our participants with a globally competitive education. We align our training with international standards to ensure the skills learned are relevant and applicable worldwide."
    },
    {
        icon: <Award className="h-8 w-8 text-primary" />,
        title: "Continuous Quality Improvement",
        body: "We are committed to a process of continuous quality improvement. Our programs undergo regular review and are updated based on feedback, industry trends, and the latest pedagogical research to ensure we deliver the highest quality training."
    }
];


export default function AccreditationPage() {
    const heroImage = PlaceHolderImages.find(img => img.id === 'page-hero');
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Accreditation' }]} />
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
                        Accreditation and Recognition
                    </h1>
                     <p className="text-lg text-primary-foreground/90 md:text-xl">
                        Our Commitment to Educational Excellence and Quality Assurance
                    </p>
                </div>
            </div>
        </section>

        <section className="py-12 md:py-24 lg:py-32">
            <div className="container px-4 md:px-6">
                 <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold font-headline">Upholding the Highest Standards</h2>
                    <p className="max-w-3xl mx-auto text-muted-foreground md:text-lg mt-2">
                       At MENTISA Academy, we are deeply committed to providing high-quality education and training that is both nationally relevant and globally recognized. Our legal and professional standing is the bedrock of our promise to deliver excellence.
                    </p>
                </div>
                <div className="mx-auto grid max-w-5xl items-start gap-8 grid-cols-1 md:grid-cols-2">
                    <Card className="md:col-span-2">
                        <CardHeader className="flex flex-row items-center gap-4">
                             <div className="bg-primary/10 p-3 rounded-full">
                                <BadgeCheck className="h-8 w-8 text-primary" />
                            </div>
                            <CardTitle className="font-headline text-2xl">Our Core Commitment</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-muted-foreground text-lg">
                                While MENTISA is not a degree-awarding institution itself, we are a fully registered corporate entity authorized to provide consultancy and training services. Our primary focus is on preparing educators and professionals for official certifications and licenses offered by government and accredited bodies. We ensure all our programs are rigorously designed to align with and exceed the standards set by these authorities.
                            </p>
                        </CardContent>
                    </Card>
                </div>
                <div className="mx-auto grid max-w-5xl items-start gap-8 mt-12 grid-cols-1">
                    {accreditations.map((item, index) => (
                        <Card key={index}>
                            <CardHeader className="flex flex-row items-center gap-4">
                                <div className="bg-primary/10 p-3 rounded-full">
                                {item.icon}
                                </div>
                                <CardTitle className="font-headline text-xl">{item.title}</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-muted-foreground">
                                {item.body}
                                </p>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

    