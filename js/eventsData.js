const FEST_DATA = {
  // General Fest Details
  festName: "SASTRAVERSE '26",
  tagline: "National Intercollege Technical & Cultural Symposium",
  university: "SASTRA Deemed University",
  campus: "Chennai Campus",
  dates: "October 16, 2026 (One-Day Mega Fest)",
  venue: "SASTRA Chennai Campus, Thanjavur - Chennai Highway",
  googleFormEmbedUrl: "https://docs.google.com/forms/d/e/1FAIpQLSesampleformID123456789/viewform?embedded=true",
  googleFormDirectUrl: "https://forms.google.com",

  stats: [
    { label: "Elite Competitions", value: "30+ EVENTS" },
    { label: "Championship Titles", value: "30+ TROPHIES" },
    { label: "Participating Colleges", value: "75+ INSTITUTES" },
    { label: "High-Octane Schedule", value: "1 MEGA DAY" }
  ],

  categories: [
    { id: "all", name: "All Competitions" },
    { id: "flagship", name: "Flagship Showdowns" },
    { id: "technical", name: "Coding & Web" },
    { id: "robotics", name: "Robotics & AI" },
    { id: "cultural", name: "Cultural & Music" },
    { id: "gaming", name: "E-Sports Arena" }
  ],

  events: [
    {
      id: "ev-01",
      title: "CodeKurukshetra 5.0 (Sprint Hackathon)",
      category: "flagship",
      tag: "Flagship Hackathon",
      image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1000&q=80",
      shortDesc: "Build high-impact GenAI, Web3, or Green Tech solutions in our intensive 6-hour hackathon sprint.",
      fullDesc: "CodeKurukshetra is our premier one-day hackathon sprint bringing together the brightest coding minds across the nation. Teams will receive problem statements from industry mentors at 09:30 AM and must prototype, build, and deploy a working solution by afternoon before pitching to executive judges.",
      prizePool: "Championship Trophy & Merit Shield",
      teamSize: "2 - 4 Members",
      registrationFee: "Free for Shortlisted Teams",
      venue: "Turing Mega Computing Lab",
      date: "October 16 (09:30 AM - 03:30 PM)",
      rules: [
        "All code must be written during the 6-hour sprint timeframe.",
        "Use of open-source libraries, APIs, and AI coding assistants is permitted if acknowledged.",
        "Teams must submit a working GitHub repository along with a 3-minute live presentation.",
        "Inter-college teams are permitted provided all members carry valid physical college IDs."
      ],
      coordinators: [
        { name: "Coordinator XXX", phone: "+91 98765 43210" },
        { name: "Coordinator YYY", phone: "+91 98765 43211" }
      ],
      featured: true
    },
    {
      id: "ev-02",
      title: "RoboWars: Arena Titan Combat",
      category: "robotics",
      tag: "Heavyweight Battles",
      image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=1000&q=80",
      shortDesc: "Unleash your custom-built combat robots in a reinforced polycarbonate arena for ultimate mechanical supremacy.",
      fullDesc: "RoboWars is the ultimate test of engineering prowess, durability, and tactical driving. Combat bots in the 15kg and 30kg categories will clash in our hazard-filled combat arena featuring pneumatic flippers, spinning drums, and steel hazard pits.",
      prizePool: "Arena Titan Shield & Certificates",
      teamSize: "3 - 5 Members",
      registrationFee: "INR 500 / Team",
      venue: "Open Air Arena - Central Courtyard",
      date: "October 16 (11:00 AM - 04:00 PM)",
      rules: [
        "Robots must strictly adhere to weight category limits (15kg or 30kg max with 5% tolerance).",
        "No explosive, chemical, or EMP weapons allowed under university safety guidelines.",
        "Each match consists of two 3-minute rounds or knockout by immobilization.",
        "Mandatory technical and safety inspection prior to entering the arena; judges' decision is final."
      ],
      coordinators: [
        { name: "Convener XXX", phone: "+91 98765 43212" },
        { name: "Coordinator YYY", phone: "+91 98765 43213" }
      ],
      featured: true
    },
    {
      id: "ev-03",
      title: "Algorithmic Blitz & Speed Coding",
      category: "technical",
      tag: "Competitive Programming",
      image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1000&q=80",
      shortDesc: "Fast-paced competitive programming showdown testing algorithmic accuracy and optimization.",
      fullDesc: "Test your speed and algorithmic mastery in this high-intensity coding tournament. After a quick qualification round, finalists face off on complex dynamic programming, graph theory, and mathematical optimization challenges with live scoreboards.",
      prizePool: "Algorithmic Shield & Tech Goodies",
      teamSize: "Individual / Solo",
      registrationFee: "INR 150 / Person",
      venue: "Ramanujan Computing Center",
      date: "October 16 (10:00 AM - 12:30 PM)",
      rules: [
        "Supported languages: C++, Java, Python 3, and Rust.",
        "No external internet access permitted during contest rounds (intranet judge only).",
        "Plagiarism check will be rigorously enforced via automated code similarity checkers.",
        "Tie-breakers are decided based on total time penalty and execution memory efficiency."
      ],
      coordinators: [
        { name: "Lead XXX", phone: "+91 98765 43214" }
      ],
      featured: false
    },
    {
      id: "ev-04",
      title: "AI & Prompt Engineering Challenge",
      category: "technical",
      tag: "Next-Gen GenAI",
      image: "https://images.unsplash.com/photo-1677442136019-21780efad99a?auto=format&fit=crop&w=1000&q=80",
      shortDesc: "Master generative AI architecture, prompt crafting, and autonomous LangChain workflows.",
      fullDesc: "Explore the cutting-edge capabilities of LLMs and multi-modal AI systems. Participants will be challenged to craft high-precision prompts, build autonomous workflow pipelines, and solve complex reasoning tasks within strict context constraints.",
      prizePool: "Innovation Trophy & AI Perks",
      teamSize: "1 - 2 Members",
      registrationFee: "INR 200 / Team",
      venue: "AI & Data Science Lab",
      date: "October 16 (01:30 PM - 04:00 PM)",
      rules: [
        "API keys and access credentials for major LLM endpoints will be provided during the event.",
        "Evaluation criteria: Prompt accuracy, creativity, token efficiency, and output robustness.",
        "Any attempt to exploit or jailbreak the automated evaluation platform results in instant disqualification."
      ],
      coordinators: [
        { name: "Coordinator XXX", phone: "+91 98765 43215" }
      ],
      featured: true
    },
    {
      id: "ev-05",
      title: "Choreonite: Intercollege Dance Showdown",
      category: "cultural",
      tag: "Cultural Flagship",
      image: "https://images.unsplash.com/photo-1547153760-18fc86324498?auto=format&fit=crop&w=1000&q=80",
      shortDesc: "Electrifying group choreography battle bringing stage charisma, rhythm, and synchronized energy.",
      fullDesc: "Bring the stage alive with breathtaking group choreography, synchronized formations, and magnetic energy. Whether classical fusion, hip-hop, contemporary, or street style, showcase your contingent's passion and unity before celebrity guest judges.",
      prizePool: "Choreonite Grand Shield & Trophy",
      teamSize: "8 - 15 Members",
      registrationFee: "INR 1,000 / Team",
      venue: "Main Auditorium - Vivekananda Hall",
      date: "October 16 (04:30 PM - 07:00 PM)",
      rules: [
        "Performance duration must be strictly between 6 to 8 minutes.",
        "Audio tracks must be submitted in MP3 format (320kbps) at least 24 hours prior to the event.",
        "Props are permitted if safe; open flames, water, or hazardous items strictly prohibited.",
        "Judging parameters: Synchronization, expression, costume design, song selection, and stage utilization."
      ],
      coordinators: [
        { name: "Convener XXX", phone: "+91 98765 43216" },
        { name: "Coordinator YYY", phone: "+91 98765 43217" }
      ],
      featured: true
    },
    {
      id: "ev-06",
      title: "Valorant & BGMI E-Sports LAN Showdown",
      category: "gaming",
      tag: "E-Sports Tournament",
      image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1000&q=80",
      shortDesc: "High-octane tactical FPS and Battle Royale LAN championship projected on giant LED stage screens.",
      fullDesc: "Step into our high-FPS gaming lounge featuring ultra-low latency LAN connections and tournament gaming rigs. Compete in 5v5 Valorant tactical matches and 4-man squad BGMI battles with live shoutcasters and passionate audience cheering every clutch.",
      prizePool: "E-Sports Cup & Pro Peripherals",
      teamSize: "5 Members + 1 Sub",
      registrationFee: "INR 600 / Team",
      venue: "E-Sports Gaming Lounge (Seminar Hall 2)",
      date: "October 16 (09:00 AM - 05:00 PM)",
      rules: [
        "Players may bring their own peripherals (headphones, mouse, keyboard) if preferred.",
        "Standard competitive tournament rules apply (Anti-cheat client mandatory for Valorant rounds).",
        "Unsportsmanlike conduct, toxicity, or using game glitches will result in immediate team disqualification."
      ],
      coordinators: [
        { name: "Lead XXX", phone: "+91 98765 43218" }
      ],
      featured: false
    },
    {
      id: "ev-07",
      title: "Webcraft Pro: UI/UX & Frontend Sprint",
      category: "technical",
      tag: "Design & Build",
      image: "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?auto=format&fit=crop&w=1000&q=80",
      shortDesc: "Design pixel-perfect interfaces and build responsive web applications under tight deadlines.",
      fullDesc: "Created for ambitious frontend developers and product designers. Given a real-world problem statement, teams will design a Figma high-fidelity prototype in Phase 1 and code a responsive, interactive web working model in Phase 2.",
      prizePool: "Webcraft Shield & UI/UX Goodies",
      teamSize: "2 Members",
      registrationFee: "INR 200 / Team",
      venue: "Mac & Multimedia Design Lab",
      date: "October 16 (11:00 AM - 03:00 PM)",
      rules: [
        "Use of modern web tools and frameworks (React, Vue, Vanilla JS, Tailwind, CSS3) is encouraged.",
        "Judging criteria: Accessibility (WCAG), responsive behavior across devices, visual polish, and clean code structure.",
        "Pre-built templates are prohibited; applications must be developed live during the sprint."
      ],
      coordinators: [
        { name: "Coordinator YYY", phone: "+91 98765 43219" }
      ],
      featured: false
    },
    {
      id: "ev-08",
      title: "Battle of the Bands: Sonic Fusion",
      category: "cultural",
      tag: "Live Music Gala",
      image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1000&q=80",
      shortDesc: "Live acoustic and electric band competition echoing across the campus amphitheatre under the stars.",
      fullDesc: "Let your instruments speak as top intercollege bands compete for musical supremacy. From rock anthems and indie folk to Indian classical fusion, experience breathtaking vocal harmony, guitar solos, and rhythmic precision.",
      prizePool: "Sonic Trophy & Studio Perks",
      teamSize: "4 - 8 Members",
      registrationFee: "INR 800 / Band",
      venue: "Open Air Theatre (OAT)",
      date: "October 16 (06:00 PM - 08:30 PM)",
      rules: [
        "Each band is allotted 15 minutes on stage (including 5 minutes setup and sound check time).",
        "Standard drum kit and high-fidelity amplifiers are provided by organizers; bands bring guitars and pedals.",
        "Original compositions earn a 15% bonus point advantage over cover tracks."
      ],
      coordinators: [
        { name: "Lead XXX", phone: "+91 98765 43220" }
      ],
      featured: false
    }
  ],

  schedule: {
    morning: {
      dateTitle: "Morning Phase (08:30 AM - 12:30 PM) • Registration & Kickoff",
      slots: [
        { time: "08:30 AM - 09:30 AM", title: "Contingent Registration & College ID Verification", venue: "Main Campus Portico", track: "General" },
        { time: "09:30 AM - 10:15 AM", title: "Grand Inaugural Ceremony & Keynote Address", venue: "Vivekananda Auditorium", track: "General" },
        { time: "10:00 AM - 12:30 PM", title: "Algorithmic Blitz & Speed Coding Elimination Rounds", venue: "Ramanujan CC", track: "Technical" },
        { time: "10:00 AM - 03:30 PM", title: "CodeKurukshetra Hackathon Sprint (Continuous)", venue: "Turing Lab", track: "Flagship" },
        { time: "10:30 AM - 05:00 PM", title: "Valorant & BGMI E-Sports Group Brackets", venue: "Seminar Hall 2", track: "Gaming" }
      ]
    },
    afternoon: {
      dateTitle: "Afternoon Phase (11:00 AM - 04:30 PM) • High-Tech Showdowns",
      slots: [
        { time: "11:00 AM - 04:00 PM", title: "RoboWars Arena Titan Heavyweight Combat", venue: "Central Courtyard Arena", track: "Robotics" },
        { time: "11:00 AM - 03:00 PM", title: "Webcraft Pro UI/UX Design & Frontend Sprint", venue: "Multimedia Lab", track: "Technical" },
        { time: "01:30 PM - 04:00 PM", title: "AI & Prompt Engineering Challenge & Presentations", venue: "AI & DS Lab", track: "Technical" },
        { time: "03:30 PM - 04:30 PM", title: "Hackathon Final Pitches & Jury Evaluation", venue: "Turing Lab", track: "Flagship" }
      ]
    },
    evening: {
      dateTitle: "Evening Grand Finale (04:30 PM - 08:30 PM) • Cultural Gala & Awards",
      slots: [
        { time: "04:30 PM - 07:00 PM", title: "Choreonite Intercollege Dance Showdown", venue: "Vivekananda Auditorium", track: "Cultural" },
        { time: "06:00 PM - 08:30 PM", title: "Sonic Fusion Battle of the Bands (Starry Night)", venue: "Open Air Theatre", track: "Cultural" },
        { time: "08:00 PM - 08:30 PM", title: "Valedictory Ceremony & Championship Trophy Distribution", venue: "Open Air Theatre", track: "General" }
      ]
    }
  },

  rulesAndRegulations: [
    {
      title: "1. Eligibility & College ID Verification",
      content: "All participants must be bonafide students of a recognized college/university. A valid, physical College Identity Card along with a government-issued photo ID (Aadhaar/DL) must be presented at the registration desk upon entering the SASTRA Deemed University Chennai Campus."
    },
    {
      title: "2. General Code of Conduct",
      content: "SASTRA Deemed University strictly adheres to a zero-tolerance policy against ragging, harassment, alcohol, smoking, or illicit substances. Any participant or college contingent found violating campus decorum will face immediate disqualification from all events."
    },
    {
      title: "3. Registration & Team Formation",
      content: "Participants may register online via our integrated Google Form or at the spot registration counters before the specified event cutoff times. Intercollege team formations (members from different colleges combining) are allowed for selected technical events unless explicitly restricted."
    },
    {
      title: "4. Single-Day Logistics & Hospitality",
      content: "Since this is a comprehensive one-day symposium, student rest lounges, cafeteria meal coupons, and baggage counters are available for all registered contingent members within the Chennai Campus premises from 08:00 AM until conclusion."
    },
    {
      title: "5. Judges' & Conveners' Authority",
      content: "The decisions made by event judges, faculty coordinators, and the organizing committee are final and binding under all circumstances. Queries regarding scoring or rule interpretation must be escalated peacefully to the Student Convener."
    }
  ],

  faqs: [
    {
      question: "Since it is a one-day event, can I participate in multiple competitions?",
      answer: "Yes! You can register for multiple events provided their schedule time slots do not clash. For example, you can participate in Algorithmic Blitz in the morning and Choreonite or Battle of the Bands in the evening without any conflict."
    },
    {
      question: "How do we complete registration using the Google Form?",
      answer: "Click on any competition card or click the 'Enroll Now' button in the navigation bar. You can fill out the integrated Google Form directly inside the popup modal on our site, or open it in a new browser tab. Be sure to note down your submission reference code!"
    },
    {
      question: "Where is the SASTRA Chennai Campus located?",
      answer: "Our Chennai Campus is easily accessible via public transportation, suburban trains, and college shuttle buses from major transit hubs across Chennai and surrounding areas."
    },
    {
      question: "When and where will the championship trophies and certificates be awarded?",
      answer: "All merit winners will receive physical championship trophies, shields, and merit certificates during the Valedictory Ceremony at the Open Air Theatre from 08:00 PM. Digital recognition certificates are also emailed to all verified participants."
    }
  ],

  partners: [
    { name: "Google Developer Groups", tier: "Title Tech Partner", logoUrl: "https://img.icons8.com/color/150/google-logo.png" },
    { name: "GitHub Education", tier: "Dev Ecosystem Partner", logoUrl: "https://img.icons8.com/nolan/150/github.png" },
    { name: "IEEE Student Branch", tier: "Academic Partner", logoUrl: "https://img.icons8.com/color/150/ieee.png" },
    { name: "Intel AI Champions", tier: "Hardware & AI Sponsor", logoUrl: "https://img.icons8.com/color/150/intel.png" },
    { name: "Red Bull India", tier: "Energy Partner", logoUrl: "https://img.icons8.com/color/150/redbull.png" },
    { name: "Official Banking Partner", tier: "Banking & Logistics", logoUrl: "https://img.icons8.com/fluency/150/bank-building.png" }
  ],
  contacts: [
    { 
      role: "Faculty Chief Convener", 
      name: "Dr. XXX", 
      dept: "Dept of Computer Science & Engg", 
      email: "convener@sastra.edu",
      imageUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80"
    },
    { 
      role: "Student Overall Coordinator", 
      name: "Coordinator XXX", 
      phone: "+91 98765 43210", 
      email: "karthik.student@sastra.edu",
      imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80"
    },
    { 
      role: "Web Development Lead", 
      name: "Lead YYY / Web Team", 
      phone: "Working Model & Future Edits in VS Code", 
      email: "webdev@sastra.edu",
      imageUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80"
    },
    { 
      role: "Hospitality & Logistics", 
      name: "Coordinator YYY", 
      phone: "+91 98765 43225", 
      email: "hospitality@sastra.edu",
      imageUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80"
    }
  ]
};

if (typeof window !== 'undefined') {
  window.FEST_DATA = FEST_DATA;
}
