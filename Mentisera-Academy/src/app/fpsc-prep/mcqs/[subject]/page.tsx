
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Quiz } from "@/components/quiz";
import { mcqSubjects, getQuizFor } from "@/lib/mcqs";
import { notFound } from "next/navigation";
import type { Metadata } from 'next';

export async function generateStaticParams() {
  return mcqSubjects.map((subject) => ({
    subject: subject.slug,
  }));
}

export async function generateMetadata({ params }: { params: { subject: string } }): Promise<Metadata> {
  const subject = mcqSubjects.find((s) => s.slug === params.subject);

  if (!subject) {
    return {
      title: 'Subject Not Found',
    }
  }

  const title = `FPSC Lecturer MCQs for ${subject.name} | MENTISA Prep`;

  return {
    title: title,
    description: `Practice free MCQs for the FPSC Lecturer exam in ${subject.name}. Boost your score with targeted practice questions from Pakistan's #1 online academy.`,
  }
}

export default function SubjectQuizPage({ params }: { params: { subject: string } }) {
  const subject = mcqSubjects.find((s) => s.slug === params.subject);
  const quiz = getQuizFor(params.subject);

  if (!subject || !quiz) {
    notFound();
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <Breadcrumbs items={[
        { label: 'Home', href: '/' },
        { label: 'FPSC Preparation', href: '/fpsc-lecturer-prep' },
        { label: 'FPSC Lecturer MCQs', href: '/fpsc-prep/mcqs' },
        { label: subject.name }
      ]} />
      <main className="flex-1 py-12 md:py-24">
        <div className="container">
          <Quiz subject={subject} questions={quiz.questions} />
        </div>
      </main>
      <Footer />
    </div>
  );
}

    