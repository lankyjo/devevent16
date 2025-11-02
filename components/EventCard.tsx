import Image from 'next/image';
import Link from 'next/link';
import React from 'react'

interface Props {
    name: string;
    image: string;
    location: string;
    date: string;
    time: string
}
const EventCard = ({ name, image, location, date, time }: Props) => {
    const slug = name.toLowerCase().replace(/\s+/g, '-');
    return (
        <Link href={`/events/${slug}`} id='event-card'>
            <Image src={image} alt={name} width={410} height={300} className='poster' />
            <div className="flex flex-row gap-2">
                <Image src={'/icons/pin.svg'} alt='location icon' width={14} height={14}/>
                <p>{location}</p>
            </div>
            <p className='title'>{name}</p>
            <div className="datetime">
            <div>
                <Image src={'/icons/calendar.svg'} alt='date' width={14} height={14}/>
                <p>{date}</p>
            </div>
            <div>
                <Image src={'/icons/clock.svg'} alt='time' width={14} height={14}/>
                <p>{time}</p>
            </div>
            </div>
        </Link>
    )
}

export default EventCard