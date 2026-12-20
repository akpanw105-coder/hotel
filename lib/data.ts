export interface Room {
  slug: string;
  name: string;
  category: "room" | "suite" | "residence";
  rateNgn: number;
  sizeSqm: number;
  bed: string;
  maxGuests: number;
  shortDesc: string;
  fullDesc: string;
  images: string[];
  amenities: string[];
}

export const ROOMS: Room[] = [
  {
    slug: "presidential-suite",
    name: "Presidential Suite",
    category: "residence",
    rateNgn: 185000,
    sizeSqm: 84,
    bed: "2 Bedrooms (King + Queen)",
    maxGuests: 4,
    shortDesc:
      "Spacious top-floor sanctuary for families or diplomats, featuring private dining and wraparound terrace.",
    fullDesc:
      "Occupying the quietest wing of Ekorinim House, the Presidential Suite offers two en-suite bedrooms, a private dining table for six, and a wraparound terrace overlooking the palms.",
    images: [
      "/images/homepage/image_2.png",
      "/images/rooms/image_2.png",
      "/images/homepage/image_5.png",
    ],
    amenities: [
      "Complimentary daily breakfast for four",
      "Priority CBQ Airport chauffeur pickup",
      "Two en-suite bedrooms & private dining",
      "Wraparound private terrace",
      "High-speed fibre Wi-Fi",
      "Dedicated housekeeping & laundry service",
    ],
  },
  {
    slug: "executive-suite",
    name: "Executive Suite",
    category: "suite",
    rateNgn: 125000,
    sizeSqm: 56,
    bed: "King Bed",
    maxGuests: 2,
    shortDesc:
      "Designed for business and extended stays with a dedicated workspace, separate lounge, and soaking tub.",
    fullDesc:
      "Our signature Executive Suite separates work and rest with a sunlit private lounge, bespoke writing desk, king bedroom, and limestone bathroom with a deep soaking tub.",
    images: [
      "/images/homepage/image_3.png",
      "/images/rooms/image_2.png",
      "/images/rooms/image_1.png",
    ],
    amenities: [
      "Complimentary daily breakfast for two",
      "CBQ Airport chauffeur pickup",
      "Separate lounge & executive workspace",
      "Deep soaking tub & rain shower",
      "High-speed fibre Wi-Fi",
      "24-hour front desk & in-room dining",
    ],
  },
  {
    slug: "standard-room",
    name: "Standard Room",
    category: "room",
    rateNgn: 85000,
    sizeSqm: 38,
    bed: "King Bed",
    maxGuests: 2,
    shortDesc:
      "Quiet ground-floor sanctuary overlooking the palm courtyard with bespoke Nigerian timber joinery.",
    fullDesc:
      "Set along the shaded ground-floor cloister, the Standard Room pairs warm Cross River timber joinery with a calm private terrace. Ideal for solo executives or couples seeking quiet rest in Calabar.",
    images: [
      "/images/homepage/image_4.png",
      "/images/rooms/image_2.png",
      "/images/homepage/image_1.png",
    ],
    amenities: [
      "Complimentary daily breakfast for two",
      "CBQ Airport chauffeur pickup",
      "High-speed fibre Wi-Fi",
      "24/7 uninterrupted power & climate control",
      "Rain shower & organic bath amenities",
      "Nespresso & Nigerian loose-leaf tea bar",
    ],
  },
];

export const FAQS = [
  {
    q: "What is included in a direct reservation at Ekorinim House?",
    a: "Every direct booking includes daily Nigerian and continental breakfast, high-speed fibre Wi-Fi, 24/7 uninterrupted power, and complimentary chauffeur pickup from Margaret Ekpo International Airport (CBQ).",
  },
  {
    q: "What are check-in and check-out times?",
    a: "Check-in begins at 2:00 PM and check-out is until 12:00 PM. Early check-in and late check-out are accommodated subject to availability.",
  },
  {
    q: "How do I modify or cancel a reservation?",
    a: "Direct reservations may be modified or cancelled free of charge up to 24 hours prior to arrival by contacting our front desk on +234 800 356 7464 or stay@ekorinimhouse.com.",
  },
  {
    q: "Do you offer airport transfers in Calabar?",
    a: "Yes. Simply share your flight details during booking or via our front desk, and our chauffeur will meet you at Margaret Ekpo International Airport (CBQ).",
  },
];

export function formatNgn(amount: number): string {
  return `₦${amount.toLocaleString("en-NG")}`;
}
