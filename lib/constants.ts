// Central place for app constants
// Events data for EventCard. Images must exist under public/images

export type EventCardItem = {
  title: string;
  image: string; // path relative to /public
  slug: string;
  location: string;
  date: string; // human-readable date (or range)
  time: string; // human-readable time range
};

// Popular/upcoming developer conferences, hackathons, and meetups
export const events: EventCardItem[] = [
  {
    title: "Google I/O 2025",
    image: "/images/event1.png",
    slug: "google-io-2025",
    location: "Shoreline Amphitheatre, Mountain View, CA, USA",
    date: "May 13–14, 2025",
    time: "09:00 – 17:00 PT",
  },
  {
    title: "AWS re:Invent 2025",
    image: "/images/event2.png",
    slug: "aws-reinvent-2025",
    location: "Las Vegas, NV, USA",
    date: "Dec 1–5, 2025",
    time: "08:30 – 18:00 PT",
  },
  {
    title: "GitHub Universe 2025",
    image: "/images/event3.png",
    slug: "github-universe-2025",
    location: "San Francisco, CA, USA",
    date: "Oct 28–29, 2025",
    time: "09:00 – 17:30 PT",
  },
  {
    title: "Hack the North 2025",
    image: "/images/event4.png",
    slug: "hack-the-north-2025",
    location: "University of Waterloo, Waterloo, ON, Canada",
    date: "Sept 19–21, 2025",
    time: "48‑hour hackathon",
  },
  {
    title: "React Summit 2025",
    image: "/images/event5.png",
    slug: "react-summit-2025",
    location: "Amsterdam, Netherlands + Remote",
    date: "Jun 12–16, 2025",
    time: "10:00 – 18:00 CEST",
  },
  {
    title: "KubeCon + CloudNativeCon Europe 2025",
    image: "/images/event6.png",
    slug: "kubecon-europe-2025",
    location: "London, United Kingdom",
    date: "Apr 1–4, 2025",
    time: "09:00 – 17:30 BST",
  },
];
