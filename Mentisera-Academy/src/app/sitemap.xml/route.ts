
import { courses } from '@/lib/courses';
import { mcqSubjects } from '@/lib/mcqs';

const BASE_URL = 'https://mentisa.pk';

export const dynamic = 'force-static';

function generateSitemap() {
  const staticPages = [
    '/',
    '/about',
    '/accreditation',
    '/company',
    '/contact',
    '/copyright',
    '/courses',
    '/faq',
    '/forums',
    '/foundation',
    '/fpsc-lecturer-prep',
    '/fpsc-prep/competition-analysis',
    '/fpsc-prep/mcqs',
    '/fpsc-prep/preparation-plan',
    '/fpsc-prep/shortlisting-criteria',
    '/fpsc-prep/syllabus',
    '/policies',
    '/policies/balochistan',
    '/policies/federal',
    '/policies/kp',
    '/policies/punjab',
    '/policies/sindh',
    '/privacy',
    '/request-course',
    '/request-training',
    '/resources',
    '/terms',
  ].map((path) => ({
    url: `${BASE_URL}${path}`,
    lastModified: new Date().toISOString(),
  }));

  const coursePages = courses
    .filter(course => !course.slug.startsWith('fpsc'))
    .map((course) => ({
      url: `${BASE_URL}/courses/${course.slug}`,
      lastModified: new Date().toISOString(),
    }));

  const mcqPages = mcqSubjects.map((subject) => ({
    url: `${BASE_URL}/fpsc-prep/mcqs/${subject.slug}`,
    lastModified: new Date().toISOString(),
  }));

  const allPages = [...staticPages, ...coursePages, ...mcqPages];

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  ${allPages
    .map(({ url, lastModified }) => {
      return `
        <url>
          <loc>${url}</loc>
          <lastmod>${lastModified}</lastmod>
        </url>
      `;
    })
    .join('')}
</urlset>`;

  return sitemap;
}

export async function GET() {
  const sitemap = generateSitemap();

  return new Response(sitemap, {
    headers: {
      'Content-Type': 'application/xml',
    },
  });
}

    