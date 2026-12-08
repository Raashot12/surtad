// All site copy and data in one place. Square-bracketed values are placeholders
// the business still has to fill in (they were placeholders in the design too).

export type Trade = "furniture" | "aluminium";
export type Space = "homes" | "offices" | "shops";

export const WHATSAPP_NUMBER = "234XXXXXXXXXX";
export const PHONE_HREF = "tel:+234XXXXXXXXXX";
export const EMAIL_HREF = "mailto:hello@example.com";
export const DEFAULT_WA_TEXT = "Hello SURTAD, I need a quote";

export const waLink = (text: string = DEFAULT_WA_TEXT) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

export const TRADE_LABEL: Record<Trade, string> = {
  furniture: "Furniture",
  aluminium: "Aluminium and glass",
};

export interface Photo {
  src: string;
  alt: string;
  /** an illustrative image, not a finished SURTAD job */
  example?: boolean;
}

/* ---------- Home: hero doors ---------- */

export interface Door extends Photo {
  key: Trade;
  title: string;
  items: string;
}

export const doors: Door[] = [
  {
    key: "furniture",
    title: "Furniture",
    items:
      "Kitchen cabinets, wardrobes, beds, sofas, TV units, office desks, church pews and classroom furniture.",
    src: "/images/work/bed-buttoned-headboard.jpg",
    alt: "Upholstered bed with a buttoned, winged headboard made by SURTAD",
  },
  {
    key: "aluminium",
    title: "Aluminium and glass",
    items:
      "Sliding, casement and projected windows, doors, office partitions, handrails, shower glass and ACP cladding.",
    src: "/images/examples/house-front.jpg",
    alt: "Example of a two-storey house front with black aluminium windows and glass doors",
    example: true,
  },
];

export const promises = [
  "Site visit and measurement",
  "Written, itemised quotes",
  "Installed by our own team",
];

/* ---------- Home: services ---------- */

export interface Service extends Photo {
  title: string;
  text: string;
}

export const services: Record<Trade, Service[]> = {
  furniture: [
    { title: "Kitchen cabinets", text: "Wall and base units built to fit your kitchen, in the colour and finish you choose.", src: "/images/work/kitchen-orange-gloss.jpg", alt: "Orange gloss kitchen cabinets installed by SURTAD" },
    { title: "Wardrobes", text: "Built-in wardrobes with shelves, hanging space and drawers, sized to your wall.", src: "/images/work/wardrobe-fitting.jpg", alt: "Built-in wardrobe being fitted by SURTAD" },
    { title: "Sofas and TV units", text: "L-shaped sofas, sofa sets, TV wall units and centre tables for your living room.", src: "/images/work/tv-wall-unit.jpg", alt: "Wall-mounted TV unit with a slatted wood-effect panel" },
    { title: "Beds", text: "Upholstered and panelled beds, headboards and bedside drawers.", src: "/images/work/bed-panelled-headboard.jpg", alt: "Bed with a padded panel headboard and storage drawers" },
    { title: "Dining sets", text: "Dining tables with upholstered chairs, from four to eight seats.", src: "/images/work/dining-six-chair.jpg", alt: "Six-chair dining set with upholstered chairs" },
    { title: "Office tables and bookshelves", text: "Desks, office tables, bookshelves and reception counters.", src: "/images/examples/office-desk.jpg", alt: "Example of a wood-effect office desk with a matching bookshelf", example: true },
  ],
  aluminium: [
    { title: "Windows", text: "Sliding, casement and projected windows with clear, tinted or reflective glass, nets and burglary proof.", src: "/images/examples/sliding-window.jpg", alt: "Example of a black aluminium sliding window in a living room", example: true },
    { title: "Doors", text: "Aluminium and glass doors for entrances, balconies and shopfronts.", src: "/images/examples/sliding-doors.jpg", alt: "Example of black aluminium sliding doors opening onto a balcony", example: true },
    { title: "Office partitions", text: "Glass and aluminium partitions that divide space without blocking light.", src: "/images/examples/office-partition.jpg", alt: "Example of a glass meeting room with silver aluminium frames and a frosted band", example: true },
    { title: "Handrails and balustrades", text: "For stairs, balconies and terraces, in glass or aluminium.", src: "/images/examples/glass-balustrade.jpg", alt: "Example of a staircase with a glass balustrade and steel handrail", example: true },
    { title: "Shower cubicles and frameless glass", text: "Shower screens, glass doors and frameless glass panels.", src: "/images/examples/shower-cubicle.jpg", alt: "Example of a frameless glass shower cubicle", example: true },
    { title: "ACP cladding", text: "ACP (Alucobond) panels for building fronts, fascias and signage.", src: "/images/examples/acp-cladding.jpg", alt: "Example of a commercial building clad in grey ACP panels", example: true },
  ],
};

export const serviceIntro: Record<Trade, string> = {
  furniture:
    "Made in our workshop to your measurements. The photos show furniture we have built and installed, except where marked as an example.",
  aluminium:
    "Examples of the aluminium and glass work we fabricate and install. Every quote states the profile, glass type and thickness in writing.",
};

/* ---------- Window studio ---------- */

export const windowTypes = { sliding: "Sliding", casement: "Casement", projected: "Projected" } as const;
export type WindowType = keyof typeof windowTypes;

export const finishes = {
  silver: { label: "Silver", frame: "#c3c6c9", handle: "#8d9094" },
  black: { label: "Black", frame: "#262626", handle: "#5a5a5a" },
  white: { label: "White", frame: "#f4f4f2", handle: "#b9b9b5" },
  bronze: { label: "Bronze", frame: "#5c4332", handle: "#2e2119" },
  gold: { label: "Gold", frame: "#c7a867", handle: "#8a6f37" },
} as const;
export type Finish = keyof typeof finishes;

export const glasses = {
  clear: { label: "Clear", tint: "#cfe1e8" },
  tinted: { label: "Tinted", tint: "#4e5559" },
  reflective: { label: "Reflective", tint: "#7f98a8" },
  frosted: { label: "Frosted", tint: "#e3e8ea" },
} as const;
export type Glass = keyof typeof glasses;

/* ---------- Projects ---------- */

export interface Project extends Photo {
  id: number;
  title: string;
  trades: Trade[];
  space: Space;
  short: string;
  /** one-line caption used on the home page */
  meta: string;
  scope: string;
  materials: string;
}

export const projects: Project[] = [
  { id: 1, title: "TV wall unit with slatted panel", trades: ["furniture"], space: "homes", short: "Wood-effect wall panel with a black floating cabinet and shelf.", meta: "Wood-effect wall panel, black cabinet and shelf. [Area], [Year]", scope: "TV wall panel, cabinet and shelf", materials: "Wood-effect panel, black finish [confirm boards]", src: "/images/work/tv-wall-unit.jpg", alt: "Wall-mounted TV unit with a slatted wood-effect panel" },
  { id: 2, title: "Casement windows for a duplex", trades: ["aluminium"], space: "homes", short: "Black casement windows with reflective glass and insect nets.", meta: "Black frames, reflective glass and insect nets.", scope: "Casement windows across both floors", materials: "Black aluminium frames, reflective glass, insect nets", src: "/images/examples/duplex-casement.jpg", alt: "Example of a duplex with black aluminium casement windows, two of them open", example: true },
  { id: 3, title: "Kitchen cabinets in orange gloss", trades: ["furniture"], space: "homes", short: "Wall and base units with white accent doors and a stone-look worktop.", meta: "Wall and base units with white accent doors. [Area], [Year]", scope: "Wall and base kitchen units", materials: "Orange gloss and white doors [confirm boards and worktop]", src: "/images/work/kitchen-orange-gloss.jpg", alt: "Orange gloss kitchen cabinets" },
  { id: 4, title: "Office partitions and workstations", trades: ["aluminium", "furniture"], space: "offices", short: "Glass meeting rooms in black frames, plus desks for an open-plan floor.", meta: "Black-framed glass meeting rooms with open-plan desks.", scope: "Glass meeting rooms and open-plan workstations", materials: "Black aluminium frames, glass with a frosted band, wood-effect desks", src: "/images/examples/office-workstations.jpg", alt: "Example of an office with glass meeting rooms and wood-effect workstations", example: true },
  { id: 5, title: "Upholstered bed with buttoned headboard", trades: ["furniture"], space: "homes", short: "Winged, buttoned headboard with matching bedside drawers.", meta: "Winged headboard and matching bedside drawers. [Area], [Year]", scope: "Bed frame, headboard, bedside drawers", materials: "Upholstered fabric, laminate drawers [confirm]", src: "/images/work/bed-buttoned-headboard.jpg", alt: "Upholstered bed with buttoned headboard" },
  { id: 6, title: "Shopfront doors and ACP signage", trades: ["aluminium"], space: "shops", short: "Glass double doors and display glazing with an ACP fascia above.", meta: "Glass double doors, aluminium frames and an ACP fascia.", scope: "Entrance doors, display glazing, fascia", materials: "Silver aluminium frames, clear glass, grey ACP panels", src: "/images/examples/shopfront.jpg", alt: "Example of a glass shopfront with an ACP fascia above", example: true },
  { id: 7, title: "L-shaped sofa with piping", trades: ["furniture"], space: "homes", short: "Charcoal fabric sofa with contrast piping and a white centre table.", meta: "Charcoal fabric with contrast piping. [Area], [Year]", scope: "L-shaped sofa, centre table", materials: "Charcoal fabric, white gloss table [confirm]", src: "/images/work/sofa-charcoal-piping.jpg", alt: "Charcoal L-shaped sofa with a white centre table" },
  { id: 8, title: "Glass-top centre table", trades: ["furniture"], space: "homes", short: "Frosted glass top on a wood-effect base with a drawer and shelf.", meta: "Frosted glass top, drawer and open shelf. [Area], [Year]", scope: "Centre table and side table", materials: "Frosted glass, wood-effect laminate, chrome legs", src: "/images/work/glass-top-centre-table.jpg", alt: "Centre table with a frosted glass top" },
  { id: 9, title: "Built-in wardrobe", trades: ["furniture"], space: "homes", short: "Wardrobe carcass with shelves and a drawer, photographed during fitting.", meta: "Shelves, hanging space and a drawer. [Area], [Year]", scope: "Built-in wardrobe", materials: "Wood-effect laminate [confirm]", src: "/images/work/wardrobe-fitting.jpg", alt: "Built-in wardrobe during fitting" },
  { id: 10, title: "Six-chair dining set", trades: ["furniture"], space: "homes", short: "Dark wood table with high-back upholstered chairs.", meta: "Dark wood table, upholstered chairs. [Area], [Year]", scope: "Dining table and six chairs", materials: "Dark wood finish, upholstered chairs [confirm]", src: "/images/work/dining-six-chair.jpg", alt: "Six-chair dining set with upholstered chairs" },
  { id: 11, title: "L-shaped sofa and armchair", trades: ["furniture"], space: "homes", short: "Navy fabric sofa set with patterned cushions.", meta: "Navy fabric with patterned cushions. [Area], [Year]", scope: "L-shaped sofa, armchair, cushions", materials: "Navy fabric [confirm]", src: "/images/work/sofa-navy-armchair.jpg", alt: "Navy L-shaped sofa and armchair with patterned cushions" },
  { id: 12, title: "Bed with panelled headboard", trades: ["furniture"], space: "homes", short: "Padded headboard panels and storage drawers in the base.", meta: "Padded headboard panels and storage drawers. [Area], [Year]", scope: "Bed frame with drawers, headboard", materials: "Padded panels, dark frame [confirm]", src: "/images/work/bed-panelled-headboard.jpg", alt: "Bed with padded headboard panels" },
];

/** the nine shown on the home page, in the design's order */
export const recentProjectIds = [1, 3, 5, 7, 8, 12, 2, 4, 6];

export const spaceOptions: { key: Space | "all"; label: string }[] = [
  { key: "all", label: "All spaces" },
  { key: "homes", label: "Homes" },
  { key: "offices", label: "Offices" },
  { key: "shops", label: "Shops" },
];

/* ---------- Process, team, FAQ, contact ---------- */

export const steps = [
  { title: "Talk to us", text: "Message us on WhatsApp, call, or use the quote form. Photos and rough sizes help." },
  { title: "Site visit and measurement", text: "We visit to measure and talk through options, so the quote matches your space." },
  { title: "Written quote", text: "Itemised, with profiles, glass thickness and finishes stated, so you can compare like for like." },
  { title: "Workshop production", text: "Once you approve, we build in our workshop and send progress photos on WhatsApp." },
  { title: "Installation", text: "Our own team delivers, installs and cleans up." },
  { title: "Aftercare", text: "5-year warranty on workmanship. Call us if anything needs adjusting." },
];

export const clients = ["Homes", "Offices", "Churches and event centres", "Schools", "Shops", "Warehouses"];

export const facts = [
  { k: "Founded", v: "2017" },
  { k: "Projects completed", v: "8" },
  { k: "Warranty", v: "5 years" },
  // CAC registration: not registered yet. Add { k: "CAC registration", v: "RC ..." } once it is.
];

export const faqs = [
  { q: "Do you come to measure before quoting?", a: "Yes. We visit, measure and talk through options before we send a written quote. [Say whether the visit is free and which areas you cover.]" },
  { q: "Can you do the furniture and the aluminium on the same job?", a: "Yes, that's what we're set up for: one measurement, one schedule and one team for your built-in furniture, windows, doors and partitions." },
  { q: "Which glass and profiles do you use?", a: "It depends on the job and budget. Every quote names the profile, the glass type and thickness (for example 5 mm reflective) and whether nets or burglary proof are included." },
  { q: "How long does a job take?", a: "[Typical lead times, for example for a set of windows, a kitchen, and an office fit-out.]" },
  { q: "Is installation included?", a: "[Confirm whether installation is included in your quotes, and any exceptions.]" },
  { q: "How do I pay?", a: "[Your deposit and payment terms.]" },
];

export const contacts = [
  { kind: "chat", title: "Chat on WhatsApp", text: "[WhatsApp number]. Send photos and sizes any time.", href: waLink() },
  { kind: "phone", title: "Call us", text: "[Phone number], [opening hours].", href: PHONE_HREF },
  { kind: "pin", title: "Visit the workshop", text: "[Workshop address]. See finishes and samples.", href: "/quote" },
] as const;

/* ---------- Navigation ---------- */

export type NavKey = "home" | "studio" | "projects" | "quote";

export const navLinks: { key: NavKey; label: string; hint: string; href: string }[] = [
  { key: "home", label: "Services", hint: "Furniture, aluminium and glass", href: "/" },
  { key: "studio", label: "Window studio", hint: "Design your window", href: "/#studio" },
  { key: "projects", label: "Projects", hint: "Jobs we have built", href: "/projects" },
  { key: "quote", label: "Contact", hint: "Quotes, site visits and directions", href: "/quote" },
];

/* ---------- Quote form ---------- */

export const quoteFurniture = ["Kitchen cabinets", "Wardrobes", "Sofas or TV units", "Beds", "Dining sets", "Office furniture"];
export const quoteAluminium = ["Windows", "Doors", "Office partitions", "Handrails or shower glass", "ACP cladding", "Something else"];
export const quoteBudgets = ["Under ₦500k", "₦500k to ₦2M", "₦2M to ₦5M", "₦5M to ₦15M", "Over ₦15M", "Not sure yet"];
export const quoteWhen = {
  asap: "As soon as possible",
  month: "Within a month",
  quarter: "In 1 to 3 months",
  planning: "Just planning for now",
} as const;
export type QuoteWhen = keyof typeof quoteWhen;
export const replyPrefs = { whatsapp: "WhatsApp", call: "Call", email: "Email" } as const;
export type ReplyPref = keyof typeof replyPrefs;

export const quoteNextSteps = [
  { title: "We reply", text: "On WhatsApp or by phone within [reply time], to ask any questions." },
  { title: "We visit and measure", text: "[Say whether the visit is free and which areas you cover.]" },
  { title: "You get a written quote", text: "Itemised, with materials and finishes stated, usually within [quote turnaround]." },
];
