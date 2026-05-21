// ── Click & Collect dummy data ───────────────────────────────────────────────

export type PickupSlot = {
  id: string;
  label: string;
  sublabel: string;
  available: boolean;
};

export type PickupStore = {
  id: string;
  name: string;
  address: string;
  city: string;
  postcode: string;
  phone: string;
  hours: string;
  hoursDetails: { day: string; time: string }[];
  distance?: string;
  image: string;
  lat: number;
  lng: number;
};

export const PICKUP_STORES: PickupStore[] = [
  {
    id: "manchester-hq",
    name: "Manchester HQ Warehouse",
    address: "Unit 14, Trafford Park Industrial Estate",
    city: "Manchester",
    postcode: "M17 1AJ",
    phone: "0161 200 3400",
    hours: "Mon–Fri 9am–5:30pm",
    hoursDetails: [
      { day: "Monday – Friday", time: "9:00 AM – 5:30 PM" },
      { day: "Saturday", time: "10:00 AM – 2:00 PM" },
      { day: "Sunday", time: "Closed" },
    ],
    distance: "Main warehouse",
    image: "https://images.unsplash.com/photo-1566232393237-76c834a9d9d0?w=600&q=80",
    lat: 53.461,
    lng: -2.313,
  },
  {
    id: "london-depot",
    name: "London Depot",
    address: "32 Wharfdale Road",
    city: "London",
    postcode: "N1 9RY",
    phone: "0207 112 4455",
    hours: "Mon–Fri 8am–6pm",
    hoursDetails: [
      { day: "Monday – Friday", time: "8:00 AM – 6:00 PM" },
      { day: "Saturday", time: "9:00 AM – 1:00 PM" },
      { day: "Sunday", time: "Closed" },
    ],
    distance: "Secondary depot",
    image: "https://images.unsplash.com/photo-1494412651409-8963ce7935a7?w=600&q=80",
    lat: 51.531,
    lng: -0.108,
  },
  {
    id: "birmingham-branch",
    name: "Birmingham Branch",
    address: "68 Holt Street, Aston",
    city: "Birmingham",
    postcode: "B7 4BA",
    phone: "0121 456 7890",
    hours: "Mon–Fri 9am–5pm",
    hoursDetails: [
      { day: "Monday – Friday", time: "9:00 AM – 5:00 PM" },
      { day: "Saturday", time: "Closed" },
      { day: "Sunday", time: "Closed" },
    ],
    distance: "Midlands depot",
    image: "https://images.unsplash.com/photo-1519999482648-25049ddd37b1?w=600&q=80",
    lat: 52.495,
    lng: -1.881,
  },
];

export function getPickupSlots(storeId: string): PickupSlot[] {
  // Generate slots based on "today" — purely dummy/static
  const now = new Date();
  const isWeekend = now.getDay() === 0 || now.getDay() === 6;
  const hour = now.getHours();

  const baseSlots: PickupSlot[] = [
    {
      id: "today-am",
      label: "Today — Morning",
      sublabel: "Ready from 11:00 AM",
      available: !isWeekend && hour < 9,
    },
    {
      id: "today-pm",
      label: "Today — Afternoon",
      sublabel: "Ready from 3:00 PM",
      available: !isWeekend && hour < 13,
    },
    {
      id: "tomorrow-am",
      label: "Tomorrow — Morning",
      sublabel: "Ready from 10:00 AM",
      available: storeId !== "birmingham-branch" || new Date().getDay() < 5,
    },
    {
      id: "tomorrow-pm",
      label: "Tomorrow — Afternoon",
      sublabel: "Ready from 2:00 PM",
      available: storeId !== "birmingham-branch" || new Date().getDay() < 5,
    },
    {
      id: "in-2-days",
      label: `${getDayLabel(2)} — Morning`,
      sublabel: "Ready from 10:00 AM",
      available: true,
    },
  ];

  return baseSlots.filter((s) => s.available);
}

function getDayLabel(daysAhead: number): string {
  const d = new Date();
  d.setDate(d.getDate() + daysAhead);
  return d.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "short" });
}
