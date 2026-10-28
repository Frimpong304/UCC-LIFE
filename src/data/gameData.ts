import { Background, Neighborhood, Job, Asset, LifeEvent, Achievement } from '../types/game';

export const BACKGROUNDS: Background[] = [
  {
    id: 'street_hustler',
    title: 'Street Hustler / Hustle Master',
    subtitle: 'From the trenches to the top',
    description: 'You grew up sharp on the streets. You know every shortcut, how to negotiate with conductors, and how to spot a scam from miles away.',
    startingCash: { accra: 250, lagos: 25000 },
    startingHealth: 90,
    startingHappiness: 75,
    startingCred: 85,
    startingSmarts: 45,
    traits: ['Street Smart', 'Thick Skin', 'Bargaining Master']
  },
  {
    id: 'university_grad',
    title: 'University Graduate / Fresh Alumnus',
    subtitle: 'Degree in hand, searching for a break',
    description: 'You completed your degree with honors (Legon, KNUST, Unilag, or Covenant). Book smart and tech-savvy, but the job market is fierce and sapa is real.',
    startingCash: { accra: 600, lagos: 60000 },
    startingHealth: 80,
    startingHappiness: 70,
    startingCred: 35,
    startingSmarts: 85,
    traits: ['Analytical', 'Resume Polished', 'Japa Aspirant']
  },
  {
    id: 'apprentice',
    title: 'Apprentice / Trade Hustler',
    subtitle: 'Hands-on practical mastery',
    description: 'You served under a master craftsman in Kantamanto, Computer Village, or Suame Magazine. You know how to fix, build, and sell anything with high margins.',
    startingCash: { accra: 450, lagos: 45000 },
    startingHealth: 85,
    startingHappiness: 75,
    startingCred: 60,
    startingSmarts: 65,
    traits: ['Resourceful', 'Hard Working', 'Hardware Genius']
  },
  {
    id: 'nepo_baby',
    title: 'Returnee / "Ajebutter" Nepo Baby',
    subtitle: 'Born with a silver spoon and UK accent',
    description: 'You just arrived back with a foreign accent and deep family pockets. You have capital, but zero street credibility. One wrong move and street boys will run you street bills!',
    startingCash: { accra: 15000, lagos: 1500000 },
    startingHealth: 95,
    startingHappiness: 85,
    startingCred: 10,
    startingSmarts: 70,
    traits: ['High Capital', 'Vulnerable to Overpricing', 'Soft Life Habit']
  }
];

export const ACCRA_NEIGHBORHOODS: Neighborhood[] = [
  {
    id: 'jamestown',
    city: 'accra',
    name: 'Jamestown / Bukom',
    tier: 'low',
    rentPerMonth: 250,
    vibe: 'Cradle of boxing champions, legendary Kenkey, historic lighthouse & ocean breeze.',
    credBonus: 20
  },
  {
    id: 'madina',
    city: 'accra',
    name: 'Madina / Zongo Junction',
    tier: 'low',
    rentPerMonth: 400,
    vibe: 'Relentless commercial bustle, student techies, vibrant night markets & hot hausa koko.',
    credBonus: 10
  },
  {
    id: 'lapaz',
    city: 'accra',
    name: 'Lapaz / Bambolino',
    tier: 'mid',
    rentPerMonth: 750,
    vibe: 'Transit heartbeat of Accra, 24/7 street food joints, barbershops & trotro stations.',
    credBonus: 5
  },
  {
    id: 'osu',
    city: 'accra',
    name: 'Osu (Oxford Street)',
    tier: 'high',
    rentPerMonth: 2200,
    vibe: 'Cultural melting pot, trendy rooftop lounges, expat cafes, and vibrant Detty December energy.',
    credBonus: 15
  },
  {
    id: 'east_legon',
    city: 'accra',
    name: 'East Legon / Menhyia',
    tier: 'elite',
    rentPerMonth: 5500,
    vibe: 'High walls, sleek G-Wagons, tech founders, and the quintessential Ghanaian soft life.',
    credBonus: 25
  }
];

export const LAGOS_NEIGHBORHOODS: Neighborhood[] = [
  {
    id: 'ajegunle',
    city: 'lagos',
    name: 'Ajegunle (AJ City)',
    tier: 'low',
    rentPerMonth: 25000,
    vibe: 'Birthplace of music icons and football stars. Maximum hustle, zero room for slackers.',
    credBonus: 25
  },
  {
    id: 'mushin',
    city: 'lagos',
    name: 'Mushin / Olosha',
    tier: 'low',
    rentPerMonth: 40000,
    vibe: 'Raw kinetic energy, commercial wholesale markets, and conductors shouting destination codes.',
    credBonus: 15
  },
  {
    id: 'surulere',
    city: 'lagos',
    name: 'Surulere (National Stadium)',
    tier: 'mid',
    rentPerMonth: 95000,
    vibe: 'Classic Lagos soul, Nollywood history, bustling eateries, and central mainland access.',
    credBonus: 10
  },
  {
    id: 'yaba',
    city: 'lagos',
    name: 'Yaba (Silicon Lagoon)',
    tier: 'mid',
    rentPerMonth: 140000,
    vibe: 'Hub of African tech unicorns, coding bootcamps, coffee shops, and energetic startups.',
    credBonus: 15
  },
  {
    id: 'lekki',
    city: 'lagos',
    name: 'Lekki Phase 1',
    tier: 'high',
    rentPerMonth: 450000,
    vibe: 'Island glamour, private beach clubs, high-yield fintech salaries, and endless weekend brunches.',
    credBonus: 20
  },
  {
    id: 'banana_island',
    city: 'lagos',
    name: 'Banana Island (Ikoyi)',
    tier: 'elite',
    rentPerMonth: 1800000,
    vibe: 'Gated billionaire sanctuary, yachts docked outside, uninterrupted power, and presidential security.',
    credBonus: 35
  }
];

export const JOBS: Job[] = [
  // Street & Informal Tier
  {
    id: 'trotro_mate',
    city: 'accra',
    title: 'Trotro Conductor ("Mate")',
    category: 'street',
    salary: { accra: 800, lagos: 75000 },
    reqSmarts: 10,
    reqCred: 30,
    energyCost: 35,
    description: 'Slapping the side of the bus shouting "Circle! Lapaz! Kaneshie direct!" Sharp calculation skills required.',
    promotionTo: 'trotro_driver'
  },
  {
    id: 'danfo_conductor',
    city: 'lagos',
    title: 'Danfo Conductor ("Agbero Apprentice")',
    category: 'street',
    salary: { accra: 750, lagos: 85000 },
    reqSmarts: 10,
    reqCred: 35,
    energyCost: 40,
    description: 'Hanging from the door on Third Mainland Bridge screaming "Oshodi under bridge! Enter with your exact change!"',
    promotionTo: 'danfo_driver'
  },
  {
    id: 'trotro_driver',
    city: 'accra',
    title: 'Commercial Trotro Driver',
    category: 'street',
    salary: { accra: 2100, lagos: 190000 },
    reqSmarts: 25,
    reqCred: 45,
    energyCost: 30,
    description: 'Master of the Accra ring road, weaving between potholes and outsmarting traffic lights with ease.',
    promotionTo: 'fleet_owner'
  },
  {
    id: 'danfo_driver',
    city: 'lagos',
    title: 'Yellow Danfo Bus Driver',
    category: 'street',
    salary: { accra: 2000, lagos: 220000 },
    reqSmarts: 25,
    reqCred: 50,
    energyCost: 32,
    description: 'Yellow bus commander. You speak fluent road negotiation and fear no traffic officer in Lagos State.',
    promotionTo: 'fleet_owner'
  },
  {
    id: 'street_vendor',
    title: 'Street Merchandiser (Pure Water / Plantain Chips)',
    category: 'street',
    salary: { accra: 650, lagos: 60000 },
    reqSmarts: 15,
    reqCred: 20,
    energyCost: 28,
    description: 'Running alongside luxury cars during rush hour gridlock. Every red light is a retail window.',
    promotionTo: 'market_trader'
  },

  // Trade & Small Commerce
  {
    id: 'momo_agent',
    city: 'accra',
    title: 'MTN Mobile Money (MoMo) Merchant',
    category: 'trade',
    salary: { accra: 1800, lagos: 150000 },
    reqSmarts: 40,
    reqCred: 40,
    energyCost: 20,
    description: 'The financial backbone of the neighborhood. Keeping cash liquidity and validating transactions with eagle eyes.',
    promotionTo: 'fintech_agent'
  },
  {
    id: 'opay_agent',
    city: 'lagos',
    title: 'OPay / POS Terminal Merchant',
    category: 'trade',
    salary: { accra: 1600, lagos: 175000 },
    reqSmarts: 40,
    reqCred: 40,
    energyCost: 20,
    description: 'Always equipped with cash withdrawal rolls and power banks. When ATM fails, you are the neighborhood savior.',
    promotionTo: 'fintech_agent'
  },
  {
    id: 'market_trader',
    title: 'Retail Store Trader (Makola / Balogun)',
    category: 'trade',
    salary: { accra: 2800, lagos: 260000 },
    reqSmarts: 50,
    reqCred: 50,
    energyCost: 24,
    description: 'Sourcing goods, understanding exchange rates, and delivering friendly banter with every buyer.',
    promotionTo: 'wholesale_distributor'
  },
  {
    id: 'phone_repair_tech',
    title: 'Hardware Technician (Kantamanto / Computer Village)',
    category: 'trade',
    salary: { accra: 3200, lagos: 310000 },
    reqSmarts: 60,
    reqCred: 45,
    energyCost: 22,
    description: 'Soldering iPhone motherboards, flashing Android firmware, and unlocking iCloud while clients watch anxiously.',
    promotionTo: 'junior_dev'
  },

  // Corporate & Tech
  {
    id: 'junior_dev',
    title: 'Junior Software Engineer',
    category: 'tech',
    salary: { accra: 4500, lagos: 480000 },
    reqSmarts: 65,
    reqCred: 30,
    energyCost: 22,
    description: 'Writing TypeScript and React components in a tech hub while hoping the generator doesn’t trip during git push.',
    promotionTo: 'senior_remote_dev'
  },
  {
    id: 'senior_remote_dev',
    title: 'Senior Remote Engineer (Silicon Valley Contract)',
    category: 'tech',
    salary: { accra: 28000, lagos: 3200000 },
    reqSmarts: 85,
    reqCred: 60,
    energyCost: 20,
    description: 'Earning in strong USD from an air-conditioned room with starlink and dual solar inverters. Pure soft life.',
    promotionTo: 'tech_founder'
  },
  {
    id: 'fintech_agent',
    title: 'Fintech Operations Specialist',
    category: 'corporate',
    salary: { accra: 6200, lagos: 680000 },
    reqSmarts: 70,
    reqCred: 50,
    energyCost: 24,
    description: 'Managing treasury flows, AML compliance, and bank settlement rails in Victoria Island or Airport Residential.',
    promotionTo: 'corporate_exec'
  },
  {
    id: 'corporate_exec',
    title: 'Corporate Director / Banking VP',
    category: 'corporate',
    salary: { accra: 22000, lagos: 2400000 },
    reqSmarts: 85,
    reqCred: 75,
    energyCost: 28,
    description: 'Sharp tailored suit, executive meetings in high-rise boardrooms, and company-provided chauffeured Prado.',
    promotionTo: 'conglomerate_board'
  },

  // Creative & Entertainment
  {
    id: 'afrobeats_artist',
    title: 'Afrobeats / Highlife Musician',
    category: 'creative',
    salary: { accra: 5000, lagos: 550000 },
    reqSmarts: 55,
    reqCred: 80,
    energyCost: 30,
    description: 'Recording hooks in midnight studio sessions, shooting viral TikTok challenges, and booking Detty December shows.',
    promotionTo: 'global_superstar'
  },
  {
    id: 'global_superstar',
    title: 'International Afro-Fusion Superstar',
    category: 'creative',
    salary: { accra: 65000, lagos: 7500000 },
    reqSmarts: 75,
    reqCred: 98,
    energyCost: 25,
    description: 'Grammy nominated, headlining the O2 Arena in London and Madison Square Garden. VIP table wherever you enter.'
  },

  // Elite
  {
    id: 'tech_founder',
    title: 'Tech Unicorn Founder & CEO',
    category: 'elite',
    salary: { accra: 45000, lagos: 5200000 },
    reqSmarts: 92,
    reqCred: 88,
    energyCost: 32,
    description: 'Raised Series B from Y-Combinator and Tiger Global. Keynote speaker at every African tech summit.'
  },
  {
    id: 'fleet_owner',
    title: 'Transport Syndicate Fleet Owner',
    category: 'elite',
    salary: { accra: 16000, lagos: 1750000 },
    reqSmarts: 65,
    reqCred: 90,
    energyCost: 22,
    description: 'Owning 12 commercial buses and a fleet of Bolt cars. Daily remittances flow directly into your mobile money.'
  }
];

export const ASSETS: Asset[] = [
  // Tech & Gadgets
  {
    id: 'yam_phone',
    name: 'Reliable "Yam" Button Phone',
    type: 'tech',
    cost: { accra: 120, lagos: 12000 },
    upkeep: { accra: 10, lagos: 1000 },
    passiveIncome: { accra: 0, lagos: 0 },
    happinessBonus: 5,
    credBonus: 0,
    description: 'Battery lasts for 10 full days. Survives high drops and has a bright torchlight for blackouts.',
    iconName: 'Smartphone'
  },
  {
    id: 'iphone_cracked',
    name: 'iPhone 11 (Aesthetic Screen Crack)',
    type: 'tech',
    cost: { accra: 1800, lagos: 190000 },
    upkeep: { accra: 40, lagos: 4000 },
    passiveIncome: { accra: 0, lagos: 0 },
    happinessBonus: 15,
    credBonus: 12,
    description: 'Takes crisp mirror selfies in Osu and Lekki lounges. Just dont drop it a second time.',
    iconName: 'Smartphone'
  },
  {
    id: 'macbook_pro',
    name: 'MacBook Pro M3 Max',
    type: 'tech',
    cost: { accra: 14000, lagos: 1550000 },
    upkeep: { accra: 100, lagos: 10000 },
    passiveIncome: { accra: 200, lagos: 25000 },
    happinessBonus: 25,
    credBonus: 20,
    description: 'The golden badge of the African tech bro. Opens doors at every coffee shop and co-working hub.',
    iconName: 'Laptop'
  },

  // Power & Infrastructure (Dumsor / NEPA Survival)
  {
    id: 'rechargeable_fan',
    name: 'High-Speed Rechargeable Fan',
    type: 'power',
    cost: { accra: 450, lagos: 45000 },
    upkeep: { accra: 15, lagos: 1500 },
    passiveIncome: { accra: 0, lagos: 0 },
    healthBonus: 8,
    happinessBonus: 12,
    description: 'Saving your sleep when light goes out at 2 AM on a humid equatorial night.',
    iconName: 'Zap'
  },
  {
    id: 'tiger_generator',
    name: 'Tiger TG950 "I Better Pass My Neighbour" Generator',
    type: 'power',
    cost: { accra: 1500, lagos: 160000 },
    upkeep: { accra: 120, lagos: 15000 },
    passiveIncome: { accra: 0, lagos: 0 },
    healthBonus: 5,
    happinessBonus: 20,
    credBonus: 10,
    description: 'Loud, smoke-belching, but powers your bulbs and TV with unmistakable pride on your street.',
    iconName: 'Zap'
  },
  {
    id: 'solar_inverter',
    name: '5kVA Hybrid Solar Inverter System',
    type: 'power',
    cost: { accra: 24000, lagos: 2800000 },
    upkeep: { accra: 50, lagos: 5000 },
    passiveIncome: { accra: 0, lagos: 0 },
    healthBonus: 15,
    happinessBonus: 35,
    credBonus: 25,
    description: 'Zero noise, zero fuel queues. While the entire neighborhood is pitch black, your AC is freezing cold.',
    iconName: 'Sun'
  },

  // Mobility
  {
    id: 'okada_bike',
    name: 'Bajaj Boxer Motorcycle (Okada)',
    type: 'vehicle',
    cost: { accra: 4200, lagos: 480000 },
    upkeep: { accra: 150, lagos: 18000 },
    passiveIncome: { accra: 350, lagos: 40000 },
    happinessBonus: 10,
    credBonus: 15,
    description: 'Beats every traffic gridlock on the Accra highway and Third Mainland Bridge.',
    iconName: 'Bike'
  },
  {
    id: 'toyota_corolla',
    name: 'Toyota Corolla "Bulletproof Engine" 2008',
    type: 'vehicle',
    cost: { accra: 26000, lagos: 3200000 },
    upkeep: { accra: 600, lagos: 70000 },
    passiveIncome: { accra: 900, lagos: 110000 },
    happinessBonus: 25,
    credBonus: 25,
    description: 'The unofficial official car of West Africa. Every roadside mechanic knows its parts in their sleep.',
    iconName: 'Car'
  },
  {
    id: 'mercedes_gwagon',
    name: 'Mercedes-AMG G63 ("G-Wagon")',
    type: 'vehicle',
    cost: { accra: 180000, lagos: 22000000 },
    upkeep: { accra: 3500, lagos: 450000 },
    passiveIncome: { accra: 0, lagos: 0 },
    happinessBonus: 40,
    credBonus: 45,
    description: 'Sirens clear the road for you. Police officers salute automatically as you glide through checkpoints.',
    iconName: 'Car'
  },

  // Real Estate & Properties
  {
    id: 'half_plot_land',
    name: 'Half Plot of Land (Prampram / Epe Expressway)',
    type: 'property',
    cost: { accra: 35000, lagos: 4000000 },
    upkeep: { accra: 80, lagos: 10000 },
    passiveIncome: { accra: 0, lagos: 0 },
    happinessBonus: 20,
    credBonus: 25,
    description: 'Fenced and surveyed with valid land title deeds. Real estate foundation for the family future.',
    iconName: 'Landmark'
  },
  {
    id: 'luxury_duplex',
    name: '4-Bedroom Fully Detached Duplex',
    type: 'property',
    cost: { accra: 220000, lagos: 28000000 },
    upkeep: { accra: 2500, lagos: 320000 },
    passiveIncome: { accra: 3800, lagos: 450000 },
    healthBonus: 25,
    happinessBonus: 45,
    credBonus: 40,
    description: 'Swimming pool, automated gate, security post, and serene neighborhood in East Legon or Lekki.',
    iconName: 'Home'
  },

  // Businesses (Passive Income)
  {
    id: 'momo_kiosk_biz',
    name: 'Neighborhood MoMo / POS Kiosk Agency',
    type: 'business',
    cost: { accra: 6500, lagos: 750000 },
    upkeep: { accra: 400, lagos: 45000 },
    passiveIncome: { accra: 1200, lagos: 140000 },
    happinessBonus: 10,
    credBonus: 15,
    description: 'Hired a trustworthy assistant to manage cash transactions and daily merchant float.',
    iconName: 'Store'
  },
  {
    id: 'chop_bar_biz',
    name: 'Famous Waakye / Buka Food Joint',
    type: 'business',
    cost: { accra: 16000, lagos: 1800000 },
    upkeep: { accra: 1200, lagos: 140000 },
    passiveIncome: { accra: 3200, lagos: 380000 },
    happinessBonus: 20,
    credBonus: 25,
    description: 'Known for legendary shito, tender wele, cow leg, and fried plantain. Queue starts at 6:30 AM.',
    iconName: 'Utensils'
  },
  {
    id: 'nightclub_lounge',
    name: 'Ultra-Lounge & Beach Club',
    type: 'business',
    cost: { accra: 120000, lagos: 14000000 },
    upkeep: { accra: 7500, lagos: 900000 },
    passiveIncome: { accra: 18000, lagos: 2200000 },
    happinessBonus: 35,
    credBonus: 40,
    description: 'Where celebrities, athletes, and titans of industry spend six figures on champagne bottles every Friday.',
    iconName: 'Music'
  }
];

export const LIFE_EVENTS: LifeEvent[] = [
  {
    id: 'traffic_conductor_dispute',
    title: 'The Balance / Change Altercation',
    city: 'both',
    category: 'street',
    description: 'You handed the bus conductor a big note for transport. When dropping off, he loudly claims "I told everyone to enter with exact change!" and offers you two sticks of chewing gum instead.',
    options: [
      {
        text: 'Drag your balance! Block the door and shout your rights!',
        outcomeText: 'You showed street grit! Passengers rallied behind you, and the conductor surrendered your money with grunts.',
        statChanges: { cred: 8, happiness: 5, energy: -10 }
      },
      {
        text: 'Take the chewing gum and walk away peacefully',
        outcomeText: 'You avoided drama, but the bus passengers chuckled. Your street pride took a slight hit.',
        statChanges: { cred: -6, happiness: -5, energy: 0 }
      },
      {
        text: 'Laugh it off, pay with MoMo/Transfer instead',
        outcomeText: 'Smart play! The conductor sighed with relief and praised your digital fluency.',
        statChanges: { smarts: 4, cred: 3, energy: -2 }
      }
    ]
  },
  {
    id: 'dumsor_remote_interview',
    title: 'Blackout During Foreign Job Interview!',
    city: 'both',
    category: 'crisis',
    description: 'You are 10 minutes into a final round remote interview with a US client paying $4,000/mo. Suddenly, the power grids snap off and your Wi-Fi router blinks red!',
    options: [
      {
        text: 'Quickly hot-spot your mobile phone and apologize smoothly',
        outcomeText: 'The interviewer admired your composure under pressure. You nailed the technical questions!',
        statChanges: { smarts: 6, happiness: 10, cred: 5 }
      },
      {
        text: 'Run outside to yank the generator starter cord',
        outcomeText: 'You fired up the generator! It was noisy, but you reconnected in 90 seconds and kept talking.',
        statChanges: { energy: -15, smarts: 3, happiness: 4 }
      },
      {
        text: 'Freeze and pray the power returns on its own',
        outcomeText: 'Power returned 45 minutes later... The interviewer sent an email: "We will reach out if there is another opening."',
        statChanges: { happiness: -20, energy: -10 }
      }
    ]
  },
  {
    id: 'accidental_bank_transfer',
    title: 'The Accidental MoMo / Alert Glitch',
    city: 'both',
    category: 'luck',
    description: 'Your phone buzzes: A mysterious transfer of GH₵8,000 / ₦800,000 lands in your account from an unknown trader with the reference "goods payment". 30 seconds later, a frantic voice calls your phone weeping.',
    options: [
      {
        text: 'Return every single cent to the distraught sender',
        outcomeText: 'A massive test of integrity passed! The grateful sender blessed you with 10% reward and public prayers.',
        statChanges: { cash: 600, cred: 18, happiness: 22 }
      },
      {
        text: 'Switch off your phone and claim "Network downtime"',
        outcomeText: 'You kept the cash, but sleepless guilt and suspicious bank fraud alerts haunt you.',
        statChanges: { cash: 5000, happiness: -25, cred: -15 }
      },
      {
        text: 'Demand a 20% "Processing & recovery fee" before refunding',
        outcomeText: 'You secured your cut, but your reputation in the trader community is noted as cutthroat.',
        statChanges: { cash: 1200, cred: -5, happiness: 0 }
      }
    ]
  },
  {
    id: 'embassy_interview_trap',
    title: 'US / UK Embassy Visa Interview',
    city: 'both',
    category: 'career',
    description: 'You are standing before the glass counter at the embassy in Cantonments or Victoria Island. The consular officer stares into your eyes: "Why should we believe you will return to your country?"',
    options: [
      {
        text: 'Present verified deeds to your local business and family ties',
        outcomeText: 'The officer nods slowly, types on the keyboard, and hands you the golden slip: "Your visa is approved!"',
        statChanges: { happiness: 40, cred: 25, smarts: 10 }
      },
      {
        text: 'Recite a rehearsed patriotic speech with dramatic hand gestures',
        outcomeText: 'The officer smiled slightly: "Nice speech, but your documentation is insufficient." Visa 214(b) refusal.',
        statChanges: { happiness: -25, energy: -15 }
      },
      {
        text: 'Confidently outline your exact 2-week itinerary and return flight',
        outcomeText: 'Crisp, professional, and composed. The officer stamps your application: "Welcome aboard."',
        statChanges: { happiness: 35, cred: 20, smarts: 8 }
      }
    ]
  },
  {
    id: 'police_checkpoint_night',
    title: 'Night Checkpoint: "Anything for the Boys?"',
    city: 'both',
    category: 'street',
    description: 'Driving home past midnight, officers wave you down with batons. "Oga / Boss, license and documents... and anything for the boys doing night duty?"',
    options: [
      {
        text: 'Offer warm street banter and drop a token for cold drinks',
        outcomeText: 'They laughed, saluted you as "Senior Chairman / Chief", and escorted you safely past the checkpoint.',
        statChanges: { cash: -50, cred: 8, happiness: 3 }
      },
      {
        text: 'Insist on inspecting their badge numbers and quoting the constitution',
        outcomeText: 'They conducted a 45-minute search of your spare tire, fire extinguisher, and engine chassis number.',
        statChanges: { energy: -25, happiness: -15, cred: 5 }
      },
      {
        text: 'Show your company executive ID and speak in a calm corporate tone',
        outcomeText: 'Recognizing corporate authority, the officer apologized for the delay and waved you on with respect.',
        statChanges: { cred: 12, smarts: 5 }
      }
    ]
  },
  {
    id: 'family_whatsapp_emergency',
    title: 'The Urgent Family WhatsApp SOS',
    city: 'both',
    category: 'relationship',
    description: 'Your favorite maternal uncle sends an urgent voice note: His roofing sheets blew away, and his second son needs university registration fees by tomorrow morning.',
    options: [
      {
        text: 'Send financial relief immediately without hesitation',
        outcomeText: 'The family showered you with blessings and prayers on the WhatsApp group. You are officially the favorite child.',
        statChanges: { cash: -400, happiness: 15, cred: 12 }
      },
      {
        text: 'Send a modest partial contribution with words of encouragement',
        outcomeText: 'Practical balance. They appreciated your help while you guarded your financial runway.',
        statChanges: { cash: -150, happiness: 8, cred: 5 }
      },
      {
        text: 'Claim your salary has been delayed by company auditors',
        outcomeText: 'You saved money, but the voice note replies were coldly passive-aggressive.',
        statChanges: { happiness: -10, cred: -5 }
      }
    ]
  },
  {
    id: 'detty_december_fever',
    title: 'Detty December Concert VIP Dilemma',
    city: 'both',
    category: 'cultural',
    description: 'Its late December! The biggest Afro-fusion music festival is rocking the city. Your squad is buying VIP tables, but the ticket costs a solid chunk of your savings.',
    options: [
      {
        text: 'Buy the VIP pass! We only live once, enjoy the Detty December!',
        outcomeText: 'Legendary night! You networked with celebrities, danced till sunrise, and lived like a king.',
        statChanges: { cash: -1200, happiness: 35, cred: 20, energy: -20 }
      },
      {
        text: 'Go for regular tickets and stay in the crowd energy',
        outcomeText: 'Pure raw street festival vibes! Singing lyrics word-for-word with thousands of excited fans.',
        statChanges: { cash: -250, happiness: 22, cred: 10, energy: -15 }
      },
      {
        text: 'Stay home, eat homemade jollof, and buy Treasury Bills',
        outcomeText: 'Your bank account thanked you while friends posted endless luxury stories on Instagram.',
        statChanges: { cash: 150, smarts: 8, happiness: -5 }
      }
    ]
  },
  {
    id: 'land_guard_scramble',
    title: 'Land Dispute: "Whose Plot Is This?"',
    city: 'both',
    category: 'crisis',
    description: 'Your surveyor calls you in panic: A group of self-appointed local land enforcers have marked your plot with red spray paint and claimed the original chief had no authority to sell.',
    options: [
      {
        text: 'Hire a top lands commission lawyer and register the deed formally',
        outcomeText: 'The court injunction held strong! The encroachers backed off with formal legal warnings.',
        statChanges: { cash: -1500, smarts: 15, cred: 15, happiness: 10 }
      },
      {
        text: 'Go meet the community elders with schnapps and negotiate settlement',
        outcomeText: 'Traditional mediation resolved the dispute cleanly at a fraction of court costs.',
        statChanges: { cash: -400, cred: 20, smarts: 10, happiness: 12 }
      },
      {
        text: 'Abandon the plot and cut your losses',
        outcomeText: 'You lost your investment to land fraudsters. A hard life lesson in property diligence.',
        statChanges: { happiness: -30, cred: -15 }
      }
    ]
  }
];

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: 'first_million',
    title: 'First Milestone Sovereign',
    description: 'Reach a net worth of over GH₵50,000 or ₦10,000,000.',
    icon: 'BadgePercent',
    unlocked: false
  },
  {
    id: 'dumsor_immune',
    title: 'NEPA / Dumsor Immune',
    description: 'Own both a generator and a hybrid solar inverter system.',
    icon: 'Sun',
    unlocked: false
  },
  {
    id: 'street_legend',
    title: 'Street Credibility Royalty',
    description: 'Attain 90+ Street Cred in your city.',
    icon: 'Crown',
    unlocked: false
  },
  {
    id: 'japa_master',
    title: 'Passport Stamped: The Japa Dream',
    description: 'Successfully complete all requirements and secure your relocation visa.',
    icon: 'Plane',
    unlocked: false
  },
  {
    id: 'landlord_status',
    title: 'Landlord of the Metropolis',
    description: 'Own a luxury duplex or multi-unit property.',
    icon: 'Home',
    unlocked: false
  },
  {
    id: 'afro_superstar',
    title: 'Grammy & Stadium Headliner',
    description: 'Reach the apex of music or tech fame in West Africa.',
    icon: 'Music',
    unlocked: false
  }
];

export const SLANG_DICTIONARY = [
  {
    term: 'Chale',
    origin: 'Ghana (Ga / Pidgin)',
    meaning: 'Friend, bro, buddy, homie. The foundational greeting of Ghana.',
    example: 'Chale, make we go eat waakye for Osu side!'
  },
  {
    term: 'Wahala',
    origin: 'Nigeria (Yoruba / Pidgin)',
    meaning: 'Trouble, stress, chaos, distress, complication.',
    example: 'Traffic on Third Mainland Bridge this morning is pure wahala.'
  },
  {
    term: 'Sapa',
    origin: 'Nigeria (Slang)',
    meaning: 'Extreme lack of cash, financial drought after excessive spending.',
    example: 'Sapa is holding my throat until month-end salary drops.'
  },
  {
    term: 'Dumsor',
    origin: 'Ghana (Akan)',
    meaning: 'Persistent irregular electrical power outages (Dum = off, Sor = on).',
    example: 'Dumsor struck right before the World Cup penalty shootout!'
  },
  {
    term: 'Japa',
    origin: 'Nigeria (Yoruba)',
    meaning: 'To relocate abroad, emigrate in search of greener pastures.',
    example: 'He got his Canadian visa and japa’d quietly last Tuesday.'
  },
  {
    term: 'Dey Play',
    origin: 'Nigeria / Ghana',
    meaning: 'Keep playing / being unserious while your mates are working hard.',
    example: 'You never start studying for IELTS? Dey play, just dey play.'
  },
  {
    term: 'Wotowoto',
    origin: 'Nigeria / Ghana',
    meaning: 'To receive severe consequences or thorough discipline.',
    example: 'If you argue with agbero, you go collect wotowoto.'
  },
  {
    term: 'Kantamanto',
    origin: 'Ghana (Accra)',
    meaning: 'The legendary central secondhand clothing & thrift marketplace in Accra.',
    example: 'Grabbed a vintage designer jacket in Kantamanto for 30 Cedis.'
  },
  {
    term: 'Computer Village',
    origin: 'Nigeria (Ikeja, Lagos)',
    meaning: 'The largest information and communications technology market in West Africa.',
    example: 'Whatever tech chip you need, Computer Village has it in stock.'
  },
  {
    term: 'Detty December',
    origin: 'West Africa',
    meaning: 'The hyper-vibrant festive season of non-stop concerts, parties, and family visits in Lagos and Accra.',
    example: 'Book your tickets early before Detty December prices skyrocket!'
  }
];
