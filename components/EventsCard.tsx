import Link from "next/link"
import Image from "next/image";

interface Props {
    title:string,
    image:string,
    slug:string
    location:string
    date:string
    time:string
}
const EventsCard = ({title,image,slug,location,date,time}: Props) => {
  return(
      <Link href={`/events/${slug}`} className="flex flex-col gap-3 ">
          <Image src={image} alt={title} width={400} height={300} className="rounded-lg object-cover"/>
          <div className="flex flex-row gap-2">
              <Image src="/icons/pin.svg" alt="pin" width={15} height={15}/>
              <p className="text-gray-400">{location}</p>

          </div>
          <p className="title mb-4">{title}</p>
          <div className="date-time flex flex-row gap-2 items-center">
              <Image src="/icons/calendar.svg" alt="calendar" width={15} height={15}/>
              <p className="text-gray-400">{date}</p>
              <Image src="/icons/clock.svg" alt="clock" width={15} height={15}/>
              <p className="text-gray-400">{time}</p>
          </div>
      </Link>
  )
}
export default EventsCard