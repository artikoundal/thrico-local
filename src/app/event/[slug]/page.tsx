import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import EventDetailPage from '../../../views/EventDetailPage';
import {
  getRelatedSanityEvents,
  getSanityEventBySlug,
  getSanityEventSlugs,
} from '../../../sanity/lib/queries';

export const revalidate = 10;
export const dynamicParams = true;

export async function generateStaticParams() {
  const slugs = await getSanityEventSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const event = await getSanityEventBySlug(slug);
  if (!event) {
    return { title: 'Event Not Found | Thrico Events' };
  }
  return {
    title: `${event.title} | Thrico Events`,
    description: event.excerpt || `Explore ${event.title} on Thrico.`,
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const event = await getSanityEventBySlug(slug);

  if (!event) {
    notFound();
  }

  const relatedEvents = await getRelatedSanityEvents(event.slug);

  return <EventDetailPage key={event.slug} event={event} relatedEvents={relatedEvents} />;
}
