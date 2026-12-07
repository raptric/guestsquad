export const TRAVEL_SITE = {
  brand: "Guest Squad Travel",
  tagline: "Guest operations support for travel & tourism businesses.",
  url: "https://guestsquad.com",
  baseUrl: "https://guestsquad.com/travel",
  email: "travel@guestsquad.com",
  calendlyUrl: "TRAVEL_CALENDLY_URL", // Replace when real Calendly link is available
};

export type TravelService = {
  slug: string;
  title: string;
  shortTitle: string;
  category: "marine" | "land" | "air" | "additional";
  tagline: string;
  description: string;
};

export const TRAVEL_SERVICES: TravelService[] = [
  {
    slug: "marine-cruise",
    title: "Marine & Cruise Operations",
    shortTitle: "Marine & Cruise",
    category: "marine",
    tagline: "Reservations, shore excursion inquiries, and guest communication for cruise lines and marine operators.",
    description:
      "Live guest support for cruise lines, ferry operators, yacht charter companies, and marine tourism businesses. Bookings, itinerary questions, shore excursion coordination, and passenger communication handled around the clock.",
  },
  {
    slug: "tours-activities",
    title: "Tours & Activities Operations",
    shortTitle: "Tours & Activities",
    category: "land",
    tagline: "Booking support, availability inquiries, and guest communication for tour operators and activity providers.",
    description:
      "Real-time booking support, availability inquiries, cancellation handling, and guest communication for tour operators, activity providers, and experience companies. Never miss a booking call.",
  },
  {
    slug: "ground-transportation",
    title: "Ground Transportation Operations",
    shortTitle: "Ground Transportation",
    category: "land",
    tagline: "Dispatch support, booking management, and passenger communication for ground transport operators.",
    description:
      "24/7 dispatch coordination, booking management, driver communication, and passenger support for car services, shuttle operators, transfer companies, and limousine fleets.",
  },
  {
    slug: "travel-agencies",
    title: "Travel Agency & DMC Support",
    shortTitle: "Travel Agencies & DMC",
    category: "land",
    tagline: "Client services, itinerary support, and booking operations for travel agencies and destination management companies.",
    description:
      "Client-facing support, itinerary inquiries, booking changes, and destination information for travel agencies, destination management companies, and inbound tour operators.",
  },
  {
    slug: "dedicated-staffing",
    title: "Dedicated Travel Staffing",
    shortTitle: "Dedicated Staffing",
    category: "additional",
    tagline: "Dedicated Guest Squad team members embedded in your travel operation.",
    description:
      "Guest Squad places trained travel professionals directly with your business — handling reservations, guest communication, and operations support as a dedicated extension of your team.",
  },
  {
    slug: "destination-management",
    title: "Destination Management Support",
    shortTitle: "Destination Management",
    category: "additional",
    tagline: "On-ground support, supplier coordination, and guest communication for destination management operations.",
    description:
      "Operational support for destination management companies: supplier coordination, group arrival communication, itinerary management, and real-time guest assistance.",
  },
  {
    slug: "ai-human-escalation",
    title: "AI Human Escalation — Travel",
    shortTitle: "AI Escalation",
    category: "additional",
    tagline: "Human backup for AI chatbots and virtual assistants in travel operations.",
    description:
      "When your AI assistant or chatbot can't resolve a guest situation, Guest Squad agents step in. Live escalation coverage so automated systems never leave a traveller stranded.",
  },
  {
    slug: "airline-operations",
    title: "Airline & Aviation Operations",
    shortTitle: "Airline Operations",
    category: "air",
    tagline: "Passenger communication, flight inquiry support, and operations assistance for airlines and aviation businesses.",
    description:
      "Passenger support, flight inquiry handling, rebooking assistance, and operations communication for regional airlines, charter operators, and aviation businesses.",
  },
  {
    slug: "luggage-storage",
    title: "Luggage Storage & Smart Locker Operations",
    shortTitle: "Luggage Storage",
    category: "additional",
    tagline: "Guest support, booking assistance, and locker access coordination for luggage storage and smart locker operators.",
    description:
      "Customer support, booking management, locker access assistance, and lost-item coordination for luggage storage networks, smart locker operators, and left-luggage services at transit hubs.",
  },
];

export const TRAVEL_NAV_CATEGORIES = [
  {
    label: "Marine",
    services: TRAVEL_SERVICES.filter((s) => s.category === "marine"),
  },
  {
    label: "Land",
    services: TRAVEL_SERVICES.filter((s) => s.category === "land"),
  },
  {
    label: "Air",
    services: TRAVEL_SERVICES.filter((s) => s.category === "air"),
  },
  {
    label: "Additional Services",
    services: TRAVEL_SERVICES.filter((s) => s.category === "additional"),
  },
];
