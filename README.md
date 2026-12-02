# UCC Life

> **The University of Cape Coast Campus Life Simulator** — created by **Paul Kissi Frimpong**.

Experience authentic student life at Ghana's premier *"University of Competitive Choice"*. Matriculate as a Level 100 fresher, pledge loyalty to your hall of residence, survive surprise quizzes at CELT/FELT, pull all-night **TDBs** at Sam Jonah Library, race yellow **Pragyas** from Amamoma to Science Gate, refuel on **Gob3**, and graduate at the 47th Congregation with First Class Honours.

---

## Play Online

- **Live Game:** [Play UCC Life](https://ais-pre-iztbzswkeo6yaws4s7ynof-660816638708.europe-west2.run.app)

---

## Key Features

### 1. Matriculation & Student Profile
- Customize your fresher name and gender affiliation.
- **9 Authentic Halls & Hostels:**
  - **Casely Hayford Hall (Casford)** — *The Gentlemen* (Old Site)
  - **Atlantic Hall (ATL)** — *The Mariners* (New Site)
  - **Oguaa Hall** — *The Pacesetters* (Old Site)
  - **Valco Hall** — *The Industrialists* (New Site)
  - **Adehye Hall** — *The Royals* (Old Site)
  - **Kwame Nkrumah Hall** — *The Knuts* (New Site)
  - **Amamoma & Kwaprow Hostels** (Off-Campus)
  - **Superannuation / SRC Hostel** (New Site)
- **6 Degree Programmes:** BSc. Computer Science & IT, Bachelor of Commerce, BSc. Nursing & Midwifery, Bachelor of Laws (LLB), B.Ed Education, and BSc. Medical Laboratory Technology.

### 2. Academic Progression & CGPA Engine (Levels 100–400)
- Progress across 14-week semesters with recurring living costs and periodic MTN Mobile Money upkeep from home.
- Manage **Academic Prep**, **Stamina & Energy**, **Campus Morale**, **Hall Credibility**, and **MoMo Cash**.
- Maintain your **CGPA (0.00 – 4.00)** to earn **First Class Honours (3.60+)** and avoid academic withdrawal below 1.50.
- Attend FELT/CELT lectures, join hostel study groups, purchase verified revision *Apor*, and pull **Sam Jonah Library TDBs** (Till Day Break).

### 3. Interactive Mini-Games
- **CELT / FELT Pop Quiz:** Timed continuous assessment trivia directly impacting your CGPA.
- **The Great UCC Pragya Dash:** Arcade lane-dodger piloting a yellow tricycle from Amamoma to Science Gate while avoiding Cape Coast goats and potholes to scoop up dropped *Apor* notes and fares.

### 4. Authentic Campus Life & Events
- **Campus Cuisine:** Science Gate Gob3 Supreme, New Site Auntie Muni Waakye, Kwaprow midnight Indomie, Hostel Gari Soakings, and Central Canteen Jollof.
- **Dynamic Encounters:** Surprise 7:30 AM quizzes, Casford vs. ATL morale clashes, Amamoma hostel *dumsor* on exam eve, leaked WhatsApp *Apor* dilemmas, and delayed MoMo *sapa*.
- **UCC Lingo Dictionary:** Built-in glossary explaining *TDB*, *Apor*, *Pragya*, *Gob3*, *Trail*, *Morale/Jama*, *Sam Jonah*, and *FELT/CELT*.
- **Congregation & NSS Posting:** Complete Level 400 to receive your degree classification and a tailored Ghana National Service (NSS) posting.

---

## Tech Stack

- **Framework:** React 19 + TypeScript
- **Build Tool:** Vite 8
- **Styling:** Tailwind CSS v4
- **Icons:** Lucide React
- **Audio:** Synthesized Web Audio API sound effects (zero external audio dependencies)

---

## Getting Started Locally

### Prerequisites
- [Node.js](https://nodejs.org/) v20 or higher
- npm (included with Node.js)

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/<your-username>/ucc-life.git
cd ucc-life

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open `http://localhost:3000` in your browser to play.

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the Vite development server on port `3000` |
| `npm run build` | Builds the production bundle into `dist/` |
| `npm run preview` | Previews the production build locally |
| `npm run lint` | Runs TypeScript type-checking (`tsc --noEmit`) |
| `npm run clean` | Removes build artifacts |

---

## Project Structure

```text
├── .github/                  # Issue templates, PR template, and CI workflow
├── src/
│   ├── components/
│   │   ├── MiniGames/
│   │   │   ├── PragyaRush.tsx        # Yellow tricycle campus runner mini-game
│   │   │   └── UCCQuizMinigame.tsx   # Timed CELT/FELT continuous assessment quiz
│   │   ├── UCCAcademicsTab.tsx       # Lectures, TDBs, group study & Apor notes
│   │   ├── UCCCampusTab.tsx          # Food joints, hall Jama, beach & side hustles
│   │   ├── UCCCharacterCard.tsx      # CGPA standing & student stat meters
│   │   ├── UCCCreator.tsx            # Fresher matriculation & hall selection
│   │   ├── UCCEventModal.tsx         # Random campus event decision prompts
│   │   ├── UCCGraduationModal.tsx    # Congregation summary & NSS posting
│   │   ├── UCCHeader.tsx             # Top navigation HUD & weekly advancement
│   │   └── UCCSlangModal.tsx         # UCC Campus Lingo dictionary
│   ├── data/
│   │   └── uccData.ts                # Halls, programmes, foods, events & slang
│   ├── types/
│   │   └── ucc.ts                    # TypeScript interfaces for simulation state
│   ├── utils/
│   │   └── sound.ts                  # Web Audio API synthesized sound controller
│   ├── App.tsx                       # Root game loop & state management
│   ├── index.css                     # Tailwind CSS & custom typography
│   └── main.tsx                      # React application entry point
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

---

## Contributing

Contributions—especially new UCC campus events, hall traditions, quiz questions, and slang terms—are warmly welcome! Please read [CONTRIBUTING.md](CONTRIBUTING.md) and our [Code of Conduct](CODE_OF_CONDUCT.md) before opening an issue or pull request.

---

## Author

**Paul Kissi Frimpong**
- Email: paulfrimpong304@gmail.com

---

## License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.
