// src/data/events.js

// Import all local images
import Music1 from "../assets/music1.jpg";
import Music2 from "../assets/music2.jpg";
import Music3 from "../assets/music3.jpg";
import Music4 from "../assets/music4.jpg";
import TechConference from "../assets/tech-conference.jpg";
import Conference2 from "../assets/conference2.jpg";
import Conference3 from "../assets/conference3.jpg";
import Conference4 from "../assets/conference4.jpg";
import Movie1 from "../assets/movie1.jpg";
import Avengers from "../assets/avengers.jpg";
import Movie2 from "../assets/movie2.jpg";
import Inception from "../assets/inception.jpg";
import Superbowl from "../assets/superbowl.jpg";
import Cricket from "../assets/cricket.jpg";
import NBA from "../assets/nba.jpg";
import Marathon from "../assets/marathon.jpg";

export const events = [
  // Music Events
  {
    id: 1,
    name: "Rock Concert 2025",
    category: "Music",
    date: "2025-10-05",
    time: "19:00",
    location: "Colombo National Stadium",
    price: 50,
    description: "Join the biggest rock concert of the year...",
    image: Music1,
  },
  {
    id: 2,
    name: "Jazz Nights",
    category: "Music",
    date: "2025-11-15",
    time: "20:00",
    location: "Colombo City Hall",
    price: 40,
    description: "An evening of smooth jazz...",
    image: Music2,
  },
  {
    id: 3,
    name: "EDM Festival 2025",
    category: "Music",
    date: "2025-12-20",
    time: "21:00",
    location: "Galle Face Green",
    price: 60,
    description: "Dance all night with top DJs...",
    image: Music3,
  },
  {
    id: 4,
    name: "Classical Symphony",
    category: "Music",
    date: "2025-09-28",
    time: "18:00",
    location: "Nelum Pokuna Theatre",
    price: 35,
    description: "Experience timeless classical masterpieces...",
    image: Music4,
  },

  // Conference Events
  {
    id: 5,
    name: "Tech Conference 2025",
    category: "Conference",
    date: "2025-11-12",
    time: "09:00",
    location: "Colombo Convention Center",
    price: 100,
    description: "Full-day tech conference with keynote speakers...",
    image: TechConference,
  },
  {
    id: 6,
    name: "Business Summit 2025",
    category: "Conference",
    date: "2025-12-05",
    time: "10:00",
    location: "Kingsbury Hotel",
    price: 120,
    description: "Meet CEOs, entrepreneurs, and industry leaders...",
    image: Conference2,
  },
  {
    id: 7,
    name: "Startup Pitch Day",
    category: "Conference",
    date: "2025-09-29",
    time: "14:00",
    location: "Hatch Colombo",
    price: 30,
    description: "Watch startups pitch to investors...",
    image: Conference3,
  },
  {
    id: 8,
    name: "Health & Wellness Expo",
    category: "Conference",
    date: "2025-10-20",
    time: "09:30",
    location: "BMICH",
    price: 25,
    description: "Explore wellness trends and workshops...",
    image: Conference4,
  },

  // Movie Events
  {
    id: 9,
    name: "Movie Premiere: Space Odyssey",
    category: "Movie",
    date: "2025-09-30",
    time: "18:30",
    location: "Majestic Cinema Hall",
    price: 20,
    description: "Be the first to watch Space Odyssey...",
    image: Movie1,
  },
  {
    id: 10,
    name: "Avengers Reunion",
    category: "Movie",
    date: "2025-11-03",
    time: "19:00",
    location: "Savoy Cinema",
    price: 25,
    description: "Marvel fans unite for the special screening...",
    image: Avengers,
  },
  {
    id: 11,
    name: "Animated Adventure",
    category: "Movie",
    date: "2025-10-14",
    time: "17:00",
    location: "Liberty Cinema",
    price: 15,
    description: "A fun family-friendly animated adventure...",
    image: Movie2,
  },
  {
    id: 12,
    name: "Horror Night Special",
    category: "Movie",
    date: "2025-10-31",
    time: "22:00",
    location: "Empire Cineplex",
    price: 18,
    description: "Celebrate Halloween with a spine-chilling horror...",
    image: Inception,
  },

  // Sports Events
  {
    id: 13,
    name: "Football Championship Final",
    category: "Sports",
    date: "2025-12-01",
    time: "16:00",
    location: "Sugathadasa Stadium",
    price: 75,
    description: "Witness the thrilling final match...",
    image: Superbowl,
  },
  {
    id: 14,
    name: "Cricket World Cup Warm-up",
    category: "Sports",
    date: "2025-10-10",
    time: "15:00",
    location: "Pallekele International Stadium",
    price: 45,
    description: "Catch the warm-up clash between top nations...",
    image: Cricket,
  },
  {
    id: 15,
    name: "Basketball League Finals",
    category: "Sports",
    date: "2025-11-22",
    time: "18:30",
    location: "Sugathadasa Indoor Stadium",
    price: 55,
    description: "Top basketball teams go head-to-head...",
    image: NBA,
  },
  {
    id: 16,
    name: "Marathon Colombo 2025",
    category: "Sports",
    date: "2025-09-25",
    time: "06:00",
    location: "Colombo City Streets",
    price: 20,
    description: "Join thousands of runners for the annual marathon...",
    image: Marathon,
  },
];