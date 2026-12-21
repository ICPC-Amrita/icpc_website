import {
  Binary,
  Telescope,
  Stethoscope,
  Sprout,
  Droplets,
  Flame,
  Landmark,
  Music,
  Compass,
  Scale,
  Brain,
  Sparkles,
  type LucideIcon,
} from "lucide-react";

export interface MonthPlate {
  number: string;
  roman: string;
  month: string;
  short: string;
  title: string;
  subtitle: string;
  discipline: string;
  assetHint: string;
  icon: LucideIcon;
  paragraphs: string[];
  whyItMatters: string;
  challenge: string;
}

export const monthsData: MonthPlate[] = [
  {
    number: "01",
    roman: "I",
    month: "January",
    short: "JAN",
    title: "Rules, Patterns and Algorithms",
    subtitle: "Pāṇini, Piṅgala and the science of patterns",
    discipline: "Grammar & Combinatorics",
    assetHint: "/calendar-2027/01-january.png",
    icon: Binary,
    paragraphs: [
      "Long before computer programming became a discipline, scholars in India were exploring the structure of language, patterns and formal systems.",
      "Pāṇini's Aṣṭādhyāyī presented an extraordinarily systematic approach to Sanskrit grammar through a compact set of rules. Piṅgala's work on prosody explored patterns in poetic metres, including combinations that can be studied mathematically.",
      "These traditions remind us that complex systems can be understood through rules, structure and patterns.",
    ],
    whyItMatters:
      "Formal rules, sequences and pattern recognition are fundamental to mathematics, computing and language processing. The study of language and poetry can reveal deep structures and inspire systematic reasoning.",
    challenge:
      "Design a small rule system that generates every valid pattern in a sequence of short and long symbols. How would you count the possibilities without listing them all?",
  },
  {
    number: "02",
    roman: "II",
    month: "February",
    short: "FEB",
    title: "Measuring the Cosmos",
    subtitle: "Āryabhaṭa and the Kerala school of astronomy and mathematics",
    discipline: "Astronomy & Mathematics",
    assetHint: "/calendar-2027/02-february.png",
    icon: Telescope,
    paragraphs: [
      "How do we understand the movement of celestial bodies? How can we describe the world through numbers and mathematical models?",
      "Indian mathematical and astronomical traditions developed methods for studying planetary motion, trigonometry, time and celestial phenomena. Āryabhaṭa's work represents an important milestone in this intellectual history. Centuries later, scholars of the Kerala school made significant contributions to mathematical astronomy, including work on infinite series.",
    ],
    whyItMatters:
      "Mathematical models help us interpret observations, estimate quantities and understand complex systems. Astronomy, engineering, navigation and scientific computing all depend on mathematical reasoning.",
    challenge:
      "Explore how an infinite series can approximate a value. Write a short program to calculate successive approximations and measure how quickly the error decreases.",
  },
  {
    number: "03",
    roman: "III",
    month: "March",
    short: "MAR",
    title: "The Science of Healing",
    subtitle: "Suśruta and Caraka: Medicine, surgery and observation",
    discipline: "Medicine & Surgery",
    assetHint: "/calendar-2027/03-march.png",
    icon: Stethoscope,
    paragraphs: [
      "The history of Indian medicine includes traditions of systematic observation, diagnosis, treatment and medical practice.",
      "The Suśruta Saṃhitā discusses surgery, wound care and practical training, while the Caraka Saṃhitā explores internal medicine, diagnosis and the responsibilities of a physician.",
      "These texts offer a window into historical approaches to understanding the human body and caring for patients.",
    ],
    whyItMatters:
      "Medicine combines observation, evidence, practical skill and compassion. The history of medical knowledge also reminds us that traditional accounts and practices must be examined critically against modern scientific evidence.",
    challenge:
      "Imagine a clinic receiving many patients. How would you prioritise cases safely? Design a simple triage workflow using fictional data and clear safeguards.",
  },
  {
    number: "04",
    roman: "IV",
    month: "April",
    short: "APR",
    title: "The Intelligence of the Land",
    subtitle: "Agriculture, plant knowledge, soils and seasons",
    discipline: "Agronomy & Ecology",
    assetHint: "/calendar-2027/04-april.png",
    icon: Sprout,
    paragraphs: [
      "Agriculture is among humanity's oldest and most important problem-solving activities. Across the Indian subcontinent, farming communities developed knowledge of rainfall, soils, seasonal cycles, crops, livestock and plant varieties.",
      "Texts such as the Kṛṣi-Parāśara and Vṛkṣāyurveda preserve historical knowledge related to cultivation, plant care and agricultural practices.",
      "This knowledge emerged not only from texts but also from generations of observation and experience.",
    ],
    whyItMatters:
      "Agriculture is a complex system linking biology, climate, water, soil and economics. Modern agronomy, sensors, robotics and data science can build on local knowledge to improve productivity and resilience.",
    challenge:
      "A farmer has limited water for irrigation. Given information about soil, weather and crop requirements, how would you design a simple decision rule to allocate water wisely?",
  },
  {
    number: "05",
    roman: "V",
    month: "May",
    short: "MAY",
    title: "Every Drop Has a Purpose",
    subtitle: "Dholavira and Kallanai: Water engineering and sustainability",
    discipline: "Hydraulic Engineering",
    assetHint: "/calendar-2027/05-may.png",
    icon: Droplets,
    paragraphs: [
      "Water has always shaped settlements, agriculture and civilisation. Ancient communities developed reservoirs, channels and other systems to collect, store and distribute this precious resource.",
      "Dholavira, in the Harappan civilisation, is notable for its sophisticated water-management features. Kallanai, the ancient dam across the Kaveri, represents a remarkable example of water engineering that continues to be associated with the region's irrigation history.",
      "These examples show how engineering can respond to local geography, climate and human needs.",
    ],
    whyItMatters:
      "Water security depends on geography, infrastructure, maintenance and community choices. The lessons of historical water systems are especially relevant as cities and rural communities face growing pressure on water resources.",
    challenge:
      "Map how rainwater moves through your campus or neighbourhood. Estimate how much could be captured, stored or reused during a rainfall event.",
  },
  {
    number: "06",
    roman: "VI",
    month: "June",
    short: "JUN",
    title: "Mastering Materials",
    subtitle: "Wootz steel and Zawar zinc: Metallurgy and materials science",
    discipline: "Metallurgy & Chemistry",
    assetHint: "/calendar-2027/06-june.png",
    icon: Flame,
    paragraphs: [
      "Materials science is about understanding what things are made of, how they behave and how their properties can be changed.",
      "The Indian subcontinent developed important metallurgical traditions. Wootz steel became known for its distinctive quality, while the zinc distillation industry at Zawar in Rajasthan represents a significant achievement in historical metallurgical practice.",
      "These examples demonstrate the relationship between observation, experimentation, processing techniques and material properties.",
    ],
    whyItMatters:
      "Materials science underpins semiconductors, batteries, alloys, medical devices and sustainable manufacturing. Understanding how materials behave allows us to create stronger, lighter, more efficient and more durable technologies.",
    challenge:
      "Choose a material used in everyday life. What properties make it suitable for its purpose? How might changing its composition or processing improve its strength, durability or sustainability?",
  },
  {
    number: "07",
    roman: "VII",
    month: "July",
    short: "JUL",
    title: "Building for the Ages",
    subtitle: "The great Chola temples: Architecture, engineering and craft",
    discipline: "Architecture & Structures",
    assetHint: "/calendar-2027/07-july.png",
    icon: Landmark,
    paragraphs: [
      "The great temples of the Chola period are extraordinary examples of architecture, engineering, craftsmanship and organised human effort.",
      "The Brihadisvara Temple at Thanjavur, commissioned by Rajaraja I and consecrated around 1010 CE, reflects the scale and sophistication of Chola architecture. Its construction brought together engineering, materials, sculpture, mathematics, skilled labour and artistic vision.",
      "Such monuments are not simply buildings. They are the outcome of complex systems of planning, coordination and execution.",
    ],
    whyItMatters:
      "Large projects require design, materials, structural understanding, skilled labour and shared standards. The same principles apply to modern infrastructure, software systems and engineering projects.",
    challenge:
      "Design a landmark building using constraints on materials, climate, load, space and labour. How would you make it both functional and sustainable?",
  },
  {
    number: "08",
    roman: "VIII",
    month: "August",
    short: "AUG",
    title: "The Stage as a Universe",
    subtitle: "Nāṭyaśāstra and Saṅgīta: Dance, music, theatre and aesthetics",
    discipline: "Performing Arts & Rhythm",
    assetHint: "/calendar-2027/08-august.png",
    icon: Music,
    paragraphs: [
      "Problem-solving is not confined to science and engineering. Art also involves structure, creativity, patterns and disciplined experimentation.",
      "The Nāṭyaśāstra, traditionally attributed to Bharata, explores theatre, drama, performance and aesthetics. Indian musical traditions developed intricate systems of rhythm, melody and performance.",
      "These are sophisticated forms of organised creative expression, combining structure with the freedom to innovate.",
    ],
    whyItMatters:
      "Music and performance combine pattern with imagination. Rhythm depends on sequence and counting; melody depends on relationships between notes; theatre and dance communicate ideas through movement, expression and design.",
    challenge:
      "Represent a rhythmic cycle as a repeating pattern. Can you write a small program that generates the cycle, detects repetitions or helps a learner practise it?",
  },
  {
    number: "09",
    roman: "IX",
    month: "September",
    short: "SEP",
    title: "India and the Ocean World",
    subtitle: "Pattanam and the Indian Ocean: Maritime trade and exchange",
    discipline: "Navigation & Networks",
    assetHint: "/calendar-2027/09-september.png",
    icon: Compass,
    paragraphs: [
      "For centuries, the Indian Ocean connected communities across the subcontinent, the Arabian Peninsula, East Africa and Southeast Asia.",
      "Archaeological work at Pattanam in Kerala has contributed to our understanding of early historic maritime exchange. Trade networks involved ships, ports, commodities, navigation, seasonal winds and knowledge of coastlines.",
      "The movement of goods was also the movement of ideas, technologies and cultural influences.",
    ],
    whyItMatters:
      "Trade networks depend on geography, logistics, timing and trust. The same principles underpin modern supply chains, international commerce and global connectivity.",
    challenge:
      "Model a historical trading route as a network. How would you choose the best route when distance, port capacity and uncertainty affect the cost?",
  },
  {
    number: "10",
    roman: "X",
    month: "October",
    short: "OCT",
    title: "Power, Strategy and Statecraft",
    subtitle: "The Arthaśāstra and the art of statecraft",
    discipline: "Governance & Economics",
    assetHint: "/calendar-2027/10-october.png",
    icon: Scale,
    paragraphs: [
      "How should a society organise itself? How should resources be managed? How can institutions maintain stability while responding to changing circumstances?",
      "The Arthaśāstra, traditionally associated with Kauṭilya, examines governance, administration, economics, diplomacy, intelligence and strategy.",
      "It presents a systematic approach to understanding the organisation and management of a state.",
    ],
    whyItMatters:
      "Governance involves economic choices, security, institutions, public services and diplomacy. The study of statecraft offers a historical perspective on how societies have reasoned about resources, incentives, alliances and strategic decisions.",
    challenge:
      "Imagine a region facing water scarcity, limited funds and competing public needs. How would you design a transparent resource-allocation system that balances immediate needs with long-term resilience?",
  },
  {
    number: "11",
    roman: "XI",
    month: "November",
    short: "NOV",
    title: "The Discipline Within",
    subtitle: "Patañjali's Yoga Sūtras: Mind, attention and self-discipline",
    discipline: "Attention & Mind",
    assetHint: "/calendar-2027/11-november.png",
    icon: Brain,
    paragraphs: [
      "Problem-solving requires more than intelligence. It also requires concentration, patience, discipline and the ability to work through uncertainty.",
      "The Yoga Sūtras, traditionally attributed to Patañjali, explore practices and ideas relating to attention, mental discipline, self-observation and the regulation of the mind.",
      "This tradition invites us to look inward and understand the role of the mind in learning and action.",
    ],
    whyItMatters:
      "Attention is a valuable resource for students and researchers. Sustained concentration, patience and disciplined practice matter in programming, sport, study and creative work.",
    challenge:
      "Try one focused 25-minute session on a demanding task without switching apps or checking notifications. Notice what helps you sustain attention and what breaks it.",
  },
  {
    number: "12",
    roman: "XII",
    month: "December",
    short: "DEC",
    title: "The Highest Knowledge",
    subtitle: "The Upanishadic quest: Higher knowledge and self-realisation",
    discipline: "Philosophy & Inquiry",
    assetHint: "/calendar-2027/12-december.png",
    icon: Sparkles,
    paragraphs: [
      "The calendar's journey ends with a question that goes beyond practical problem-solving: What does it mean to truly know?",
      "The Muṇḍaka Upaniṣad distinguishes between different forms of knowledge, including knowledge concerned with texts and rituals, and a deeper inquiry into the nature of reality.",
      "The Upanishadic tradition invites us to question assumptions, look beyond appearances and explore the relationship between knowledge, understanding and self-realisation.",
      "It is a fitting culmination to a journey that began with rules, patterns and algorithms, and gradually moved through the natural world, human society, creativity and the mind.",
    ],
    whyItMatters:
      "Learning gives us the ability to build, discover and contribute. But knowledge also invites us to look beyond information towards wisdom, self-inquiry and a deeper understanding of life.",
    challenge:
      "Beyond the problems you solve and the achievements you pursue, what kind of person do you want to become? What does freedom from ignorance mean to you?",
  },
];

export const icpcSteps = [
  { roman: "I", text: "Observe the problem." },
  { roman: "II", text: "Ask the right questions." },
  { roman: "III", text: "Identify patterns and constraints." },
  { roman: "IV", text: "Develop a model or approach." },
  { roman: "V", text: "Test, refine and improve." },
  { roman: "VI", text: "Share knowledge and build on what others have discovered." },
];
