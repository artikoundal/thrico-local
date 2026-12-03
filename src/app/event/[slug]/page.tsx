import EventDetailPage from '../../../views/EventDetailPage';
import { EVENTS_DATA } from '../../../data/eventsData';

export function generateStaticParams() {
  return EVENTS_DATA.map((e) => ({ slug: e.slug }));
}

export default async function Page({ params }) {
  const { slug } = await params;
  return <EventDetailPage key={slug} slug={slug} />;
}
