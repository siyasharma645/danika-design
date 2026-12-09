import type { Metadata } from 'next';
import { Breadcrumb } from '@/components/Breadcrumb';
import Link from 'next/link';

import BlogListing from './BlogListing';

export const metadata: Metadata = {
  title: 'Plumbing Tips & Guides',
  description: 'Helpful plumbing tips, troubleshooting guides and homeowner advice from Danika Plumbing & Electric in Everett and surrounding communities.',
  alternates: { canonical: '/blog' },
};

export default function BlogPage() {
  return (
    <main id="main">
      <section aria-labelledby="blog-title" className="surface surface-cream bg-cream py-8 sm:py-10">
        <div className="container-x">
          <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Blog' }]} />
          <div className="max-w-3xl"><p className="eyebrow">Helpful homeowner resources</p><h1 id="blog-title" className="page-h1 text-fg">Plumbing tips & guides</h1><p className="mt-4 max-w-2xl text-base leading-relaxed text-fg-soft sm:text-lg">Practical answers for everyday plumbing questions, unexpected problems and home maintenance, written with local homeowners in mind.</p></div>
        </div>
      </section>
      <BlogListing />
    </main>
  );
}
