import ExploreBtn from "@/components/ExploreBtn";
import EventsCard from "@/components/EventsCard";
import { events } from "@/lib/constants";

const Page = () => {
    return(
        <section className="">
                <div className="text-center m-40 ">
                    <h1 className="text-7xl font-extrabold text-gray-400 ">The Hub for Every Dev Event You can&#39;t miss</h1>
                    <h2 className=" mt-4 text-xl font-medium text-gray-500">Hackathons,Meetups and conference, All in one place</h2>
                    <ExploreBtn/>
                </div>
            <div className = 'mt-20 space-y-7'>
                <h3 className="text-gray-400 ml-10 mr-20 font-bold text-4xl">Featured Events</h3>
                <ul className="text-gray-500 m-10 font-bold list-none grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {events.map((event) =>
                        <li key={event.title}>
                            <EventsCard {...event}/>
                        </li>)}
                </ul>
            </div>

        </section>


    )
}

export default Page