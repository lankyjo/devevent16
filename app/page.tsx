import EventCard from "@/components/EventCard";
import ExploreBtn from "@/components/ExploreBtn";
import { events } from "@/lib/constants";

export default function Home() {
  return (
    <section>
      <h1 className="text-center">The hub for every dev <br /> Event you cant miss</h1>
      <p className="text-center mt-5">Hackathons, meet ups and conferences all in one place.</p>
      <ExploreBtn/>

      <div className="mt-20 space-y-2">
        <h3>Featured Events</h3>
        <ul className="grid gap-5 grid-cols-1 md:grid-cols-2 xl:grid-cols-3">
          {
            events.map((event) => (
              <li key={event.name} >
                <EventCard {...event} />
              </li>
            ))
          }
        </ul>
      </div>
    </section>
  );
}
