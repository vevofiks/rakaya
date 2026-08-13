
export const HERO_FRAME_COUNT = 60;

export const brand = {
  name: "Rakaya",
  parent: "by Teyla",
  tagline: "The best way to experience Kannur",
  place: "Kannur, Kerala",
  email: "hello@rakaya.in",
  phone: "+91 70123 53383",
  phoneHref: "+917012353383",
  address: ["Boat jetty road, Valapattanam", "Kannur, Kerala 670010"],
};

export const nav = [
  { label: "Experiences", href: "#routes" },
  { label: "A morning on the water", href: "#passage" },
  { label: "Guides", href: "#guides" },
  { label: "Book", href: "#book" },
];

export const slots = ["6:00 - 7:00 AM", "7:00 - 8:00 AM", "8:00 - 9:00 AM"];

export const manifesto = {
  eyebrow: "What we actually do",
  lines: [
    "Rakaya runs kayaking through the hidden",
    "backwaters, mangrove forests and",
    "ocean-kissed landscapes of Kannur.",
  ],
  body: [
    "Our routes are built as visual stories, not tours. You paddle with local guides who grew up reading this water: where the channel narrows, when the tide turns, which arch of mangrove opens at which hour.",
    "Most mornings start before the sun does. Three sunrise slots, an hour each, and the estuary goes gold about twenty minutes in.",
  ],
  stats: [
    { value: "06:00", label: "first launch, every morning" },
    { value: "3", label: "sunrise slots daily" },
    { value: "4", label: "ways onto the water" },
  ],
};

export type Experience = {
  code: string;
  name: string;
  malayalam?: string;
  place: string;
  blurb: string;
  time: string;
  duration: string;
  includes: string;
  grade: string;
  price: string;
  image: string;
  alt: string;
};

export const routes: Experience[] = [
  {
    code: "01",
    name: "Sunrise Kayak",
    malayalam: "സൂര്യോദയം കയാക്കിൽ",
    place: "Valapattanam estuary",
    blurb:
      "The one we are known for. You launch in the dark, and about twenty minutes in the whole estuary turns gold. Three slots each morning, an hour on the water.",
    time: "6:00, 7:00 & 8:00 AM",
    duration: "1 hr",
    includes: "Kayak, life jacket, guide",
    grade: "All levels",
    price: "₹800",
    image: "/img/rakaya-sunrise.webp",
    alt: "Kayakers paddling into a gold sunrise on the Kannur backwaters",
  },
  {
    code: "02",
    name: "Monsoon Morning",
    malayalam: "മഴക്കാലം",
    place: "Mangrove channels",
    blurb:
      "Kerala in the rain, from inside the mangrove. The channel closes overhead so you stay mostly dry, and a rain jacket comes with every monsoon package.",
    time: "6:00 - 9:00 AM",
    duration: "1 hr",
    includes: "Rain jacket included",
    grade: "All levels",
    price: "₹900",
    image: "/img/rakaya-mangrove.webp",
    alt: "A paddler smiling in the rain inside a green mangrove channel",
  },
  {
    code: "03",
    name: "Family Pedal Boat",
    place: "Sheltered backwater",
    blurb:
      "For groups with small children or anyone who would rather sit than paddle. A shaded four-seat pedal boat on flat water, at your own pace.",
    time: "6:00 AM - 6:00 PM",
    duration: "45 min",
    includes: "Boat, jackets, canopy",
    grade: "Families, all ages",
    price: "₹600",
    image: "/img/rakaya-family.webp",
    alt: "A family in life jackets aboard a canopied pedal boat on calm water",
  },
  {
    code: "04",
    name: "Sunset Paddle",
    place: "Open estuary",
    blurb:
      "A late launch timed so the last stretch lands at dusk. Kayak or stand-up board, west-facing, with the Arabian Sea going copper behind you.",
    time: "5:30 PM",
    duration: "1 hr 30",
    includes: "Kayak or SUP board",
    grade: "Some experience",
    price: "₹1,100",
    image: "/img/rakaya-silhouette.webp",
    alt: "A paddler silhouetted with a raised paddle against an orange sunset",
  },
];

export type Chapter = {
  time: string;
  title: string;
  text: string;
  image: string;
  alt: string;
};

export const chapters: Chapter[] = [
  {
    time: "05:40",
    title: "Boats go in",
    text: "You arrive before the light does. Life jackets, a dry bag each, and two minutes on the stroke you will use for the next hour.",
    image: "/img/pov-012.webp",
    alt: "First-person view from a kayak on dark water before dawn",
  },
  {
    time: "06:20",
    title: "The water turns",
    text: "Twenty minutes out, the sun clears the far bank and the whole estuary goes gold at once. This is the part people come back for.",
    image: "/img/rakaya-sunrise.webp",
    alt: "Kayakers on water turned gold by the rising sun",
  },
  {
    time: "07:05",
    title: "Into the mangrove",
    text: "The channel narrows and the canopy joins overhead. Paddles come up. For a while the loudest thing is water moving under the hull.",
    image: "/img/rakaya-mangrove.webp",
    alt: "A paddler inside a narrow green mangrove channel",
  },
  {
    time: "17:50",
    title: "Last light",
    text: "The evening slot turns west with the current behind it. The estuary goes copper, then rose, and the guides raft the boats to drift the final stretch.",
    image: "/img/rakaya-silhouette.webp",
    alt: "A paddler silhouetted against a copper sunset on the estuary",
  },
];

export type Guide = {
  name: string;
  role: string;
  since: string;
  note: string;
  image: string;
  alt: string;
};

export const guides: Guide[] = [
  {
    name: "Ashraf Kunhi",
    role: "Head guide, sunrise slots",
    since: "opening day",
    note: "Grew up on the Valapattanam ferry crossing. Reads the tide by the colour of the water at the timber yards.",
    image: "/img/rakaya-sunrise.webp",
    alt: "A guide paddling ahead of the group at sunrise",
  },
  {
    name: "Meera Prasad",
    role: "Mangrove channels, safety lead",
    since: "opening day",
    note: "Knows every channel Rakaya paddles and decides when one is closed. If the water says no, the answer is no.",
    image: "/img/rakaya-mangrove.webp",
    alt: "A guide in a life jacket inside a mangrove channel",
  },
];

export const gallery = [
  { src: "/img/rakaya-sunrise.webp", alt: "Kayakers paddling into a gold sunrise" },
  { src: "/img/rakaya-mangrove.webp", alt: "A paddler inside a green mangrove channel" },
  { src: "/img/rakaya-family.webp", alt: "A family aboard a canopied pedal boat" },
  { src: "/img/rakaya-silhouette.webp", alt: "Paddle raised against an orange sunset" },
  { src: "/img/rakaya-sup.webp", alt: "Two stand-up paddleboarders at sunset" },
  { src: "/img/pov-034.webp", alt: "First-person view over the bow of a kayak" },
  { src: "/img/pov-058.webp", alt: "Water breaking over the deck of a kayak" },
];

export const faqs = [
  {
    q: "Do I need to have kayaked before?",
    a: "No. The sunrise and monsoon slots are built for a first time in a boat, and the first few minutes are spent on the stroke in flat water. Only the sunset paddle asks that you have been out at least once.",
  },
  {
    q: "What time should I get there?",
    a: "Fifteen minutes before your slot. Slots run 6:00 - 7:00, 7:00 - 8:00 and 8:00 - 9:00 in the morning, and the 6:00 launch is the one that catches the colour.",
  },
  {
    q: "Does it run in the monsoon?",
    a: "That is our best season. The mangrove canopy keeps most of the rain off, and a rain jacket is included in every monsoon package.",
  },
  {
    q: "Can you take children?",
    a: "From nine years old in a double kayak with an adult. Younger than that, take the pedal boat, as it is shaded, stable and moves at whatever pace you want.",
  },
  {
    q: "What is included?",
    a: "Boat, paddle, life jacket and a guide. Bring a change of clothes and something for the sun.",
  },
];
