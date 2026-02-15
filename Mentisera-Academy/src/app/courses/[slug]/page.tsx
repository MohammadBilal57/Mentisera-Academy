
import { courses } from "@/lib/courses.tsx";
import { notFound } from "next/navigation";
import type { Metadata } from 'next';
import { CourseLayout } from "@/components/course-layout";
import { Breadcrumbs } from "@/components/breadcrumbs";

export async function generateStaticParams() {
  // Exclude FPSC prep from this dynamic route
  return courses.filter(course => !course.slug.startsWith('fpsc')).map((course) => ({
    slug: course.slug,
  }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const course = courses.find((c) => c.slug === params.slug);

  if (!course) {
    return {
      title: 'Course Not Found',
      description: 'The course you are looking for does not exist.'
    }
  }

  // SEO Optimization
  const isLicenseCourse = course.slug.includes('license');
  const baseTitle = course.title;
  const seoTitle = isLicenseCourse ? `${baseTitle} | Teacher License Pakistan` : `${baseTitle} | MENTISA Academy`;
  const seoDescription = isLicenseCourse ? `Prepare for the ${baseTitle} with Pakistan's #1 training institute. ${course.description}` : course.description;


  return {
    title: seoTitle,
    description: seoDescription,
    openGraph: {
      title: seoTitle,
      description: seoDescription,
      type: 'article',
      url: `/courses/${course.slug}`,
    }
  }
}

export default function CourseDetailPage({ params }: { params: { slug: string } }) {
  const course = courses.find((c) => c.slug === params.slug);

  if (!course) {
    notFound();
  }

  return (
    <>
        <CourseLayout course={course} />
    </>
  )
}

    