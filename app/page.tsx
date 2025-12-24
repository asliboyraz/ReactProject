import React from 'react';
import ExploreBtn from "@/components/ExploreBtn";
import EventCard from "@/components/EventCard";
import events from "@/lib/constans";


const page = () => {
  return (
    <section>
      <h1 className="text-center">RTEÜ Etkinlikler <br/> Kaçırılmaması gereken</h1>
        <p className="text-center mt-5">Seminerler, Konserler, Oyunlar</p>
        <ExploreBtn />

        <div className="mt-20 space-y-7">
            <h3>Populer Etkinlikler</h3>
            <ul className="events">
                {events.map((event) => (
                   <li key={event.title}>
                    <EventCard {...event} />
                   </li>
                ))}
            </ul>
        </div>
    </section>
  );
};

export default page;