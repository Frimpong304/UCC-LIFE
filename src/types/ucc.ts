export type HallId =
  | 'casford'
  | 'atlantic'
  | 'oguaa'
  | 'valco'
  | 'adehye'
  | 'nkrumah'
  | 'amamoma'
  | 'kwaprow'
  | 'src_hostel';

export interface Hall {
  id: HallId;
  name: string;
  moniker: string;
  motto: string;
  type: 'traditional' | 'hostel';
  gender: 'all' | 'male' | 'female';
  location: 'Old Site' | 'New Site' | 'Off-Campus';
  rentPerSem: number;
  perks: string[];
  moraleBonus: number;
  credBonus: number;
  description: string;
  color: string;
}

export type ProgrammeId =
  | 'cs'
  | 'business'
  | 'nursing'
  | 'law'
  | 'education'
  | 'medlab';

export interface Programme {
  id: ProgrammeId;
  name: string;
  faculty: string;
  difficulty: 'High' | 'Very High' | 'Brutal';
  primaryLocation: 'Old Site (Science)' | 'New Site (CELT/FELT)' | 'Hospital';
  baseSalary: number;
  description: string;
  quizWeight: number;
}

export interface Student {
  name: string;
  gender: 'male' | 'female' | 'nonbinary';
  hallId: HallId;
  programmeId: ProgrammeId;
  level: 100 | 200 | 300 | 400;
  semester: 1 | 2;
  week: number; // 1 to 14
  
  // Core stats
  cgpa: number; // 0.00 to 4.00
  lastGpa: number;
  academicPrep: number; // 0 to 100%
  energy: number; // 0 to 100%
  morale: number; // 0 to 100%
  cred: number; // 0 to 100%
  cash: number; // in GH₵

  // Possessions
  hasLaptop: boolean;
  hasCalculator: boolean;
  hasElectricKettle: boolean;
  hasRechargeableFan: boolean;
  hasPragyaPass: boolean;
  inventory: string[];

  // Academic Records
  quizzesTaken: number;
  quizzesPassed: number;
  trailedCourses: number;
  tdbSessions: number; // Till Day Break count
  historyLogs: UCCLogEntry[];
  isGraduated: boolean;
  isWithdrawn: boolean;
  graduationClass?: 'First Class' | 'Second Class Upper' | 'Second Class Lower' | 'Third Class' | 'Pass';
}

export interface UCCLogEntry {
  id: string;
  level: number;
  semester: number;
  week: number;
  message: string;
  category: 'academic' | 'campus' | 'financial' | 'social' | 'crisis';
  impact?: string;
}

export interface UCCEventOption {
  text: string;
  outcome: string;
  statDeltas: {
    prep?: number;
    energy?: number;
    morale?: number;
    cred?: number;
    cash?: number;
    cgpa?: number;
  };
  requires?: {
    cash?: number;
    prep?: number;
    cred?: number;
  };
}

export interface UCCLifeEvent {
  id: string;
  title: string;
  location: string;
  category: 'quiz' | 'hall' | 'lifestyle' | 'romance' | 'sapa' | 'exam' | 'crisis';
  prompt: string;
  options: UCCEventOption[];
}
