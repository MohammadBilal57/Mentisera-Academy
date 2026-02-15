
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import type { Metadata } from 'next';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = {
  title: 'FPSC Lecturer Competition Analysis (2025) | MENTISA',
  description: 'A data-driven, category-wise competition analysis for the FPSC Lecturer exam. Understand seat allocation, expected applicants, and strategic subject choices.',
};

const competitionData = [
    { subject: "Computer Science", seats: 17, applicants: "5000+", level: "Very High", difficulty: "Hard" },
    { subject: "English", seats: 1, applicants: "8000+", level: "Extreme", difficulty: "High" },
    { subject: "Mathematics", seats: 9, applicants: "2500+", level: "High", difficulty: "Hard" },
    { subject: "Physics", seats: 10, applicants: "1200+", level: "Moderate", difficulty: "Hard" },
    { subject: "Urdu", seats: 9, applicants: "3000+", level: "High", difficulty: "Medium" },
    { subject: "Chemistry", seats: 8, applicants: "1500", level: "Medium", difficulty: "Hard" },
    { subject: "Philosophy", seats: 4, applicants: "200", level: "Very Low", difficulty: "Low" },
    { subject: "Home Economics (All)", seats: 3, applicants: "<300", level: "Low", difficulty: "Easy" },
    { subject: "Education", seats: 2, applicants: "N/A", level: "High", difficulty: "High" },
    { subject: "Islamic Studies", seats: 4, applicants: "N/A", level: "High", difficulty: "Medium" },
    { subject: "Pakistan Studies", seats: 9, applicants: "N/A", level: "High", difficulty: "Medium" },
    { subject: "Political Science", seats: 4, applicants: "N/A", level: "High", difficulty: "Medium" },
    { subject: "Economics", seats: 4, applicants: "N/A", level: "Medium", difficulty: "Hard" },
    { subject: "Geography", seats: 3, applicants: "N/A", level: "Low", difficulty: "Medium" },
];

const getBadgeVariant = (level: string) => {
    switch (level) {
        case "Extreme":
        case "Very High":
            return "destructive";
        case "High":
        case "Moderate":
            return "secondary";
        default:
            return "default";
    }
};

export default function CompetitionAnalysisPage() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'page-hero');

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <Breadcrumbs items={[
          { label: 'Home', href: '/' }, 
          { label: 'FPSC Preparation', href: '/fpsc-lecturer-prep' },
          { label: 'Competition Analysis' }
        ]} />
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
                        FPSC Lecturer Competition Analysis
                    </h1>
                     <p className="text-lg text-primary-foreground/90 md:text-xl">
                        A category-wise breakdown of competition levels to help you make strategic decisions.
                    </p>
                </div>
            </div>
        </section>

        <section className="py-12 md:py-24">
            <div className="container">
                <Card>
                    <CardHeader>
                        <CardTitle>Overall Competition Trends for 2025</CardTitle>
                        <CardDescription>
                            Certain subjects traditionally attract a larger number of applicants relative to the available seats, leading to higher competition.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="p-4 rounded-lg bg-destructive/10">
                            <h3 className="font-bold text-destructive mb-2">High Competition Subjects</h3>
                            <ul className="list-disc list-inside text-sm text-muted-foreground">
                                <li>Education</li>
                                <li>English</li>
                                <li>Islamic Studies</li>
                                <li>Pakistan Studies</li>
                                <li>Political Science</li>
                            </ul>
                        </div>
                         <div className="p-4 rounded-lg bg-secondary/50">
                            <h3 className="font-bold text-secondary-foreground mb-2">Medium Competition Subjects</h3>
                            <ul className="list-disc list-inside text-sm text-muted-foreground">
                                <li>Economics</li>
                                <li>Computer Science</li>
                                <li>Chemistry</li>
                            </ul>
                        </div>
                         <div className="p-4 rounded-lg bg-primary/10">
                            <h3 className="font-bold text-primary mb-2">Low Competition Subjects</h3>
                            <ul className="list-disc list-inside text-sm text-muted-foreground">
                                <li>Philosophy</li>
                                <li>Geography</li>
                                <li>Home Economics (All streams)</li>
                            </ul>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </section>

        <section className="py-12 md:py-24 bg-card">
            <div className="container">
                 <Card>
                    <CardHeader>
                        <CardTitle>Subject-Wise Analysis Table</CardTitle>
                        <CardDescription>
                           This table provides an estimated breakdown of seats, expected applicants, and competition levels based on past trends.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Subject</TableHead>
                                    <TableHead>Seats</TableHead>
                                    <TableHead>Expected Applicants</TableHead>
                                    <TableHead>Competition Level</TableHead>
                                    <TableHead>Difficulty Trend</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {competitionData.map(item => (
                                    <TableRow key={item.subject}>
                                        <TableCell className="font-medium">{item.subject}</TableCell>
                                        <TableCell>{item.seats}</TableCell>
                                        <TableCell>{item.applicants}</TableCell>
                                        <TableCell>
                                            <Badge variant={getBadgeVariant(item.level)}>{item.level}</Badge>
                                        </TableCell>
                                        <TableCell>{item.difficulty}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
            </div>
        </section>

        <section className="py-12 md:py-24">
            <div className="container">
                <Card className="bg-primary/10 border-primary/20">
                     <CardHeader>
                        <CardTitle className="text-primary">MENTISA Academy Suggestions & Risk Analysis</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4 text-muted-foreground">
                        <div>
                            <h3 className="font-bold">Focus Maximum Preparation:</h3>
                            <p>Subjects like English, Computer Science, and Pak Studies have a high applicant-to-seat ratio. Success requires comprehensive preparation and high scores.</p>
                        </div>
                        <div>
                             <h3 className="font-bold">Scoring Advantage:</h3>
                            <p>Subjects with "Low" competition like Philosophy and Home Economics may offer a scoring advantage due to a smaller applicant pool. A well-prepared candidate can stand out more easily.</p>
                        </div>
                         <div>
                             <h3 className="font-bold">Risk Analysis:</h3>
                            <p>Applying for a subject with only one seat (e.g., English, History) is extremely high-risk. Your margin for error is virtually zero. Balance your subject strength with the competition level before choosing your category.</p>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </section>

      </main>
      <Footer />
    </div>
  );
}

    