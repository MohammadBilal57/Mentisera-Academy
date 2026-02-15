
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Image from "next/image";
import type { Metadata } from 'next';
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { CheckCircle, Eye, Rocket, Users, Globe, Target, Building, Heart, Laptop } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Breadcrumbs } from "@/components/breadcrumbs";

export const metadata: Metadata = {
  title: 'MENTISA Foundation Pakistan | Digital Inclusion Roadmap 2025–2030',
  description: 'MENTISA Foundation’s CSR initiative to digitally upskill 100,000 Pakistani educators by 2030, focusing on women, rural teachers, and SDG alignment.',
};

const missionPoints = [
    { icon: <Rocket className="h-8 w-8 text-primary" />, text: "Digitally upskill 100,000 educators across Pakistan by 2030." },
    { icon: <Users className="h-8 w-8 text-primary" />, text: "Empower women educators to actively participate in digital education leadership." },
    { icon: <Globe className="h-8 w-8 text-primary" />, text: "Build a sustainable digital learning ecosystem in alignment with UN Sustainable Development Goals (SDGs 4, 5, 8, 9, and 17)." },
    { icon: <Heart className="h-8 w-8 text-primary" />, text: "Foster global collaboration by aligning with the mission of ICANN and the Internet Society (ISOC) to promote an open, secure, and inclusive internet for all learners." },
];

const sdgPoints = [
    { title: "SDG 4: Quality Education", description: "Ensuring inclusive and equitable education and promoting lifelong learning." },
    { title: "SDG 5: Gender Equality", description: "Empowering women through digital education." },
    { title: "SDG 8: Decent Work and Economic Growth", description: "Creating opportunities through digital skill advancement." },
    { title: "SDG 9: Industry, Innovation, and Infrastructure", description: "Strengthening Pakistan’s digital education infrastructure." },
    { title: "SDG 17: Partnerships for the Goals", description: "Building collaborations with global education, tech, and governance organizations." },
];

const implementationFramework = [
    { aspect: "Delivery Mode", detail: "100% Online via MENTISA Learning Cloud" },
    { aspect: "Timeline", detail: "2025–2030" },
    { aspect: "Target", detail: "100,000 educators (50% women participation goal)" },
    { aspect: "Coverage", detail: "Nationwide (urban & rural inclusion)" },
    { aspect: "Collaborations", detail: "National education boards, INGOs, universities, and digital policy institutions" },
    { aspect: "Outcomes", detail: "Certified digital educators, improved digital literacy index, strengthened online education infrastructure" },
];


export default function FoundationPage() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-background');

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Foundation' }]} />
      <main className="flex-1">
        <section className="relative w-full h-[50vh] min-h-[400px] flex items-center justify-center text-center text-white">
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
            <div className="max-w-4xl mx-auto space-y-4">
               <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm font-semibold text-secondary-foreground mb-4">
                MENTISA Foundation Pakistan
              </div>
              <h1 className="text-3xl font-headline font-bold tracking-tight sm:text-4xl md:text-5xl">
                National Educators Empowerment & Digital Inclusion Roadmap (2025–2030)
              </h1>
              <p className="text-lg text-primary-foreground/90 md:text-xl">
                 A transformative Corporate Social Responsibility (CSR) initiative to strengthen Pakistan’s educational ecosystem and bridge the digital divide through inclusive capacity building.
              </p>
            </div>
          </div>
        </section>

        <section id="overview" className="py-12 md:py-24 bg-background">
            <div className="container px-4 md:px-6">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <div className="space-y-4">
                        <h2 className="text-3xl font-bold font-headline">Overview</h2>
                        <p className="text-muted-foreground md:text-lg">
                           As the non-profit arm of MENTISA Enterprises, the MENTISA Foundation is proud to introduce our national Educators Empowerment and Digital Inclusion Roadmap for 2025–2030.
                        </p>
                         <p className="text-muted-foreground md:text-lg">
                            Through this roadmap, we have set an ambitious goal: to train, mentor, and digitally empower 100,000 educators across Pakistan by 2030, with a special focus on including women, rural teachers, and professionals just starting their careers.
                        </p>
                         <p className="text-muted-foreground md:text-lg">
                            This initiative will be delivered entirely online, making it accessible, scalable, and inclusive for educators in every province. MENTISA will serve as the dedicated training and technology partner, providing a robust digital learning infrastructure, adaptive content, and AI-powered mentorship to teachers nationwide.
                        </p>
                    </div>
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-4 text-2xl font-headline">
                                <Eye className="h-8 w-8 text-primary" />
                                Vision
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-2 text-muted-foreground text-lg">
                           <p>To empower a generation of Pakistani educators with digital fluency, pedagogical innovation, and leadership capacity — creating a resilient education system aligned with **global standards of inclusivity, innovation, and sustainability**.</p>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </section>

        <section id="mission" className="py-12 md:py-24 bg-card">
            <div className="container px-4 md:px-6">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold font-headline">Our Mission</h2>
                </div>
                <div className="mx-auto grid max-w-5xl items-start gap-8 grid-cols-1 md:grid-cols-2">
                    {missionPoints.map((point, index) => (
                         <Card key={index}>
                            <CardContent className="p-6 flex items-center gap-6">
                                <div className="bg-primary/10 p-4 rounded-full">
                                    {point.icon}
                                </div>
                                <p className="text-muted-foreground font-medium">{point.text}</p>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
        
        <section id="core-programs" className="py-12 md:py-24 bg-background">
            <div className="container px-4 md:px-6">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold font-headline">Core Programs under the CSR Roadmap</h2>
                </div>
                 <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
                    <Card className="flex flex-col">
                        <CardHeader>
                            <CardTitle className="font-headline text-2xl">MENTISA Digital Educators Fellowship (MDEF)</CardTitle>
                            <CardDescription>A 6-month online capacity-building program for school, college, and university teachers.</CardDescription>
                        </CardHeader>
                        <CardContent className="flex-grow">
                             <h3 className="font-semibold mb-2">Focus Areas:</h3>
                            <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                                <li>Digital teaching skills</li>
                                <li>AI integration in education</li>
                                <li>Classroom innovation and learning design</li>
                                <li>Cyber safety and data ethics</li>
                                <li>Internet governance and policy awareness</li>
                            </ul>
                            <p className="mt-4 text-sm text-muted-foreground italic">This fellowship equips educators with globally competitive skills while promoting responsible internet use, in harmony with ISOC’s mission.</p>
                        </CardContent>
                    </Card>
                     <Card className="flex flex-col">
                        <CardHeader>
                            <CardTitle className="font-headline text-2xl">MENTISA Women in Digital Education Program (MWDEP)</CardTitle>
                            <CardDescription>A specialized initiative under our gender equity agenda to train female educators, trainers, and entrepreneurs.</CardDescription>
                        </CardHeader>
                        <CardContent className="flex-grow">
                             <h3 className="font-semibold mb-2">Focus Areas:</h3>
                            <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                                <li>E-learning and virtual classroom management</li>
                                <li>Content creation and digital pedagogy</li>
                                <li>Women’s leadership in technology and education</li>
                            </ul>
                            <p className="mt-4 text-sm text-muted-foreground italic">This aligns with SDG 5 (Gender Equality) and ICANN’s commitment to promoting women’s participation and leadership in digital innovation.</p>
                        </CardContent>
                    </Card>
                 </div>
            </div>
        </section>

        <section id="alignment" className="py-12 md:py-24 bg-card">
            <div className="container px-4 md:px-6">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold font-headline">Strategic Alignment</h2>
                </div>
                 <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-4 font-headline text-2xl">
                                <Globe className="h-8 w-8 text-primary" />
                                Alignment with ICANN & ISOC
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div>
                                <h3 className="font-bold">ICANN (Internet Corporation for Assigned Names and Numbers):</h3>
                                <p className="text-muted-foreground">Our training promotes awareness about digital identity, safe digital presence, and the global internet ecosystem, ensuring teachers can integrate internet governance knowledge into classroom learning.</p>
                            </div>
                             <div>
                                <h3 className="font-bold">ISOC (Internet Society):</h3>
                                <p className="text-muted-foreground">By training educators in responsible and secure digital communication, we promote ISOC’s vision of an open and globally connected internet, advancing digital inclusion across Pakistan.</p>
                            </div>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader>
                             <CardTitle className="flex items-center gap-4 font-headline text-2xl">
                                <Target className="h-8 w-8 text-primary" />
                                Alignment with UN SDGs
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-2">
                             {sdgPoints.map((point, index) => (
                                <div key={index}>
                                    <h3 className="font-bold">{point.title}</h3>
                                    <p className="text-muted-foreground text-sm">{point.description}</p>
                                </div>
                            ))}
                        </CardContent>
                    </Card>
                 </div>
            </div>
        </section>

        <section id="implementation" className="py-12 md:py-24 bg-background">
            <div className="container px-4 md:px-6">
                 <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold font-headline">Implementation Framework</h2>
                </div>
                <Card className="max-w-4xl mx-auto">
                    <Table>
                        <TableBody>
                            {implementationFramework.map((item, index) => (
                                <TableRow key={index}>
                                    <TableHead className="font-bold">{item.aspect}</TableHead>
                                    <TableCell>{item.detail}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </Card>
            </div>
        </section>

        <section id="impact-goals" className="py-12 md:py-24 bg-card">
            <div className="container px-4 md:px-6">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold font-headline">Impact Goals by 2030</h2>
                </div>
                 <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
                    <div className="flex flex-col items-center p-4">
                        <div className="bg-primary/10 p-4 rounded-full mb-4">
                           <Users className="h-10 w-10 text-primary" />
                        </div>
                        <p className="font-semibold text-muted-foreground">Build a national pool of digitally certified educators.</p>
                    </div>
                     <div className="flex flex-col items-center p-4">
                         <div className="bg-primary/10 p-4 rounded-full mb-4">
                            <Laptop className="h-10 w-10 text-primary" />
                        </div>
                        <p className="font-semibold text-muted-foreground">Create a self-sustaining digital ecosystem for continuous teacher development.</p>
                    </div>
                     <div className="flex flex-col items-center p-4">
                         <div className="bg-primary/10 p-4 rounded-full mb-4">
                            <Globe className="h-10 w-10 text-primary" />
                        </div>
                        <p className="font-semibold text-muted-foreground">Strengthen global partnerships with organizations like ICANN, ISOC, UNESCO, and UNDP.</p>
                    </div>
                     <div className="flex flex-col items-center p-4">
                        <div className="bg-primary/10 p-4 rounded-full mb-4">
                            <Building className="h-10 w-10 text-primary" />
                        </div>
                        <p className="font-semibold text-muted-foreground">Contribute to Pakistan’s Vision 2030 and the Digital Pakistan Policy.</p>
                    </div>
                 </div>
            </div>
        </section>

        <section id="join-us" className="py-16 md:py-32 bg-primary text-primary-foreground">
            <div className="container text-center">
                <h2 className="text-3xl font-bold font-headline">Join the Movement</h2>
                <p className="max-w-2xl mx-auto mt-4 mb-8 text-lg">MENTISA Foundation invites partners, donors, INGOs, and education policymakers to collaborate in this transformative mission. Together, we can redefine education, empower educators, and ensure no teacher is left behind in the digital revolution.</p>
                <Button asChild variant="secondary" size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
                    <a href="mailto:foundation@mentisa.pk">Collaborate With Us</a>
                </Button>
                 <p className="mt-8 font-bold text-lg font-headline">MENTISA Foundation Pakistan</p>
                 <p className="italic">Empowering Minds. Enabling Futures.</p>
            </div>
        </section>

      </main>
      <Footer />
    </div>
  );
}

    