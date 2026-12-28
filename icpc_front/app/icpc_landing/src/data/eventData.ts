export type CampusId = "amritapuri" | "bengaluru" | "mysuru" | "coimbatore";

export interface CampusConfig {
  id: CampusId;
  name: string;
  region: string;
  heroVenue: string;
  dateRange: string;
  aboutParagraph: string;
  venue: {
    venueName: string;
    institutionDetails: string;
    addressLines: string[];
    travelNotes: { mode: string; detail: string }[];
    mapSummary: string;
    mapUrl: string;
  };
}

export interface NavItem {
  label: string;
  href: string;
}

export interface HighlightItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  iconName: "code" | "users" | "compass" | "globe" | "award";
}

export interface ScheduleEvent {
  id: string;
  dayLabel: string;
  datePlaceholder: string;
  timePlaceholder: string;
  title: string;
  titleOverrides?: Partial<Record<CampusId, string>>;
  locations: Partial<Record<CampusId, string>>;
  description: string;
  descriptionOverrides?: Partial<Record<CampusId, string>>;
  isFeatured?: boolean;
  featuredOverrides?: Partial<Record<CampusId, boolean>>;
  amritapuriOnly?: boolean;
  campuses?: CampusId[];
}

export interface SponsorItem {
  id: string;
  name: string;
  tier: string;
  logoSrc: string;
  websiteUrl: string;
  darkSurface?: boolean;
  logoSize?: "default" | "large";
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const SITE_META = {
  eventTitle: "ICPC",
  eventSubtitle: "ASIA WEST AMRITAPURI REGIONALS 2026",
  hostInstitution: "Amrita Vishwa Vidyapeetham",
  campuses: "Amritapuri | Bengaluru | Coimbatore | Mysuru",
  tagline: "Where top collegiate problem solvers across Asia West compete for the ICPC World Finals.",
  datePlaceholder: "December 31, 2026 – January 2, 2027",
  venuePlaceholder: "Amrita Vishwa Vidyapeetham, Amritapuri",
  registrationUrl: "#register",
  loginUrl: "#login",
  contactEmailPlaceholder: "icpc@am.amrita.edu",
};

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Schedule", href: "#schedule" },
  { label: "Venue", href: "#venue" },
  { label: "Sponsors", href: "#sponsors" },
  { label: "Contact", href: "#contact" },
];

export const ABOUT_CONTENT = {
  eyebrow: "Tradition of Excellence",
  heading: "About the Competition",
  lead: "The world’s premier collegiate algorithmic programming contest, uniting top Asia West university teams.",
  paragraphs: [
    "Hosted at Amrita Vishwa Vidyapeetham’s coastal Amritapuri campus, the 2026 Regionals bring together qualified teams to compete for a berth at the ICPC World Finals.",
  ],
  keyFacts: [
    { label: "Format", value: "3 Contestants · 1 Workstation" },
    { label: "Duration", value: "5-Hour Regional Contest" },
    { label: "Scale", value: "150+ Qualified Teams" },
    { label: "Host", value: "Amrita Vishwa Vidyapeetham" },
  ],
};

export const HIGHLIGHTS: HighlightItem[] = [
  {
    id: "competitive-programming",
    title: "Competitive Programming",
    subtitle: "Algorithmic Rigor",
    description: "Complex problems across graphs, DP, geometry, and combinatorics.",
    iconName: "code",
  },
  {
    id: "university-teams",
    title: "University Teams",
    subtitle: "Team Strategy",
    description: "Three students sharing one machine under strict time pressure.",
    iconName: "users",
  },
  {
    id: "problem-solving",
    title: "Problem Solving",
    subtitle: "Mathematical Depth",
    description: "Curated problem sets testing precision and optimal complexity.",
    iconName: "compass",
  },
  {
    id: "international-competition",
    title: "International Competition",
    subtitle: "World Finals Path",
    description: "Official Asia West regional site under the ICPC Foundation.",
    iconName: "globe",
  },
  {
    id: "technical-excellence",
    title: "Technical Excellence",
    subtitle: "Academic Heritage",
    description: "Supported by Amrita’s faculty and computing infrastructure.",
    iconName: "award",
  },
];

export const SCHEDULE_EVENTS: ScheduleEvent[] = [
  {
    id: "dec31-opening",
    dayLabel: "Dec 31",
    datePlaceholder: "31-12-2026",
    timePlaceholder: "09:30 - 10:00",
    title: "Opening & Icebreaker Games",
    locations: { amritapuri: "Workshop Area" },
    description: "Welcome session and team icebreaker activities.",
    amritapuriOnly: true,
  },
  {
    id: "dec31-activities",
    dayLabel: "Dec 31",
    datePlaceholder: "31-12-2026",
    timePlaceholder: "10:00 - 12:30",
    title: "8 Activities",
    locations: { amritapuri: "Activity Stations" },
    description: "2.5 hours, about 19 minutes each including rotation.",
    amritapuriOnly: true,
  },
  {
    id: "dec31-closing-game",
    dayLabel: "Dec 31",
    datePlaceholder: "31-12-2026",
    timePlaceholder: "12:30 - 13:00",
    title: "Closing Game & Debriefing",
    locations: { amritapuri: "Workshop Area" },
    description: "Wrap-up game and session debriefing.",
    amritapuriOnly: true,
  },
  {
    id: "dec31-party-booth",
    dayLabel: "Dec 31",
    datePlaceholder: "31-12-2026",
    timePlaceholder: "19:30",
    title: "Party Booth Opens",
    locations: { amritapuri: "Annapurneswari Hall" },
    description: "Evening celebration booth opens.",
    amritapuriOnly: true,
  },
  {
    id: "dec31-dinner",
    dayLabel: "Dec 31",
    datePlaceholder: "31-12-2026",
    timePlaceholder: "20:00 - 21:30",
    title: "Dinner",
    locations: { amritapuri: "Annapurneswari Hall" },
    description: "Evening dinner service.",
    amritapuriOnly: true,
  },
  {
    id: "dec31-dj-party",
    dayLabel: "Dec 31",
    datePlaceholder: "31-12-2026",
    timePlaceholder: "20:30 - 23:30",
    title: "DJ Party",
    locations: { amritapuri: "Annapurneswari Hall" },
    description: "Music and New Year Eve celebration.",
    isFeatured: true,
    amritapuriOnly: true,
  },
  {
    id: "dec31-fireworks-prep",
    dayLabel: "Dec 31",
    datePlaceholder: "31-12-2026",
    timePlaceholder: "23:00 - 23:45",
    title: "Fireworks Preparation",
    locations: { amritapuri: "Ground" },
    description: "Staging and safety setup ahead of midnight.",
    amritapuriOnly: true,
  },
  {
    id: "dec31-firecracker",
    dayLabel: "Dec 31",
    datePlaceholder: "31-12-2026",
    timePlaceholder: "23:45 - 00:00",
    title: "Firecracker Display",
    locations: { amritapuri: "Ground" },
    description: "Midnight countdown and firecracker display.",
    isFeatured: true,
    amritapuriOnly: true,
  },
  {
    id: "day0-coimbatore-dj-party",
    dayLabel: "Day 0",
    datePlaceholder: "31-12-2026",
    timePlaceholder: "20:00 - 01:00",
    title: "DJ Party & Banquet dinner",
    locations: { coimbatore: "University Ground" },
    description: "DJ party, banquet dinner, and New Year Eve celebration.",
    isFeatured: true,
    campuses: ["coimbatore"],
  },
  {
    id: "day1-arrival",
    dayLabel: "Day 1",
    datePlaceholder: "01-01-2027",
    timePlaceholder: "08:00 - 11:30",
    title: "Team Arrival & Campus Entry",
    locations: {
      amritapuri: "Main Campus Entry",
      coimbatore: "Main Campus Entry",
    },
    description: "Official arrival and campus entry for regional teams.",
  },
  {
    id: "day1-helpdesk",
    dayLabel: "Day 1",
    datePlaceholder: "01-01-2027",
    timePlaceholder: "09:00 - 13:00",
    title: "Help Desk",
    locations: {
      amritapuri: "Front lobby",
      coimbatore: "Sandeepani Hall, Ground floor, Academic Block 2 (AB2)",
    },
    description: "Participant assistance and registration support.",
  },
  {
    id: "day1-trds",
    dayLabel: "Day 1",
    datePlaceholder: "01-01-2027",
    timePlaceholder: "09:00 - 13:00",
    title: "TRDS Counter",
    locations: {
      amritapuri: "TBA",
      coimbatore: "Sandeepani Hall, Ground floor, Academic Block 2 (AB2)",
    },
    description: "Team Reference Document submission and verification.",
  },
  {
    id: "day1-lounge",
    dayLabel: "Day 1",
    datePlaceholder: "01-01-2027",
    timePlaceholder: "—",
    title: "Lounge Area",
    locations: {
      amritapuri: "Front Area near lift",
      coimbatore: "—",
    },
    description: "Designated waiting and team lounge area.",
  },
  {
    id: "day1-goodies",
    dayLabel: "Day 1",
    datePlaceholder: "01-01-2027",
    timePlaceholder: "09:00 - 13:00",
    title: "Goodie Distribution",
    locations: {
      amritapuri: "Amriteshwari Hall",
      coimbatore: "Sandeepani Hall, Ground floor, Academic Block 2 (AB2)",
    },
    description: "Distribution of participant kits and official regional merchandise.",
  },
  {
    id: "day1-photobooth",
    dayLabel: "Day 1",
    datePlaceholder: "01-01-2027",
    timePlaceholder: "09:30 - 13:30",
    title: "Photo Booth & Media Coverage",
    locations: { amritapuri: "Registration Lobby" },
    description: "Official team portraits and media coverage.",
  },
  {
    id: "day1-lunch",
    dayLabel: "Day 1",
    datePlaceholder: "01-01-2027",
    timePlaceholder: "14:00 - 15:00",
    title: "Lunch Break",
    locations: {
      amritapuri: "Designated Dining Area",
      coimbatore: "Respective hostel messes",
    },
    description: "Afternoon lunch break for contestants and coaches.",
  },
  {
    id: "day1-opening",
    dayLabel: "Day 1",
    datePlaceholder: "01-01-2027",
    timePlaceholder: "15:30 - 17:00",
    title: "Opening Ceremony",
    locations: {
      amritapuri: "Acharya Hall",
      coimbatore: "Sandeepani Hall, Ground floor, Academic Block 2 (AB2)",
    },
    description: "Official inaugural ceremony and regional address.",
    isFeatured: true,
  },
  {
    id: "day1-practice",
    dayLabel: "Day 1",
    datePlaceholder: "01-01-2027",
    timePlaceholder: "17:00 - 18:00",
    title: "Practice Contest / System Familiarisation",
    locations: {
      amritapuri: "Contest Labs",
      coimbatore: "Computer Labs (Ground & 1st floor), AB2",
    },
    description: "Workstation, compiler, and judge system familiarisation.",
    isFeatured: true,
  },
  {
    id: "day1-refreshments",
    dayLabel: "Day 1",
    datePlaceholder: "01-01-2027",
    timePlaceholder: "18:00 - 19:00",
    title: "Free Time & Refreshments",
    locations: { amritapuri: "Campus" },
    description: "Evening break and refreshments across campus.",
  },
  {
    id: "day1-banquet",
    dayLabel: "Day 1",
    datePlaceholder: "01-01-2027",
    timePlaceholder: "19:00 - 21:00",
    title: "Banquet Dinner & Cultural Interaction",
    titleOverrides: {
      coimbatore: "Dinner",
    },
    locations: {
      amritapuri: "Banquet Hall",
      coimbatore: "Respective hostel messes",
    },
    description: "Official banquet dinner and cultural exchange.",
    descriptionOverrides: {
      coimbatore: "Evening dinner service.",
    },
    isFeatured: true,
    featuredOverrides: {
      coimbatore: false,
    },
  },
  {
    id: "day2-breakfast",
    dayLabel: "Day 2",
    datePlaceholder: "02-01-2027",
    timePlaceholder: "08:00 - 08:30",
    title: "Breakfast",
    locations: {
      amritapuri: "Dining Area",
      coimbatore: "Respective hostel messes",
    },
    description: "Morning breakfast prior to contest reporting.",
  },
  {
    id: "day2-reporting",
    dayLabel: "Day 2",
    datePlaceholder: "02-01-2027",
    timePlaceholder: "08:30 - 09:15",
    title: "Participant Reporting & Seating",
    locations: {
      amritapuri: "Contest Labs",
      coimbatore: "Computer Labs (Ground & 1st floor), AB2",
    },
    description: "Team reporting and workstation seating.",
  },
  {
    id: "day2-instructions",
    dayLabel: "Day 2",
    datePlaceholder: "02-01-2027",
    timePlaceholder: "09:15 - 09:30",
    title: "Final Contest Instructions",
    locations: {
      amritapuri: "Contest Labs",
      coimbatore: "Computer Labs (Ground & 1st floor), AB2",
    },
    description: "Pre-contest briefing and rules confirmation.",
  },
  {
    id: "day2-contest",
    dayLabel: "Day 2",
    datePlaceholder: "02-01-2027",
    timePlaceholder: "09:30 - 14:30",
    title: "Main ICPC Contest (5 Hours)",
    locations: {
      amritapuri: "Contest Labs",
      coimbatore: "Computer Labs (Ground & 1st floor), AB2",
    },
    description: "Five-hour official ICPC Asia West Amritapuri Regional Contest.",
    isFeatured: true,
  },
  {
    id: "day2-lunch",
    dayLabel: "Day 2",
    datePlaceholder: "02-01-2027",
    timePlaceholder: "14:30 - 15:30",
    title: "Lunch Break",
    locations: {
      amritapuri: "Dining Area",
      coimbatore: "Respective hostel messes",
    },
    description: "Post-contest lunch break.",
  },
  {
    id: "day2-assembly",
    dayLabel: "Day 2",
    datePlaceholder: "02-01-2027",
    timePlaceholder: "15:30 - 16:00",
    title: "Auditorium Preparation & Participant Assembly",
    locations: {
      amritapuri: "Main Auditorium",
      coimbatore: "Amriteshwari Hall, 1st floor, Convention Centre",
    },
    description: "Assembly of teams, coaches, and guests for the closing session.",
  },
  {
    id: "day2-closing",
    dayLabel: "Day 2",
    datePlaceholder: "02-01-2027",
    timePlaceholder: "16:00 - 17:30",
    title: "Closing Ceremony & Awards",
    locations: {
      amritapuri: "Main Auditorium",
      coimbatore: "Amriteshwari Hall, 1st floor, Convention Centre",
    },
    description: "Final standings reveal, medal presentation, and awards.",
    isFeatured: true,
  },
  {
    id: "day2-media",
    dayLabel: "Day 2",
    datePlaceholder: "02-01-2027",
    timePlaceholder: "17:30 - 18:00",
    title: "Media Interaction & Photography",
    locations: {
      amritapuri: "Stage / Lobby",
      coimbatore: "Amriteshwari Hall, 1st floor, Convention Centre",
    },
    description: "Winner portraits and post-ceremony media interaction.",
  },
];

export function getScheduleLocation(
  event: ScheduleEvent,
  campusId: CampusId | null
): string | null {
  const activeCampus = campusId ?? "amritapuri";
  return event.locations[activeCampus] ?? null;
}

export const VENUE_CONTENT = {
  eyebrow: "Host Campus",
  heading: "Venue & Location",
  venueName: "Amrita Vishwa Vidyapeetham, Amritapuri",
  institutionDetails:
    "Set along Kerala’s tranquil backwaters, the Amritapuri campus features modern computing labs, auditoriums, and residential facilities.",
  addressLines: [
    "Amriteswari Hall & School of Computing",
    "Clappana P.O., Vallikavu, Kollam",
    "Kerala — 690525, India",
  ],
  travelNotes: [
    {
      mode: "Rail",
      detail: "Kayamkulam Jn (12 km) & Karunagappally (10 km).",
    },
    {
      mode: "Air",
      detail: "Thiruvananthapuram (TRV) & Cochin (COK) airports.",
    },
    {
      mode: "Stay",
      detail: "On-campus hostel & guest lodging for confirmed teams.",
    },
  ],
};

export const CAMPUS_OPTIONS: CampusConfig[] = [
  {
    id: "amritapuri",
    name: "Amritapuri",
    region: "Kollam, Kerala",
    heroVenue: "Amrita Vishwa Vidyapeetham, Amritapuri",
    dateRange: "December 31, 2026 – January 2, 2027",
    aboutParagraph:
      "Hosted at Amrita Vishwa Vidyapeetham’s coastal Amritapuri campus, the 2026 Regionals bring together qualified teams to compete for a berth at the ICPC World Finals.",
    venue: {
      venueName: "Amrita Vishwa Vidyapeetham, Amritapuri",
      institutionDetails:
        "Set along Kerala’s tranquil backwaters, the Amritapuri campus features modern computing labs, auditoriums, and residential facilities.",
      addressLines: [
        "Amriteswari Hall & School of Computing",
        "Clappana P.O., Vallikavu, Kollam",
        "Kerala — 690525, India",
      ],
      travelNotes: [
        {
          mode: "Rail",
          detail: "Kayamkulam Jn (12 km) & Karunagappally (10 km).",
        },
        {
          mode: "Air",
          detail: "Thiruvananthapuram (TRV) & Cochin (COK) airports.",
        },
        {
          mode: "Stay",
          detail: "On-campus hostel & guest lodging for confirmed teams.",
        },
      ],
      mapSummary: "Amrita Vishwa Vidyapeetham, Amritapuri, Kollam, Kerala.",
      mapUrl: "https://maps.google.com/?q=Amrita+Vishwa+Vidyapeetham+Amritapuri",
    },
  },
  {
    id: "bengaluru",
    name: "Bengaluru",
    region: "Bengaluru, Karnataka",
    heroVenue: "Amrita Vishwa Vidyapeetham, Bengaluru",
    dateRange: "January 1 – January 2, 2027",
    aboutParagraph:
      "Hosted at Amrita Vishwa Vidyapeetham’s Bengaluru campus in India’s technology hub, the 2026 Regionals bring together qualified teams to compete for a berth at the ICPC World Finals.",
    venue: {
      venueName: "Amrita Vishwa Vidyapeetham, Bengaluru",
      institutionDetails:
        "Located in Kasavanahalli off Sarjapur Road, the Bengaluru campus offers high-capacity computing laboratories, seminar halls, and team hospitality facilities.",
      addressLines: [
        "Amrita School of Computing",
        "Kasavanahalli, Carmelaram P.O., Bengaluru",
        "Karnataka — 560035, India",
      ],
      travelNotes: [
        {
          mode: "Rail",
          detail: "KSR Bengaluru City (21 km) & Carmelaram Station (4 km).",
        },
        {
          mode: "Air",
          detail: "Kempegowda International Airport (BLR) — ~48 km.",
        },
        {
          mode: "Stay",
          detail: "On-campus guest quarters & nearby partner accommodations.",
        },
      ],
      mapSummary: "Amrita Vishwa Vidyapeetham, Kasavanahalli, Bengaluru, Karnataka.",
      mapUrl: "https://maps.google.com/?q=Amrita+Vishwa+Vidyapeetham+Bengaluru",
    },
  },
  {
    id: "mysuru",
    name: "Mysuru",
    region: "Mysuru, Karnataka",
    heroVenue: "Amrita Vishwa Vidyapeetham, Mysuru",
    dateRange: "January 1 – January 2, 2027",
    aboutParagraph:
      "Hosted at Amrita Vishwa Vidyapeetham’s Mysuru campus in the cultural capital of Karnataka, the 2026 Regionals bring together qualified teams to compete for a berth at the ICPC World Finals.",
    venue: {
      venueName: "Amrita Vishwa Vidyapeetham, Mysuru",
      institutionDetails:
        "Situated in Bogadi II Stage, the Mysuru campus provides dedicated algorithmic contest labs, auditorium spaces, and calm residential surroundings.",
      addressLines: [
        "Amrita School of Computing",
        "#114, 7th Cross, Bogadi II Stage, Mysuru",
        "Karnataka — 570026, India",
      ],
      travelNotes: [
        {
          mode: "Rail",
          detail: "Mysuru Junction Railway Station (8 km).",
        },
        {
          mode: "Air",
          detail: "Mysuru Airport (MYQ, 18 km) & Bengaluru Airport (BLR).",
        },
        {
          mode: "Stay",
          detail: "On-campus hostel blocks & city lodging for visiting teams.",
        },
      ],
      mapSummary: "Amrita Vishwa Vidyapeetham, Bogadi, Mysuru, Karnataka.",
      mapUrl: "https://maps.google.com/?q=Amrita+Vishwa+Vidyapeetham+Mysuru",
    },
  },
  {
    id: "coimbatore",
    name: "Coimbatore",
    region: "Coimbatore, Tamil Nadu",
    heroVenue: "Amrita Vishwa Vidyapeetham, Coimbatore",
    dateRange: "January 1 – January 2, 2027",
    aboutParagraph:
      "Hosted at Amrita Vishwa Vidyapeetham’s scenic Ettimadai headquarters in Coimbatore, the 2026 Regionals bring together qualified teams to compete for a berth at the ICPC World Finals.",
    venue: {
      venueName: "Amrita Vishwa Vidyapeetham, Coimbatore",
      institutionDetails:
        "Nestled at the foothills of the Western Ghats in Ettimadai, the flagship Coimbatore campus features expansive computing centers, auditoriums, and residential hostels.",
      addressLines: [
        "Amrita School of Computing",
        "Amritanagar, Ettimadai, Coimbatore",
        "Tamil Nadu — 641112, India",
      ],
      travelNotes: [
        {
          mode: "Rail",
          detail: "Ettimadai Station (2 km) & Coimbatore Jn (20 km).",
        },
        {
          mode: "Air",
          detail: "Coimbatore International Airport (CJB) — ~32 km.",
        },
        {
          mode: "Stay",
          detail: "On-campus residential hostels & guest house for teams.",
        },
      ],
      mapSummary: "Amrita Vishwa Vidyapeetham, Ettimadai, Coimbatore, Tamil Nadu.",
      mapUrl: "https://maps.google.com/?q=Amrita+Vishwa+Vidyapeetham+Coimbatore",
    },
  },
];

export function getCampusConfig(campusId: CampusId | null): CampusConfig | null {
  if (!campusId) return null;
  return CAMPUS_OPTIONS.find((campus) => campus.id === campusId) ?? null;
}

export const SPONSORS: SponsorItem[] = [
  {
    id: "jane-street",
    name: "Jane Street",
    tier: "ICPC TITANIUM MULTI-REGIONAL SPONSOR",
    logoSrc: "/images/logos/jane-street.png",
    websiteUrl: "https://www.janestreet.com/",
    darkSurface: false,
    logoSize: "large",
  },
  {
    id: "jetbrains",
    name: "JetBrains",
    tier: "ICPC GLOBAL SPONSOR PROGRAMMING TOOLS",
    logoSrc: "/images/logos/jetbrains.png",
    websiteUrl:
      "https://www.jetbrains.com/icpc/?utm_campaign=sponsor&utm_medium=email&utm_source=icpc",
    darkSurface: true,
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "faq-eligibility",
    question: "Who is eligible to participate?",
    answer:
      "Enrolled university students meeting ICPC eligibility rules who qualify via the Asia West Preliminary Round (3 contestants + 1 coach per team).",
  },
  {
    id: "faq-registration",
    question: "How do teams confirm their regional slot?",
    answer:
      "Coaches register on icpc.global and complete site confirmation on the Amritapuri portal after preliminary results.",
  },
  {
    id: "faq-environment",
    question: "Which languages and IDEs are supported?",
    answer:
      "C++20, Java, Python 3, and Kotlin on standardized Linux workstations with VS Code, CLion, and IntelliJ IDEA.",
  },
  {
    id: "faq-materials",
    question: "Are printed reference materials allowed?",
    answer:
      "Yes, up to 25 pages of printed Team Reference Document (TRD) per team. Electronic devices are prohibited.",
  },
];
