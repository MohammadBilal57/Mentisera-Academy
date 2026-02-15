
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { ChevronRight } from 'lucide-react';

type BreadcrumbItem = {
  label: string;
  href?: string;
};

type BreadcrumbsProps = {
  items: BreadcrumbItem[];
  className?: string;
};

// Component to render the breadcrumbs visually
export function Breadcrumbs({ items, className }: BreadcrumbsProps) {
  return (
    <nav aria-label="Breadcrumb" className={cn('bg-muted/50', className)}>
      <div className="container">
        <ol className="flex items-center gap-1.5 sm:gap-2.5 text-sm py-3">
          {items.map((item, index) => (
            <li key={index} className="flex items-center gap-1.5 sm:gap-2.5">
              {item.href ? (
                <Link
                  href={item.href}
                  className="font-medium text-muted-foreground hover:text-primary transition-colors"
                >
                  {item.label}
                </Link>
              ) : (
                <span className="font-semibold text-foreground" aria-current="page">
                  {item.label}
                </span>
              )}
              {index < items.length - 1 && (
                <ChevronRight className="h-4 w-4 text-muted-foreground" />
              )}
            </li>
          ))}
        </ol>
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": items.map((item, index) => ({
              "@type": "ListItem",
              "position": index + 1,
              "name": item.label,
              ...(item.href && { "item": `https://mentisa.pk${item.href}` }),
            })),
          }),
        }}
      />
    </nav>
  );
}

    