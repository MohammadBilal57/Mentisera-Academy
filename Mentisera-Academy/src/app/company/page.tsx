
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import type { Metadata } from 'next';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { CheckCircle, Briefcase, School, Globe, Shield } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";

export const metadata: Metadata = {
  title: 'Company Profile | MENTISA Legal Status & Services',
  description: 'Learn about MENTISA, a legally registered entity in Pakistan specializing in corporate consultancy and educational services under the Companies Act, 2017.',
};

const consultancyServices = [
    { 
        title: "Strategic Planning", 
        points: [
            "Business Consulting: Helping businesses and organizations with long-term strategy development, market entry, and growth strategies.",
            "Government Projects: Advising government entities on policy formation, development programs, and social initiatives."
        ] 
    },
    { 
        title: "Project Management", 
        points: [
            "Project Oversight: Offer project management services for both public and private sector projects, ensuring efficient resource allocation, cost management, and on-time project delivery.",
            "Event Management: Specialized consultancy for organizing large-scale events, conferences, or workshops.",
            "Development Programs: Provide consultancy to organizations and government bodies on development programs and their implementation."
        ] 
    },
    { 
        title: "Institutional Development", 
        points: [
            "Organizational Development: Help institutions (NGOs, government bodies, etc.) develop their organizational structure, governance models, and operational processes.",
            "Capacity Building: Offer training programs for professionals and institutions to enhance their operational capacity, leadership, and skills development."
        ] 
    },
    { 
        title: "Capacity Building", 
        points: [
            "Training Programs: Design and execute training programs for organizations (e.g., corporate training, government bodies, educational institutions).",
            "Professional Development: Provide development programs that focus on leadership, technical skills, project management, and more."
        ] 
    },
    {
        title: "Other Ancillary Services",
        points: [
            "Market Research: Conduct market research to guide organizations in making informed business decisions.",
            "Feasibility Studies: Provide feasibility studies for new projects or business ventures.",
            "Social Impact Projects: Consult on projects aimed at social good, including health, education, and poverty alleviation initiatives."
        ]
    }
];

const educationalServices = [
    {
        title: "Establishing Educational Institutions",
        points: [
            "K-12 Schools: Establish schools (primary, secondary) offering modern education in arts, sciences, and technical subjects.",
            "Higher Education Institutions: Establish colleges offering courses in arts, sciences, business administration, and IT.",
            "Vocational Training Centers: Start vocational institutes that offer technical training programs and skill development courses in various sectors."
        ]
    },
    {
        title: "Specialized Educational Institutes",
        points: [
            "IT Institutes: Set up institutions offering degrees, diplomas, and certifications in Information Technology and computer science.",
            "Business Schools: Establish business management institutions that offer degrees in business administration, finance, and marketing.",
            "Technical Training Centers: Focus on specialized training in engineering, healthcare, and trade skills.",
            "International Collaborations: Partner with international universities or institutions to offer globally recognized programs."
        ]
    },
    {
        title: "Online Education (E-Learning)",
        points: [
            "Online Courses & Degree Programs: Develop and offer online courses, certifications, diplomas, or even degree programs in various subjects.",
            "Learning Management Systems (LMS): Build or invest in digital platforms that provide a Learning Management System for delivering educational content."
        ]
    },
    {
        title: "Recruitment and Staffing",
        points: [
            "Teacher Recruitment: Help educational institutions hire qualified staff such as professors, lecturers, teachers, and administrators.",
            "Professional Development: Create training programs for teachers, administrators, and staff to improve their educational skills."
        ]
    },
    {
        title: "Student Support Services",
        points: [
            "Admission Consultancy: Offer services to help students choose the right educational path, whether domestic or abroad.",
            "Study Abroad Programs: Help students apply for international universities by offering guidance on applications, visas, and scholarships.",
            "Tutoring Services: Offer supplementary tutoring services to students in various subjects."
        ]
    },
    {
        title: "Educational Publishing",
        points: [
            "Curriculum Design and Publishing: Develop and publish textbooks, online study materials, and courses tailored to educational needs.",
            "Content Development: Create educational content for both traditional and online classrooms, including textbooks, e-books, and online course modules."
        ]
    }
];


export default function CompanyPage() {
    const heroImage = PlaceHolderImages.find(img => img.id === 'page-hero');
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Company Profile' }]} />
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
                        Company Profile
                    </h1>
                     <p className="text-lg text-primary-foreground/90 md:text-xl">
                        Our Legal Standing and Scope of Business
                    </p>
                </div>
            </div>
        </section>
        <div className="container py-12 md:py-24 lg:py-32">
            <div className="mx-auto max-w-4xl space-y-12">
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-4 text-3xl font-headline">
                             <Shield className="h-8 w-8 text-primary" />
                            Our Legal Status
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4 text-muted-foreground text-lg">
                        <p>
                           MENTISA is a legally registered entity, incorporated under the <strong>Companies Act, 2017 (XIX of 2017)</strong>.
                        </p>
                        <p>
                            We hold <strong>SECP Registration No: 0312201</strong> and are also registered with the <strong>FBR Pakistan</strong>. This authorizes MENTISA to conduct business across Pakistan in both consultancy services and education-related fields.
                        </p>
                    </CardContent>
                </Card>

                <div className="space-y-8">
                    <div>
                        <h2 className="text-3xl font-bold font-headline mb-4 flex items-center gap-4">
                            <Briefcase className="h-8 w-8 text-primary" />
                            Consultancy Services
                        </h2>
                        <Accordion type="single" collapsible className="w-full">
                            {consultancyServices.map((service, index) => (
                                <AccordionItem key={index} value={`item-${index}`}>
                                    <AccordionTrigger className="text-xl font-headline">{service.title}</AccordionTrigger>
                                    <AccordionContent className="text-base text-muted-foreground space-y-2 pl-4">
                                        <ul className="list-disc list-inside">
                                            {service.points.map((point, pIndex) => (
                                                <li key={pIndex}>{point}</li>
                                            ))}
                                        </ul>
                                    </AccordionContent>
                                </AccordionItem>
                            ))}
                        </Accordion>
                    </div>

                     <div>
                        <h2 className="text-3xl font-bold font-headline mb-4 flex items-center gap-4">
                            <School className="h-8 w-8 text-primary" />
                            Educational Institutions
                        </h2>
                        <Accordion type="single" collapsible className="w-full">
                            {educationalServices.map((service, index) => (
                                <AccordionItem key={index} value={`item-edu-${index}`}>
                                    <AccordionTrigger className="text-xl font-headline">{service.title}</AccordionTrigger>
                                    <AccordionContent className="text-base text-muted-foreground space-y-2 pl-4">
                                        <ul className="list-disc list-inside">
                                            {service.points.map((point, pIndex) => (
                                                <li key={pIndex}>{point}</li>
                                            ))}
                                        </ul>
                                    </AccordionContent>
                                </AccordionItem>
                            ))}
                        </Accordion>
                    </div>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-4 text-2xl font-headline">
                             <Globe className="h-7 w-7 text-primary" />
                            International Collaboration and Expansion
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2 text-muted-foreground text-lg">
                       <p><strong>International Affiliations:</strong> Partner with international institutions to offer dual degrees or certifications, thus providing students access to global education.</p>
                       <p><strong>International Development Projects:</strong> Work with international bodies (such as UNDP, World Bank, etc.) on educational or development projects in Pakistan.</p>
                    </CardContent>
                </Card>

                 <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-4 text-2xl font-headline">
                             <CheckCircle className="h-7 w-7 text-primary" />
                            Licensing and Regulatory Compliance
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2 text-muted-foreground text-lg">
                       <p><strong>Approval from SECP and Educational Authorities:</strong> We ensure our business complies with all local laws, including those from the HEC for educational institutions and SECP for business registration.</p>
                       <p><strong>Accreditation and Certifications:</strong> We work to ensure our institution, courses, and content are accredited by local authorities, especially when awarding diplomas or certifications.</p>
                    </CardContent>
                </Card>
            </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

    