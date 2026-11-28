/**
 * Gallery Ma 間 — all site content in one place.
 * Source: "MA / 間 — L'architecture comme intervalle", project board by Saad Eddine Boutriaa.
 */

/** Replace with your own GitHub repository URL after you push the project. */
export const GITHUB_URL = "https://github.com/saadeddineboutriaa-png/Gallery-Ma";

export const AUTHOR = {
  github: "https://github.com/saadeddineboutriaa-png/Gallery-Ma",
  name: "Saad Eddine Boutriaa",
  class: "3 DE AI G2",
  year: "2026",
};

export type Material = {
  id: string;
  brand: string;
  name: string;
  role: string;
  description: string;
  chips: string[];
};

export const MATERIALS: Material[] = [
  {
    id: "uyuni",
    brand: "Cosentino",
    name: "Uyuni — white technical surface",
    role: "Walls & intensive-use zones",
    description:
      "A white mineral surface, resistant to water and humidity, durable and fire-retardant. It brings purity and light, and suits areas of intensive use.",
    chips: ["#F2EDE4", "#E7E1D6"],
  },
  {
    id: "concrete-look",
    brand: "Marazzi",
    name: "Grande Concrete Look MNH2 — white",
    role: "Neutral continuous base",
    description:
      "A large-format tile with a light concrete effect. It creates a neutral, continuous base with very few joints, letting the other materials speak.",
    chips: ["#DBD7CE", "#CFC9BF"],
  },
  {
    id: "brickstone",
    brand: "Brickstone",
    name: "Rustique White",
    role: "Textured wall accents",
    description:
      "Thin white bricks nuanced with brown. Their patinated look gives texture and memory to the wall.",
    chips: ["#E6DCCC", "#B39A76"],
  },
  {
    id: "zellige",
    brand: "Zellige",
    name: "Argan Brown",
    role: "Craft accent — wet room",
    description:
      "A Tunisian reminder, a touch of craftsmanship laid over the white polished concrete. Like an isolated accent: in the spirit of ma (間), the void that surrounds it sets it off and gives the space its breath.",
    chips: ["#7B4A2A", "#9A6238"],
  },
  {
    id: "alfawood",
    brand: "Alfa Wood",
    name: "Worktop 10L Exclusive",
    role: "Main exhibition floor",
    description:
      "Covers the main floor of the exhibition space. Its dark tone and marked veins create a warm, sober base that makes the works and pale walls stand out. Continuous over the whole surface, it guides the visitor's path and gives the gallery a calm, contemplative atmosphere — an echo of the idea of ma.",
    chips: ["#3A2D23", "#57453A"],
  },
  {
    id: "whipped-cream",
    brand: "BEHR",
    name: "Whipped Cream DC-001",
    role: "Wall paint",
    description:
      "A very soft cream beige. It unifies the walls, warms the white surfaces and extends the natural light.",
    chips: ["#EFE7D6", "#E4DAC4"],
  },
  {
    id: "terrazzo",
    brand: "Terrazzo",
    name: "Light-grey terrazzo",
    role: "Linking texture",
    description:
      "A light-grey terrazzo scattered with large brick-red, ochre, taupe and black fragments, echoing the zellige, the patinated metal and the black hardware of the board. Inspired by the work of Slim Zarrouk, it brings a living, artisanal texture whose rhythm of fragments connects the whole palette.",
    chips: ["#D8D4CC", "#9C3E2E", "#C58955", "#201C18"],
  },
];

export type ProgrammeRow = {
  space: string;
  share: string;
  area: string;
  function: string;
  equipment: string;
};

export const PROGRAMME_RDC: ProgrammeRow[] = [
  {
    space: "Reception",
    share: "5 %",
    area: "15",
    function: "Orient visitors and host the first contact with the place.",
    equipment: "Desk · computer · storage and information stands",
  },
  {
    space: "Exhibition + relaxation zone",
    share: "50 %",
    area: "145",
    function:
      "Present artworks and let visitors discover them; offer a space to rest and contemplate.",
    equipment:
      "Display plinths and stands · hanging panels · directional lighting · artwork supports",
  },
  {
    space: "Storage",
    share: "5 %",
    area: "12",
    function: "Store exhibition material and equipment.",
    equipment: "Shelving · racks · storage cupboards",
  },
  {
    space: "Client WCs",
    share: "9 %",
    area: "25",
    function: "Provide visitors' sanitary comfort.",
    equipment: "Sanitary fixtures · washbasins · mirrors",
  },
  {
    space: "Conversation pit",
    share: "5 %",
    area: "12",
    function:
      "Encourage exchange, discussion and encounters in a friendly space.",
    equipment: "Circular benches",
  },
  {
    space: "Staff space",
    share: "5 %",
    area: "15",
    function: "Group the areas reserved for staff and internal management.",
    equipment: "Storage cupboards · changing room",
  },
  {
    space: "Multi-purpose room",
    share: "12 %",
    area: "36",
    function:
      "Host lectures, screenings, meetings and cultural events.",
    equipment:
      "Chairs · projection screen · presentation furniture · audiovisual equipment",
  },
  {
    space: "Workshop + café corner",
    share: "4 %",
    area: "12",
    function:
      "Host creative activities and offer a space of conviviality and sharing.",
    equipment:
      "Chairs · work tables · art-equipment storage · café tables and seating · service counter",
  },
  {
    space: "Terrace",
    share: "4 %",
    area: "17",
    function:
      "Extend the indoor spaces and offer meeting areas connected to the outside.",
    equipment: "Outdoor furniture",
  },
];

export const PROGRAMME_MEZZANINE: ProgrammeRow[] = [
  {
    space: "Exhibition + relaxation zone",
    share: "90 %",
    area: "84",
    function:
      "Present artworks and let visitors discover them; offer a space to rest and contemplate.",
    equipment:
      "Hanging panels · directional lighting · artwork supports",
  },
  {
    space: "Workshop",
    share: "10 %",
    area: "10",
    function:
      "Host creative activities and offer a space of conviviality and sharing.",
    equipment: "Chairs · work tables · art-equipment storage",
  },
];

export type Reference = {
  id: string;
  architect: string;
  project: string;
  keywords: { fr: string; en: string; text: string }[];
  influence: string;
  images: { src: string; w: number; h: number; alt: string }[];
  dark?: boolean;
};

export const REFERENCES: Reference[] = [
  {
    id: "menil",
    architect: "Renzo Piano",
    project: "La Menil Collection",
    keywords: [
      {
        fr: "Lumière",
        en: "Light",
        text: "Used as an architectural material to reveal volumes, guide the gaze and create atmospheres within the exhibition spaces.",
      },
      {
        fr: "Pureté",
        en: "Purity",
        text: "Expressed through the sobriety of forms, the simplicity of materials and a stripped-down architecture that leaves all the room to the works.",
      },
      {
        fr: "Transparence",
        en: "Transparency",
        text: "Translates the dialogue between spaces, natural light and the visual relations between inside and outside.",
      },
    ],
    influence:
      "Renzo Piano was also an important reference in the development of the project, particularly for his museum architecture and his handling of natural light. His roof system — designed to filter and diffuse zenithal light — inspired the design of MA's roofing, in order to create a controlled, soft lighting adapted to the display of the works.",
    images: [
      {
        src: "/images/menil-1.jpg",
        w: 800,
        h: 532,
        alt: "Menil Collection gallery hall with diffused zenithal light",
      },
      {
        src: "/images/menil-2.jpg",
        w: 1268,
        h: 1901,
        alt: "Menil Collection exhibition room, visitors contemplating a painting",
      },
      {
        src: "/images/menil-3.jpg",
        w: 908,
        h: 1210,
        alt: "Menil Collection corridor with long perspective",
      },
    ],
  },
  {
    id: "ando",
    architect: "Tadao Ando",
    project: "Church of the Light",
    keywords: [
      {
        fr: "Spiritualité",
        en: "Spirituality",
        text: "An architecture that invites contemplation and proposes an inner experience.",
      },
      {
        fr: "Sobriété",
        en: "Sobriety",
        text: "Raw materials and a stripped-down expression, where every detail finds its place.",
      },
      {
        fr: "Fluidité",
        en: "Fluidity",
        text: "Curved forms create visual continuity and naturally accompany the visitor's movement through the spaces.",
      },
    ],
    influence:
      "Tadao Ando deeply influenced my architectural thinking, notably through his use of raw concrete, natural light and the relationship between shadow and matter. His Church of the Light particularly inspired the way light can become a true architectural element, able to transform the perception and the experience of a space.",
    images: [
      {
        src: "/images/ando-1.jpg",
        w: 399,
        h: 501,
        alt: "Raw concrete wall crossed by a shaft of natural light",
      },
      {
        src: "/images/ando-2.jpg",
        w: 700,
        h: 700,
        alt: "Concrete interior with diagonal light on the floor",
      },
      {
        src: "/images/ando-3.jpg",
        w: 398,
        h: 502,
        alt: "Church of the Light — cross of light behind the altar",
      },
    ],
    dark: true,
  },
];

export type Drawing = {
  src: string;
  w: number;
  h: number;
  title: string;
  caption: string;
  wide?: boolean;
};

export const DRAWINGS: Drawing[] = [
  {
    src: "/images/plan-color-1.jpg",
    w: 2381,
    h: 3368,
    title: "Ground floor — spatial atmosphere",
    caption:
      "Furnished ground-floor plan: dark wooden exhibition floor, conversation pit, workshop and café corner. Watercolour site context.",
  },
  {
    src: "/images/plan-color-2.jpg",
    w: 2381,
    h: 3368,
    title: "Plan — site relationship",
    caption:
      "The gallery and its surroundings: the massing opens onto the exterior and the green landscape.",
  },
  {
    src: "/images/plan-rdc.jpg",
    w: 2381,
    h: 3368,
    title: "Plan RDC — 1/50",
    caption: "Ground floor: reception, exhibition, multi-purpose room, WCs, storage, staff, terrace.",
  },
  {
    src: "/images/plan-mezzanine.jpg",
    w: 2381,
    h: 3368,
    title: "Plan mezzanine — 1/50",
    caption: "Upper floor: exhibition and relaxation zone overlooking the double-height gallery, workshop.",
  },
  {
    src: "/images/coupes-aa-bb.jpg",
    w: 2381,
    h: 3368,
    title: "Sections A-A / B-B — 1/50",
    caption: "Vertical cuts through the double-height exhibition hall and the mezzanine.",
  },
  {
    src: "/images/coupes-cc-dd.jpg",
    w: 2381,
    h: 3368,
    title: "Sections C-C / D-D — 1/50",
    caption: "Transverse cuts: light shafts, roof structure and the conversation pit.",
  },
];

export const HERO_STATS = [
  { value: "290 m²", label: "Ground floor" },
  { value: "94 m²", label: "Mezzanine" },
  { value: "11", label: "Programme spaces" },
  { value: "7", label: "Materials & surfaces" },
];
