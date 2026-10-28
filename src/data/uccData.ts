import { Hall, Programme, UCCLifeEvent } from '../types/ucc';

export const UCC_HALLS: Hall[] = [
  {
    id: 'casford',
    name: 'Casely Hayford Hall',
    moniker: 'Casford (The Gentlemen)',
    motto: 'Gentlemen by Nature, Proud by Tradition',
    type: 'traditional',
    gender: 'male',
    location: 'Old Site',
    rentPerSem: 850,
    perks: ['Unmatched Hall Morale', 'Casford Forum Brotherhood', 'High Campus Respect'],
    moraleBonus: 20,
    credBonus: 25,
    description: 'The legendary all-male fortress of UCC. Famous for red attire, ferocious Jama chants, and brotherhood that never wavers.',
    color: '#dc2626'
  },
  {
    id: 'atlantic',
    name: 'Atlantic Hall',
    moniker: 'ATL (The Mariners)',
    motto: 'Suum Quique (To Each His Own)',
    type: 'traditional',
    gender: 'all',
    location: 'New Site',
    rentPerSem: 900,
    perks: ['Oceanside Breeze', 'Maritime Spirit', 'Fierce Hall Week Celebrations'],
    moraleBonus: 18,
    credBonus: 22,
    description: 'The mighty sailors by the coast. Fierce rivals to Casford, proud maritime spirit, vibrant morale and vibrant social life.',
    color: '#2563eb'
  },
  {
    id: 'oguaa',
    name: 'Oguaa Hall',
    moniker: 'The Pacesetters',
    motto: 'Nyamebekyere (God Will Provide)',
    type: 'traditional',
    gender: 'all',
    location: 'Old Site',
    rentPerSem: 800,
    perks: ['Premier Hall Heritage', 'Close to Science Market & Gob3', 'Quiet Academic Atmosphere'],
    moraleBonus: 12,
    credBonus: 15,
    description: 'The first hall ever built at UCC. Rich historical prestige, tranquil courtyards, and deep academic tradition.',
    color: '#d97706'
  },
  {
    id: 'valco',
    name: 'Valco Hall',
    moniker: 'The Industrialists',
    motto: 'Unity, Service, and Progress',
    type: 'traditional',
    gender: 'all',
    location: 'New Site',
    rentPerSem: 850,
    perks: ['Central Campus Position', 'Strong SRC Political Influence', 'Balanced Student Life'],
    moraleBonus: 14,
    credBonus: 16,
    description: 'Modern, strategic, and united. Home to top student union leaders and vibrant cultural festivals.',
    color: '#475569'
  },
  {
    id: 'adehye',
    name: 'Adehye Hall',
    moniker: 'The Royals',
    motto: 'Elegance, Virtue, and Scholarly Grace',
    type: 'traditional',
    gender: 'female',
    location: 'Old Site',
    rentPerSem: 850,
    perks: ['First-Class All-Female Hall', 'Serene Environment', 'Elite Student Network'],
    moraleBonus: 16,
    credBonus: 18,
    description: 'The crown jewel of UCC. The premier all-female hall renowned for leadership, dignity, and high academic honors.',
    color: '#7c3aed'
  },
  {
    id: 'nkrumah',
    name: 'Kwame Nkrumah Hall',
    moniker: 'The Knuts',
    motto: 'Forward Ever, Backward Never',
    type: 'traditional',
    gender: 'all',
    location: 'New Site',
    rentPerSem: 820,
    perks: ['Pan-African Ideology', 'Close to Sports Complex', 'High Camaraderie'],
    moraleBonus: 14,
    credBonus: 14,
    description: 'Named in honor of Ghana’s founding father Osagyefo Dr. Kwame Nkrumah. Known for activism and passionate debate.',
    color: '#16a34a'
  },
  {
    id: 'amamoma',
    name: 'Amamoma Off-Campus Hostel',
    moniker: 'The Free Republic of Amamoma',
    motto: 'Full Freedom & Zero Hall Wardens',
    type: 'hostel',
    gender: 'all',
    location: 'Off-Campus',
    rentPerSem: 1600,
    perks: ['Total Autonomy', 'Street Food 24/7', 'No Curfews'],
    moraleBonus: 15,
    credBonus: 10,
    description: 'Lively student village bordering UCC. Music playing, Indomie stalls, but requires Pragya rides to attend 7:30 AM lectures.',
    color: '#ea580c'
  },
  {
    id: 'kwaprow',
    name: 'Kwaprow Off-Campus Enclave',
    moniker: 'Kwaprow Town',
    motto: 'Affordable Living & Friendly Community',
    type: 'hostel',
    gender: 'all',
    location: 'Off-Campus',
    rentPerSem: 1400,
    perks: ['Budget Friendly', 'Quiet Study Corners', 'Close to Science Shortcut'],
    moraleBonus: 10,
    credBonus: 8,
    description: 'Peaceful off-campus haven tucked behind the hills. Favored by serious final-year students writing their long essays.',
    color: '#0891b2'
  },
  {
    id: 'src_hostel',
    name: 'Superannuation / SRC Hostel',
    moniker: 'The Campus Penthouse',
    motto: 'Executive Comfort & Academic Focus',
    type: 'hostel',
    gender: 'all',
    location: 'New Site',
    rentPerSem: 3200,
    perks: ['Air-Conditioned Rooms', '24/7 Back-up Generator', 'Zero Pragya Needed'],
    moraleBonus: 25,
    credBonus: 20,
    description: 'Luxury student living with constant water, elevator access, and zero dumsor worries during exam week.',
    color: '#059669'
  }
];

export const UCC_PROGRAMMES: Programme[] = [
  {
    id: 'cs',
    name: 'BSc. Computer Science & IT',
    faculty: 'Faculty of Physical Sciences',
    difficulty: 'Very High',
    primaryLocation: 'Old Site (Science)',
    baseSalary: 4200,
    quizWeight: 1.25,
    description: 'Debugging C++, building web architectures, and camping on Sam Jonah 3rd floor with a laptop charger.'
  },
  {
    id: 'business',
    name: 'Bachelor of Commerce (Accounting / Finance)',
    faculty: 'School of Business',
    difficulty: 'High',
    primaryLocation: 'New Site (CELT/FELT)',
    baseSalary: 3800,
    quizWeight: 1.15,
    description: 'Financial accounting, corporate taxation, Excel spreadsheets, and wearing crisp blazers for presentations.'
  },
  {
    id: 'nursing',
    name: 'BSc. Nursing & Midwifery',
    faculty: 'School of Nursing & Midwifery',
    difficulty: 'Brutal',
    primaryLocation: 'Hospital',
    baseSalary: 4500,
    quizWeight: 1.4,
    description: 'Clinical rotations at UCC Hospital, endless pharmacology quizzes, white uniforms, and zero sleep.'
  },
  {
    id: 'law',
    name: 'Bachelor of Laws (LLB)',
    faculty: 'Faculty of Law',
    difficulty: 'Brutal',
    primaryLocation: 'New Site (CELT/FELT)',
    baseSalary: 5500,
    quizWeight: 1.35,
    description: 'Black and white attire, heavy constitutional law jurisprudence, moot court arguments, and Latin maxim memorization.'
  },
  {
    id: 'education',
    name: 'B.Ed (Science / Arts / Basic Education)',
    faculty: 'College of Education Studies',
    difficulty: 'High',
    primaryLocation: 'New Site (CELT/FELT)',
    baseSalary: 3200,
    quizWeight: 1.1,
    description: 'The foundation of UCC! Educational psychology, pedagogical theory, and off-campus semester teaching internships.'
  },
  {
    id: 'medlab',
    name: 'BSc. Medical Laboratory Technology',
    faculty: 'School of Allied Health Sciences',
    difficulty: 'Very High',
    primaryLocation: 'Old Site (Science)',
    baseSalary: 4100,
    quizWeight: 1.3,
    description: 'Hematology slides, clinical microbiology cultures, biochemistry titrations, and strict lab practical exams.'
  }
];

export const UCC_FOOD_JOINTS = [
  {
    name: 'Science Gate Gob3 Supreme',
    description: 'The undisputed fuel of UCC scholars. Warm gari and beans, red palm oil, fried sweet plantain & boiled egg.',
    cost: 15,
    prepDelta: 5,
    energyDelta: 30,
    moraleDelta: 25,
    emoji: '🍛'
  },
  {
    name: 'New Site Auntie Muni Waakye Joint',
    description: 'Steaming waakye with black pepper shito, tender wele, macaroni, and fried fish.',
    cost: 25,
    prepDelta: 0,
    energyDelta: 25,
    moraleDelta: 20,
    emoji: '🍲'
  },
  {
    name: 'Kwaprow Indomie & Fried Egg Stall',
    description: 'Late-night survival staple at 1:00 AM after a grueling 5-hour study session.',
    cost: 18,
    prepDelta: 0,
    energyDelta: 20,
    moraleDelta: 15,
    emoji: '🍜'
  },
  {
    name: 'Hostel Gari Soakings Survival Kit',
    description: 'Gari, cold water, groundnuts, sugar, and Peak evaporated milk. The budget student classic when waiting for MoMo.',
    cost: 8,
    prepDelta: 0,
    energyDelta: 15,
    moraleDelta: 10,
    emoji: '🥣'
  },
  {
    name: 'UCC Central Canteen Jollof Special',
    description: 'Clean air-conditioned canteen rice served with coleslaw and grilled chicken thigh.',
    cost: 35,
    prepDelta: 0,
    energyDelta: 30,
    moraleDelta: 22,
    emoji: '🍗'
  }
];

export const UCC_CAMPUS_ACTIONS = [
  {
    id: 'attend_lecture',
    title: 'Attend 2-Hour Lecture at FELT/LT',
    description: 'Sit in front, take detailed notes, and catch every hint dropped by the professor.',
    energyCost: 20,
    prepGain: 15,
    moraleGain: 2,
    icon: 'GraduationCap'
  },
  {
    id: 'sam_jonah_tdb',
    title: 'Sam Jonah Library "TDB" (Till Day Break)',
    description: 'Camp all night in the air-conditioned 3rd floor. Coffee, apor past questions, and sheer willpower.',
    energyCost: 40,
    prepGain: 35,
    moraleGain: -5,
    icon: 'BookOpen'
  },
  {
    id: 'hall_morale',
    title: 'Join Hall Jama & Morale Session',
    description: 'Clap, jump, and sing thunderous traditional chants with Casford, ATL, Oguaa, or Valco mates!',
    energyCost: 25,
    prepGain: 0,
    moraleGain: 35,
    credGain: 20,
    icon: 'Flame'
  },
  {
    id: 'campus_hustle',
    title: 'Do Campus Printing & Pastry Hustle',
    description: 'Print slides for coursemates, bake meat pies, or do freelance graphics in the hostel.',
    energyCost: 20,
    prepGain: -5,
    moraleGain: 5,
    cashGain: 80,
    icon: 'Coins'
  },
  {
    id: 'cape_coast_beach',
    title: 'Relax at Cape Coast Castle Beach',
    description: 'Catch the sea breeze, eat grilled tilapia, and forget quizzes for 3 hours.',
    energyCost: 15,
    prepGain: 0,
    moraleGain: 30,
    cashCost: 45,
    icon: 'Waves'
  }
];

export const UCC_LIFE_EVENTS: UCCLifeEvent[] = [
  {
    id: 'celt_surprise_quiz',
    title: 'Unannounced 7:30 AM Surprise Quiz at CELT LT1!',
    location: 'CELT Lecture Theatre, New Site',
    category: 'quiz',
    prompt: 'You arrive at CELT expecting a normal revision lecture. The lecturer walks in with a stack of white question papers, locks the wooden doors, and bellows: "Clear your desks! 20 questions, 15 minutes! No calculators!"',
    options: [
      {
        text: 'Trust your Sam Jonah library preparation and tackle every question methodically',
        outcome: 'Your hours in the library paid off! You finished with 2 minutes to spare and scored 18/20!',
        statDeltas: { prep: 5, morale: 20, cred: 15, cgpa: 0.12 }
      },
      {
        text: 'Whisper to your coursemate on the left for quick multiple-choice hints',
        outcome: 'Risky move! You got two answers, but the Teaching Assistant stood right behind your chair with an eagle gaze.',
        statDeltas: { morale: -10, prep: 2, cred: -5, cgpa: 0.04 }
      },
      {
        text: 'Make educated guesses on all 20 questions and write a passionate plea on the back',
        outcome: 'The lecturer circled your guesses in red ink: "Unprepared! See me during office hours!" (Scored 7/20).',
        statDeltas: { morale: -25, cgpa: -0.15 }
      }
    ]
  },
  {
    id: 'pragya_rush_crisis',
    title: 'The Great Pragya Rush: 12 Minutes to Exam!',
    location: 'Amamoma Junction',
    category: 'lifestyle',
    prompt: 'It is 7:18 AM. Your main Mid-Semester exam begins at 7:30 AM at Science (Old Site). All the yellow Pragya tricycles are jam-packed with desperate students waving 10-Cedi notes in the air.',
    options: [
      {
        text: 'Offer double fare (GH₵20) to charter a dedicated express Pragya ride',
        outcome: 'Money talks! The rider zoomed through secret shortcuts and dropped you at Science gate at 7:27 AM sharp!',
        statDeltas: { cash: -20, energy: -5, morale: 10 }
      },
      {
        text: 'Sprint on foot up the hill through the bush path shortcut',
        outcome: 'You ran like an Olympic athlete! You entered the exam hall drenched in sweat and panting, but on time!',
        statDeltas: { energy: -35, morale: 5, prep: -5 }
      },
      {
        text: 'Squeeze into a 5-passenger overloaded Pragya and pray for speed',
        outcome: 'The tire bumped into a pothole near Valco and stalled for 8 minutes! You entered the hall 15 minutes late.',
        statDeltas: { energy: -15, morale: -20, cgpa: -0.08 }
      }
    ]
  },
  {
    id: 'casford_atl_clash',
    title: 'Hall Week Morale Clash: Casford vs ATL',
    location: 'Roundabout, Between Old Site & New Site',
    category: 'hall',
    prompt: 'The sirens blare! Casfordian "Gentlemen" draped in fiery red shirts chanting thunderous traditional war songs meet the blue-clad Atlantic Hall "Mariners" marching with flags and brass bands at the central roundabout!',
    options: [
      {
        text: 'Charge into the center of the Jama circle and lead the morale anthem!',
        outcome: 'You became an instant hall hero! Video of your singing went viral on UCC campus TikTok and WhatsApp statuses!',
        statDeltas: { cred: 35, morale: 30, energy: -25 }
      },
      {
        text: 'Watch safely from the balcony of the library while filming on your phone',
        outcome: 'You captured incredible footage of the spectacle without getting caught in the stampede.',
        statDeltas: { morale: 15, cred: 5 }
      },
      {
        text: 'Try to sneak through the crowd to return your library books',
        outcome: 'Wrong place, wrong time! You got pulled into the sea of dancing students and danced for 45 minutes.',
        statDeltas: { energy: -20, morale: 20 }
      }
    ]
  },
  {
    id: 'dumsor_exam_eve',
    title: 'Amamoma Hostel Dumsor on Exam Eve!',
    location: 'Private Hostel, Kwaprow/Amamoma',
    category: 'crisis',
    prompt: 'It is 9:30 PM the night before your most difficult 3-credit course paper. Suddenly, the entire neighborhood goes pitch black! Your phone is on 14% battery and your notes are in soft copy!',
    options: [
      {
        text: 'Grab your notes and sprint to Sam Jonah Library 24/7 Generator Room',
        outcome: 'Wise decision! The library generator was humming smoothly and you studied in AC until dawn.',
        statDeltas: { prep: 25, energy: -25, morale: 15 }
      },
      {
        text: 'Light two candles and read in your humid room with a handheld paper fan',
        outcome: 'Noble effort, but the heat was suffocating and candle wax melted onto your assignment page.',
        statDeltas: { prep: 10, energy: -20, morale: -15 }
      },
      {
        text: 'Turn on your rechargeable emergency bulb and invite your roommate for joint revision',
        outcome: 'Super effective! You quizzed each other on key concepts and shared a pot of hot tea.',
        statDeltas: { prep: 20, morale: 20, energy: -15 }
      }
    ]
  },
  {
    id: 'apor_leak_whatsapp',
    title: 'Mysterious Exam "Apor" Drops on WhatsApp Group',
    location: 'Department WhatsApp Group',
    category: 'quiz',
    prompt: 'At 11:45 PM, an anonymous account posts a PDF titled "FINAL_EXAM_SOLUTIONS_LEAK_CONFIDENTIAL.pdf" with 5 comprehensive essay questions claiming they are the exact questions set by the Dean.',
    options: [
      {
        text: 'Ignore the leak completely and stick to the official course syllabus and lecture slides',
        outcome: 'Master stroke! The leak turned out to be an outdated 2018 mock paper! The real exam was based on class slides!',
        statDeltas: { prep: 20, cred: 15, cgpa: 0.15 }
      },
      {
        text: 'Spend the whole night memorizing only the answers in the PDF leak',
        outcome: 'Disaster! You entered the exam hall and realized not a single question matched the PDF. Panic ensued!',
        statDeltas: { prep: -25, morale: -35, cgpa: -0.25 }
      },
      {
        text: 'Skim the PDF as a quick test of your knowledge while completing syllabus review',
        outcome: 'Balanced pragmatism. One sub-question was similar, but your broad prep saved your paper.',
        statDeltas: { prep: 15, cgpa: 0.08 }
      }
    ]
  },
  {
    id: 'momo_upkeep_delayed',
    title: 'The Great Sapa: Parents Delay Upkeep MoMo',
    location: 'Hostel Room',
    category: 'sapa',
    prompt: 'Your mobile money balance reads GH₵1.45. You call home and your father explains: "The cocoa board check is delayed, hold on till next week." You have 5 days before any money arrives!',
    options: [
      {
        text: 'Switch to the Legendary "Gari Soakings & Groundnut" Diet Protocol',
        outcome: 'You survived like a true Ghanaian warrior! Resilient, humble, and financially intact.',
        statDeltas: { energy: -15, morale: -10, cred: 10 }
      },
      {
        text: 'Do overnight typing and formatting for 3 coursemates’ project proposals',
        outcome: 'Your hustle was rewarded! You earned GH₵180 cash and treated yourself to Science Gob3!',
        statDeltas: { cash: 180, energy: -25, morale: 20, cred: 12 }
      },
      {
        text: 'Visit your generous coursemate at SRC Hostel right around lunchtime',
        outcome: 'Your tactical visit worked! They cooked large party jollof with chicken and packed a takeaway bowl for you.',
        statDeltas: { energy: 20, morale: 20, cash: 0 }
      }
    ]
  }
];

export const UCC_SLANG = [
  {
    term: 'TDB',
    meaning: 'Till Day Break. An all-night study session without sleeping, usually at Sam Jonah Library or FELT.',
    example: 'Mid-sem is next week, starting from tonight we do continuous TDB!'
  },
  {
    term: 'Apor',
    meaning: 'Verified past questions, leaked exam tips, or comprehensive summary sheets that guarantee high marks.',
    example: 'Chale, send me the apor for Business Law before 6 AM!'
  },
  {
    term: 'Pragya',
    meaning: 'The ubiquitous yellow three-wheeled motorized tricycle taxis that transport students across UCC campus.',
    example: 'Take Pragya from Amamoma to Old Site so you don’t miss the quiz.'
  },
  {
    term: 'Gob3',
    meaning: 'Gari and Beans with fried sweet plantain, palm oil (red-red), and boiled egg. The ultimate student life saver.',
    example: 'Let’s go to Science gate and buy 15 Cedis Gob3 with double plantain.'
  },
  {
    term: 'Trail',
    meaning: 'To fail a course and receive a grade E or F, requiring a mandatory resit exam (referral).',
    example: 'God forbid, I will not trail Calculus this semester!'
  },
  {
    term: 'Morale / Jama',
    meaning: 'High-energy rhythmic singing, dancing, clapping, and clapping chants championed by Casford and ATL halls.',
    example: 'Casford Hall Week Morale night was pure electric energy.'
  },
  {
    term: 'Sam Jonah',
    meaning: 'The iconic central ultra-modern university library of UCC named after Sir Sam Jonah.',
    example: 'Secure a seat at Sam Jonah by 8 AM or you will be reading on the stairs.'
  },
  {
    term: 'FELT / CELT',
    meaning: 'Faculty of Educational Lecture Theatres. The massive lecture halls where general university courses and quizzes hold.',
    example: 'Our 1,000-student quiz is scheduled at FELT LT2.'
  }
];
