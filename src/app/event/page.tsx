import EventsPage from '../../views/EventsPage';
import { getAllSanityEvents } from '../../sanity/lib/queries';

export const revalidate = 10;

export default async function Page() {
  const events = await getAllSanityEvents();
  return <EventsPage events={events} />;
}
