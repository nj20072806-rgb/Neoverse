export type EventCategory =
  | 'All'
  | 'Gaming'
  | 'Hackathons'
  | 'Workshops'
  | 'Live Performances';

export type AccentTone = 'cyan' | 'lime' | 'violet' | 'magenta';

export type AuraTheme = 'cyan-lime' | 'magenta-violet';

export interface FestivalEvent {
  id: string;
  title: string;
  category: Exclude<EventCategory, 'All'>;
  prizeOrTag: string;
  timeLabel: string;
  venue: string;
  format: string;
  description: string;
  imageUrl?: string;
  visualPattern: 'arena' | 'tactical' | 'pitch' | 'nexus' | 'genai' | 'robotics' | 'edm' | 'bands';
  accent: AccentTone;
  registrationLabel: string;
}

export interface ScheduleItem {
  id: string;
  time: string;
  title: string;
  category: Exclude<EventCategory, 'All'> | 'Opening' | 'Awards';
  venue: string;
  description: string;
  accent: AccentTone;
  eventRegistrationLabel?: string;
}

export interface FestivalPass {
  id: string;
  name: string;
  price: string;
  priceNote: string;
  tagline: string;
  accent: AccentTone;
  highlighted?: boolean;
  features: string[];
  registrationLabel: string;
}

export interface RadarTelemetryMeter {
  id: string;
  label: string;
  statusText: string;
  fillPercent: number;
  tone: 'cyan' | 'lime' | 'violet';
  registrationTarget: string;
}

export const HERO_IMAGE_URL = '/src/assets/images/hero_neonverse_stage_1796375419465.jpg';

export const EVENT_CATEGORIES: EventCategory[] = [
  'All',
  'Gaming',
  'Hackathons',
  'Workshops',
  'Live Performances',
];

export const FESTIVAL_EVENTS: FestivalEvent[] = [
  {
    id: 'valorant-championship',
    title: 'Valorant Championship',
    category: 'Gaming',
    prizeOrTag: '₹1,00,000 Prize Pool',
    timeLabel: 'Day 1 · 11:00 AM',
    venue: 'Cyber Arena Hall A',
    format: '5v5 LAN Bracket',
    description:
      'High-stakes 5v5 tactical LAN showdown on 240Hz tournament rigs. Double-elimination playoffs culminating under main-stage spotlights.',
    imageUrl: '/src/assets/images/event_gaming_arena_1796375420998.jpg',
    visualPattern: 'arena',
    accent: 'cyan',
    registrationLabel: 'Event: Valorant Championship',
  },
  {
    id: 'bgmi-pro-league',
    title: 'BGMI Pro League',
    category: 'Gaming',
    prizeOrTag: '₹80,000 Prize Pool',
    timeLabel: 'Day 1 · 02:00 PM',
    venue: 'Esports Deck B',
    format: '4-Player Squads',
    description:
      'Six-match battle royale series across Erangel, Miramar, and Sanhok with live broadcast telemetry and caster commentary.',
    visualPattern: 'tactical',
    accent: 'lime',
    registrationLabel: 'Event: BGMI Pro League',
  },
  {
    id: 'fifa-cyber-cup',
    title: 'FIFA Cyber Cup',
    category: 'Gaming',
    prizeOrTag: '₹45,000 Prize Pool',
    timeLabel: 'Day 2 · 12:30 PM',
    venue: 'Console Lounge C',
    format: '1v1 Knockout',
    description:
      'Fast-paced 1v1 console tournament featuring group-stage qualifiers and sudden-death extra time in the grand final.',
    visualPattern: 'pitch',
    accent: 'violet',
    registrationLabel: 'Event: FIFA Cyber Cup',
  },
  {
    id: 'ai-web3-hackathon',
    title: '24H AI & Web3 Nexus Hackathon',
    category: 'Hackathons',
    prizeOrTag: '₹2,00,000 Prize Pool',
    timeLabel: 'Day 1 · 09:00 AM',
    venue: 'Nexus Innovation Hall',
    format: 'Teams of 2–4',
    description:
      'Build, ship, and pitch autonomous agents, decentralized protocols, or spatial web apps across 24 non-stop hours with industry mentors.',
    imageUrl: '/src/assets/images/event_hackathon_nexus_1796375420886.jpg',
    visualPattern: 'nexus',
    accent: 'cyan',
    registrationLabel: 'Event: 24H AI & Web3 Nexus Hackathon',
  },
  {
    id: 'genai-studio',
    title: 'GenAI Studio',
    category: 'Workshops',
    prizeOrTag: 'Certificate + GPU Credits',
    timeLabel: 'Day 1 · 03:00 PM',
    venue: 'Auditorium Studio 2',
    format: 'Hands-On Lab (3 Hrs)',
    description:
      'Practical engineering studio covering multimodal prompting, RAG pipelines, and deploying low-latency AI microservices live.',
    visualPattern: 'genai',
    accent: 'violet',
    registrationLabel: 'Event: GenAI Studio',
  },
  {
    id: 'autonomous-robotics',
    title: 'Autonomous Robotics',
    category: 'Workshops',
    prizeOrTag: 'Hardware Kit Included',
    timeLabel: 'Day 2 · 10:30 AM',
    venue: 'Mechatronics Bay 4',
    format: 'Guided Build (4 Hrs)',
    description:
      'Wire and program LiDAR-equipped micro-rovers for real-time obstacle avoidance and pathfinding inside an indoor test track.',
    imageUrl: '/src/assets/images/event_robotics_lab_1796375420870.jpg',
    visualPattern: 'robotics',
    accent: 'lime',
    registrationLabel: 'Event: Autonomous Robotics',
  },
  {
    id: 'neon-bass-edm-night',
    title: 'Neon Bass EDM Night',
    category: 'Live Performances',
    prizeOrTag: 'Headliner Concert',
    timeLabel: 'Day 2 · 08:30 PM',
    venue: 'Main Amphitheatre',
    format: 'Open-Air Stage',
    description:
      'Three-hour audio-visual electronic concert featuring synchronized laser arrays, sub-bass rigs, and guest synthwave DJs.',
    imageUrl: '/src/assets/images/event_edm_concert_1796375423138.jpg',
    visualPattern: 'edm',
    accent: 'magenta',
    registrationLabel: 'Event: Neon Bass EDM Night',
  },
  {
    id: 'battle-of-the-bands',
    title: 'Battle of the Bands',
    category: 'Live Performances',
    prizeOrTag: '₹75,000 Prize Pool',
    timeLabel: 'Day 1 · 07:00 PM',
    venue: 'Main Amphitheatre',
    format: 'Live 20-Min Sets',
    description:
      'Inter-college alt-rock, electronic fusion, and progressive metal ensembles competing live for studio recording time and cash prizes.',
    visualPattern: 'bands',
    accent: 'magenta',
    registrationLabel: 'Event: Battle of the Bands',
  },
];

export const SCHEDULE_BY_DAY: Record<
  'day1' | 'day2',
  { label: string; date: string; items: ScheduleItem[] }
> = {
  day1: {
    label: 'Day 1',
    date: 'Friday, Dec 18, 2026',
    items: [
      {
        id: 'd1-checkin',
        time: '08:00 AM',
        title: 'Gates Open & Holographic Pass Sync',
        category: 'Opening',
        venue: 'Central Plaza Atrium',
        description:
          'Digital pass verification, hackathon team check-in, and Retro Arcade token distribution.',
        accent: 'cyan',
      },
      {
        id: 'd1-hackathon',
        time: '09:00 AM',
        title: '24H AI & Web3 Nexus Hackathon Kickoff',
        category: 'Hackathons',
        venue: 'Nexus Innovation Hall',
        description: 'Problem statement reveal, API credit distribution, and opening sprint.',
        accent: 'lime',
        eventRegistrationLabel: 'Event: 24H AI & Web3 Nexus Hackathon',
      },
      {
        id: 'd1-valorant',
        time: '11:00 AM',
        title: 'Valorant Championship — Group Stages',
        category: 'Gaming',
        venue: 'Cyber Arena Hall A',
        description: 'Opening best-of-one LAN bracket matches across 16 collegiate rosters.',
        accent: 'cyan',
        eventRegistrationLabel: 'Event: Valorant Championship',
      },
      {
        id: 'd1-bgmi',
        time: '02:00 PM',
        title: 'BGMI Pro League — Matchdays 1 to 3',
        category: 'Gaming',
        venue: 'Esports Deck B',
        description: 'First three lobby drops with live point-table updates on main arena screens.',
        accent: 'lime',
        eventRegistrationLabel: 'Event: BGMI Pro League',
      },
      {
        id: 'd1-genai',
        time: '03:00 PM',
        title: 'GenAI Studio Workshop',
        category: 'Workshops',
        venue: 'Auditorium Studio 2',
        description: 'Hands-on session building multimodal agent workflows and vector search APIs.',
        accent: 'violet',
        eventRegistrationLabel: 'Event: GenAI Studio',
      },
      {
        id: 'd1-bands',
        time: '07:00 PM',
        title: 'Battle of the Bands',
        category: 'Live Performances',
        venue: 'Main Amphitheatre',
        description: 'Eight shortlisted college bands perform 20-minute original & fusion sets.',
        accent: 'magenta',
        eventRegistrationLabel: 'Event: Battle of the Bands',
      },
    ],
  },
  day2: {
    label: 'Day 2',
    date: 'Saturday, Dec 19, 2026',
    items: [
      {
        id: 'd2-hack-demos',
        time: '09:00 AM',
        title: 'Hackathon Code Freeze & Live Demos',
        category: 'Hackathons',
        venue: 'Nexus Innovation Hall',
        description:
          '24-hour clock expires; finalists present working prototypes to the engineering jury.',
        accent: 'cyan',
        eventRegistrationLabel: 'Event: 24H AI & Web3 Nexus Hackathon',
      },
      {
        id: 'd2-robotics',
        time: '10:30 AM',
        title: 'Autonomous Robotics Sprint',
        category: 'Workshops',
        venue: 'Mechatronics Bay 4',
        description: 'Sensor calibration, SLAM navigation lab, and timed autonomous obstacle run.',
        accent: 'lime',
        eventRegistrationLabel: 'Event: Autonomous Robotics',
      },
      {
        id: 'd2-fifa',
        time: '12:30 PM',
        title: 'FIFA Cyber Cup Knockouts',
        category: 'Gaming',
        venue: 'Console Lounge C',
        description: 'Round of 32 through Grand Final on 4K low-latency console stations.',
        accent: 'violet',
        eventRegistrationLabel: 'Event: FIFA Cyber Cup',
      },
      {
        id: 'd2-val-finals',
        time: '04:00 PM',
        title: 'Valorant & BGMI Grand Finals',
        category: 'Gaming',
        venue: 'Cyber Arena Hall A',
        description: 'Best-of-three championship series and final battle royale deciders on stage.',
        accent: 'cyan',
        eventRegistrationLabel: 'Event: Valorant Championship',
      },
      {
        id: 'd2-awards',
        time: '07:00 PM',
        title: 'Prize Distribution & Closing Ceremony',
        category: 'Awards',
        venue: 'Main Amphitheatre',
        description: 'Awarding ₹5,00,000+ in prizes across hackathons, esports, and live music.',
        accent: 'violet',
      },
      {
        id: 'd2-edm',
        time: '08:30 PM',
        title: 'Neon Bass EDM Night',
        category: 'Live Performances',
        venue: 'Main Amphitheatre',
        description: 'Closing midnight laser & bass showcase headlined by guest electronic artists.',
        accent: 'magenta',
        eventRegistrationLabel: 'Event: Neon Bass EDM Night',
      },
    ],
  },
};

export const FESTIVAL_PASSES: FestivalPass[] = [
  {
    id: 'explorer-pass',
    name: 'Explorer Pass',
    price: 'Free',
    priceNote: 'Campus ID Required',
    tagline: 'Explore campus stages, Retro Arcade cabinets, and spectator stands.',
    accent: 'cyan',
    features: [
      '2-Day Campus & Expo Entry',
      'Retro Arcade Free-Play Floor Access',
      'Esports Arena Spectator Stands',
      'Battle of the Bands General Lawn',
    ],
    registrationLabel: 'Pass: Explorer Pass (Free)',
  },
  {
    id: 'competitor-pass',
    name: 'Competitor Pass',
    price: '₹299',
    priceNote: 'Per Participant',
    tagline: 'Built for builders, coders, and competitive esports challengers.',
    accent: 'lime',
    highlighted: true,
    features: [
      'Everything in Explorer Pass',
      'Entry to 24H Hackathon OR 1 Gaming Bracket',
      'Access to 1 Technical Studio Lab',
      'Overnight Innovation Hall & Meal Vouchers',
      'Verified Digital Participant Credential',
    ],
    registrationLabel: 'Pass: Competitor Pass (₹299)',
  },
  {
    id: 'vip-pass',
    name: 'All-Access VIP',
    price: '₹599',
    priceNote: 'Limited Allocation',
    tagline: 'Full festival privileges from front-row EDM pit to VR Retro Simulators.',
    accent: 'violet',
    features: [
      'Priority Entry to All Events & Studios',
      'Priority VR Retro Simulator & Arcade Lounge',
      'Front-Stage VIP Pit for Neon Bass EDM Night',
      'Multi-Event Gaming & Hackathon Eligibility',
      'Limited-Edition NEONVERSE Merch Kit',
    ],
    registrationLabel: 'Pass: All-Access VIP (₹599)',
  },
];

export const RADAR_TELEMETRY_METERS: RadarTelemetryMeter[] = [
  {
    id: 'rad-hack',
    label: 'Hackathon',
    statusText: '92% Full',
    fillPercent: 92,
    tone: 'lime',
    registrationTarget: 'Event: 24H AI & Web3 Nexus Hackathon',
  },
  {
    id: 'rad-val',
    label: 'Valorant Arena',
    statusText: 'Live',
    fillPercent: 88,
    tone: 'cyan',
    registrationTarget: 'Event: Valorant Championship',
  },
  {
    id: 'rad-bot',
    label: 'Robotics Lab',
    statusText: '78% Full',
    fillPercent: 78,
    tone: 'violet',
    registrationTarget: 'Event: Autonomous Robotics',
  },
];

export const REGISTRATION_OPTIONS = {
  passes: FESTIVAL_PASSES.map((p) => p.registrationLabel),
  events: FESTIVAL_EVENTS.map((e) => e.registrationLabel),
};
